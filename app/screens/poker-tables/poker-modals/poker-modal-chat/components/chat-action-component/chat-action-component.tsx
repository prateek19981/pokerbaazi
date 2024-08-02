import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, TextInput, View } from 'react-native'
import {
  CustomImage,
  CustomPressable,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  Icon,
  ReanimatedCustomImage,
} from '@components'
import { colors } from '@theme'

import { styles } from './chat-action-component.style'
import { ChatActionComponentProps, ChatActionComponentRef } from './chat-action-component.props'
import {
  AndroidUtils,
  animateTiming,
  AudioRecorderPlayer,
  Device,
  getGameListType,
  images,
  removeNumberEmojis,
  TRACK_EVENTS,
  trackCustomEventFirebase,
} from '@utils'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { RecordingAnimation } from '../recording-animation/recording-animation'
import { translate } from '@translate'
import { MODAL_WIDTH } from '../../../constants'
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions'
import { GameVariants, LOBBY_ID, SnackbarStatus, ToasterPriority } from '@constants'
import { Logger } from '@services'
import { useStores } from '@models'
import * as RNFS from 'react-native-fs'
import { ReplyInfoInterface } from '../../poker-modal-chat.props'
import Clipboard from '@react-native-clipboard/clipboard'

const DEFAULT_AUDIO_TIMER = {
  timerText: '00:00',
  timeValue: 0,
}

const SCALE_DOWN_WIDTH = MODAL_WIDTH - 60
const SCALE_UP_WIDTH = MODAL_WIDTH - 20

export const ChatActionComponent = memo(forwardRef((props: ChatActionComponentProps, ref: Ref<ChatActionComponentRef>) => {

  const {
    newGameEngine,
    userListLength,
    toggleUserSheet,
    toggleActionSheet,
    closeAllSheets,
    onSendPress,
    initialInputText = '',
    initialInputFocused = false
  } = props

  const store = useStores()
  const voiceMaxDuration = store.AppStaticConfigStore.voiceMaxDuration

  const [replyInfo, setReplyInfo] = useState<ReplyInfoInterface>(null)
  const [chatInputText, setChatInputText] = React.useState(initialInputText)
  const [audioTimerText, setAudioTimerText] = React.useState(DEFAULT_AUDIO_TIMER)
  const [isAudio, setIsAudio] = useState(false)

  const chatInputRef = useRef<TextInput>(null)
  const recordingAnimationRef = useRef(null)

  const iconTranslateX = useSharedValue(0, true)
  const width = useSharedValue(SCALE_DOWN_WIDTH, true)
  const iconOpacity = useSharedValue(1, true)

  const audioButtonContainerStyle = useAnimatedStyle(() => {
    return { zIndex: iconOpacity.value }
  })

  const audioButtonStyle = useAnimatedStyle(() => {
    return { opacity: iconOpacity.value }
  })

  const sendButtonStyle = useAnimatedStyle(() => {
    return { zIndex: 1 - iconOpacity.value }
  })

  const inputContainerStyle = useAnimatedStyle(() => {
    return { width: width.value }
  })

  const sendButtonImageStyle = useAnimatedStyle(() => {
    return { opacity: 1 - iconOpacity.value }
  })

  const rowStyle = useAnimatedStyle(() => {
    return { transform: [{ translateX: iconTranslateX.value }] }
  })

  const expandInputAnim = useRef((animate: boolean) => {
    if (animate) {
      animateTiming(iconTranslateX, 100, { duration: 200 })
      animateTiming(iconOpacity, 0, { duration: 200 })
      animateTiming(width, SCALE_UP_WIDTH, { duration: 200 })
    } else {
      iconTranslateX.value = 100
      iconOpacity.value = 0
      width.value = SCALE_UP_WIDTH
    }
  }).current

  const scaleDownInputAnim = useRef(() => {
    animateTiming(iconTranslateX, 0, { duration: 200 })
    animateTiming(iconOpacity, 1, { duration: 200 })
    animateTiming(width, SCALE_DOWN_WIDTH, { duration: 200 })
  }).current

  const onLongPressAudioRecord = useRef(async () => {
    closeAllSheets(true)
    expandInputAnim(true)
    setIsAudio(true)
    recordingAnimationRef.current?.start()
    await AudioRecorderPlayer.startRecorder(time => {
      const _time = parseInt(`${time / 1000}`)
      const timeToShow = _time <= 9 ? `00:0${_time}` : `00:${_time}`
      setAudioTimerText({ timerText: timeToShow, timeValue: _time })
      if (_time > voiceMaxDuration - 1) {
        recordingAnimationRef.current && recordingAnimationRef.current.stop()
      }
    }, voiceMaxDuration)
  }).current

  const requestAudioIosPermission = () => {
    request(PERMISSIONS.IOS.MICROPHONE).then(async result => {
      if (result === RESULTS.GRANTED) {
        await onLongPressAudioRecord()
      } else {
        store.ToasterStore.showSnackbar({ status: SnackbarStatus.FAILURE, error: 'Microphone Permission denied' }, { translate: false, priority: ToasterPriority.HIGH })
      }
    })
  }

  const checkPermissionAudio = async () => {
    if (Device.isIOS) {
      check(PERMISSIONS.IOS.MICROPHONE).then(async result => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            store.ToasterStore.showSnackbar(
              { status: SnackbarStatus.FAILURE, error: 'Microphone Permission not available on this device' },
              { translate: false, priority: ToasterPriority.HIGH }
            )
            break
          case RESULTS.DENIED:
            requestAudioIosPermission()
            break
          case RESULTS.LIMITED:
            requestAudioIosPermission()
            break
          case RESULTS.GRANTED:
            await onLongPressAudioRecord()
            break
          case RESULTS.BLOCKED:
            store.ToasterStore.showSnackbar({ status: SnackbarStatus.FAILURE, error: 'Microphone Permission denied' }, { translate: false, priority: ToasterPriority.HIGH })
            break
        }
      })
    } else {
      try {
        if (await AndroidUtils.checkMultiplePermissions([AndroidUtils.RECORD_AUDIO, AndroidUtils.WRITE_EXTERNAL_STORAGE])) {
          await onLongPressAudioRecord()
        } else {
          store.ToasterStore.showSnackbar({ status: SnackbarStatus.FAILURE, error: 'commonMessages.permissionDenied' }, { priority: ToasterPriority.HIGH })
        }

      } catch (err) {
        Logger.warn(err)
      }
    }
  }

  const onSendAudio = useCallback(async () => {
    await AudioRecorderPlayer.stopRecorder()
    recordingAnimationRef.current && recordingAnimationRef.current.stop()
    const audioFileType = Device.isIOS ? 'm4a' : 'mp4'
    const fileSuffix = Device.isIOS ? '//' : '///'
    const path = `file:${fileSuffix}${RNFS.CachesDirectoryPath}/sound.${audioFileType}`
    const base64String = await RNFS.readFile(path, 'base64')
    const data = {
      voiceMessage: base64String,
      voiceDuration: audioTimerText.timeValue,
      type: 'AUDIO',
      ...(replyInfo && {
        replyToMessageType: replyInfo.replyMessageType,
        replyToUsername: replyInfo.replyUsername,
        replyToMessage: replyInfo.replyMessage,
      }),
    }
    onSendPress(data)
    setReplyInfo(null)
  }, [audioTimerText, replyInfo])

  const onDeleteAudio = useRef(async () => {
    await AudioRecorderPlayer.stopRecorder()
    recordingAnimationRef.current && recordingAnimationRef.current.stop()
    setAudioTimerText(DEFAULT_AUDIO_TIMER)
    setIsAudio(false)
    scaleDownInputAnim()
  }).current

  const onChangeText = (text: string) => {
    const filteredText = removeNumberEmojis(text)
    Clipboard.getString().then((clipboardContent) => {
      if (filteredText.includes(clipboardContent)) {
        // Revert to previous text if paste is detected
        setChatInputText(filteredText.replace(clipboardContent, ""))
        Clipboard.setString("")
      }
    });
    setChatInputText(filteredText)
    if (filteredText.length > 0) {
      expandInputAnim(true)
    } else {
      scaleDownInputAnim()
    }
  }

  const submitText = useCallback(async () => {
    if (!chatInputText.trim()) return
    const data = {
      message: chatInputText,
      ...(replyInfo && {
        replyToMessageType: replyInfo.replyMessageType,
        replyToUsername: replyInfo.replyUsername,
        replyToMessage: replyInfo.replyMessage,
      }),
    }
    const table = store.PokerTables.activeTable
    const gameState = table?.c?.gameState || {}
    trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_MESSAGE_SENT, store.AuthStore, {
      chatMessage: `${chatInputText}`,
      list_type: getGameListType(gameState),
      game_type: GameVariants[table?.gameId] || null,
      table_id: table?.roomId,
      big_blind: gameState?.gameBigBlind,
      min_buy_in: gameState?.gameMinBuyIn
    })
    await onSendPress(data)
    Keyboard.dismiss()
    setChatInputText('')
    setReplyInfo(null)
  }, [chatInputText, replyInfo])

  const getInputText = useCallback(() => {
    return {
      text: chatInputText,
      isInputFocused: chatInputRef.current?.isFocused()
    }
  }, [chatInputText])

  const setInputText = useRef((text: string, shouldFocus = true) => {
    setChatInputText(text)
    if (shouldFocus) {
      chatInputRef.current?.focus()
    }
  }).current

  const focus = useRef(() => {
    chatInputRef.current?.focus()
  }).current

  const getReplyInfo = useCallback(() => {
    return replyInfo
  }, [replyInfo])

  useImperativeHandle(ref, () => ({
    expandInputAnim,
    scaleDownInputAnim,
    setReplyInfo,
    getReplyInfo,
    setInputText,
    getInputText,
    focus
  }))

  const onTextFocus = useRef(() => {
    closeAllSheets(false)
  }).current

  useEffect(() => {
    if (chatInputText) {
      expandInputAnim(false)
    }
  }, [])

  const isNotOFC = store.PokerTables.activeTable.lobbyId !== LOBBY_ID.OPEN_FACE

  return (
    <View style={styles.ChatActionContainer}>
      <Animated.View style={[styles.InputContainer, inputContainerStyle]}>
        <View style={styles.InputContainerGradient}>
          {isAudio ? (
            <View style={styles.AudioContainer}>
              <CustomTouchableOpacity onPress={onDeleteAudio} onLongPress={onDeleteAudio}>
                <CustomImage source={images['image_bin']} style={styles.BinImage} />
              </CustomTouchableOpacity>
              <RecordingAnimation ref={recordingAnimationRef} />
              <CustomText style={styles.TimerText}>{audioTimerText.timerText}</CustomText>
              <View style={styles.SendAudioImage}>
                <CustomTouchableOpacity onPress={onSendAudio}>
                  <CustomImage source={images['image_send_button']} style={styles.SendButton} contentFit={'contain'} />
                </CustomTouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.RowCentred}>
              <CustomTouchableOpacity style={styles.TagUserContainer} onPress={toggleUserSheet} disabled={userListLength === 0}>
                <CustomText style={styles.TagText}>@</CustomText>
              </CustomTouchableOpacity>
              <CustomTextInput
                ref={chatInputRef}
                onFocus={onTextFocus}
                autoFocus={initialInputFocused}
                placeholder={translate('pokerTable.typeYourMessage')}
                placeholderTextColor={colors.palette.greyCC}
                style={styles.InputStyle}
                autoCorrect={false}
                onChangeText={onChangeText}
                underlineColorAndroid={null}
                multiline={true}
                value={chatInputText}
                contextMenuHidden={true}
              />
              <View style={styles.SendMsgIconContainer}>
                {!newGameEngine && isNotOFC && (
                  <CustomPressable style={[styles.StartRecordButtonContainer, audioButtonContainerStyle]} onPress={checkPermissionAudio}>
                    <ReanimatedCustomImage source={images['image_audio_note']} style={[styles.StartRecordButton, audioButtonStyle]} contentFit={'contain'} />
                  </CustomPressable>
                )}
                <CustomPressable style={[styles.SendButtonContainer, sendButtonStyle]} onPress={submitText}>
                  <ReanimatedCustomImage source={images['image_send_button']} style={[styles.SendButton, sendButtonImageStyle]} contentFit={'contain'} />
                </CustomPressable>
              </View>
            </View>
          )}
        </View>
      </Animated.View>
      {isNotOFC && (
        <Animated.View style={[styles.Row, rowStyle]}>
          <Icon
            onPress={toggleActionSheet}
            style={styles.ChatActionIcon}
            name={'table-chat'}
            key={'table-chat'}
            size={26}
            color={colors.palette.grey}
          />
        </Animated.View>
      )}
    </View>
  )

}))
