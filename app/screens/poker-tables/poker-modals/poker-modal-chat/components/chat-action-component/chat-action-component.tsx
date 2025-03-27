import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, TextInput, View } from 'react-native'
import * as FileSystem from 'expo-file-system'
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions'
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import Clipboard from '@react-native-clipboard/clipboard'

import { CustomFastText, CustomImage, CustomPressable, CustomTextInput, CustomTouchableOpacity, ReanimatedCustomImage } from '@components'
import { AndroidUtils, animateTiming, AudioRecorderPlayer, Device, getGameListType, images, TRACK_EVENTS, trackCustomEventFirebase, removeNumberEmojis } from '@utils'
import { GameVariants, SnackbarStatus, ToasterPriority } from '@constants'
import { useStores } from '@models'
import { Logger } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'

import { ChatTemplates } from '../chat-templates'
import { IRecordingAnimationRef, RecordingAnimation } from '../recording-animation'

import { styles } from './chat-action-component.styles'

export interface ReplyInfoInterface {
  replyUsername: string
  replyMessage: string
  replyMessageType: string
}

const DEFAULT_AUDIO_TIMER = {
  timerText: '00:00',
  timeValue: 0
}

export interface ChatActionComponentProps {
  showAudioChat: boolean
  showChatPhrases: boolean
  userListLength: number
  onClickChatPhrases: (item: string) => void
  toggleUserSheet: () => void
  closeAllSheets: (dismissKeyboard?: boolean) => void
  onSendPress: (msg: ObjectType) => Promise<void>
  initialInputText: string
  initialInputFocused: boolean
}

export interface ChatActionComponentRef {
  expandInputAnim: (animate: boolean) => void
  scaleDownInputAnim: () => void
  setReplyInfo: (data: ReplyInfoInterface | null) => void
  getReplyInfo: () => ReplyInfoInterface | null
  setInputText: (text: string, shouldFocus?: boolean) => void
  getInputText: () => Record<string, string | boolean | undefined>
  focus: () => void
}

export const ChatActionComponent = memo(forwardRef((props: ChatActionComponentProps, ref: Ref<ChatActionComponentRef>) => {

  const {
    showChatPhrases,
    showAudioChat,
    userListLength,
    toggleUserSheet,
    closeAllSheets,
    onSendPress,
    initialInputText = '',
    initialInputFocused = false,
    onClickChatPhrases
  } = props

  const store = useStores()
  const voiceMaxDuration = store.AppStaticConfigStore.voiceMaxDuration

  const [replyInfo, setReplyInfo] = useState<ReplyInfoInterface | null>(null)
  const [chatInputText, setChatInputText] = React.useState(initialInputText)
  const [audioTimerText, setAudioTimerText] = React.useState(DEFAULT_AUDIO_TIMER)
  const [isAudio, setIsAudio] = useState(false)

  const chatInputRef = useRef<TextInput>(null)
  const recordingAnimationRef = useRef<IRecordingAnimationRef>(null)

  const iconOpacity = useSharedValue(1, true)

  const copiedText = useRef<string>('')

  useEffect(() => {
    if (!store.isAppMinimized) {
      Clipboard.getString().then((clipboardContent) => {
        copiedText.current = clipboardContent
      })
    }
  }, [store.isAppMinimized])

  const audioButtonContainerStyle = useAnimatedStyle(() => ({ zIndex: iconOpacity.value }))

  const audioButtonStyle = useAnimatedStyle(() => ({ opacity: iconOpacity.value }))

  const sendButtonStyle = useAnimatedStyle(() => ({ zIndex: 1 - iconOpacity.value }))

  const sendButtonImageStyle = useAnimatedStyle(() => ({ opacity: 1 - iconOpacity.value }))

  const expandInputAnim = useRef((animate: boolean) => {
    if (animate) {
      animateTiming(iconOpacity, 0, { duration: 200 })
    } else {
      iconOpacity.value = 0
    }
  }).current

  const scaleDownInputAnim = useRef(() => {
    animateTiming(iconOpacity, 1, { duration: 200 })
  }).current

  const onLongPressAudioRecord = useRef(async () => {
    closeAllSheets(true)
    expandInputAnim(true)
    setIsAudio(true)
    recordingAnimationRef.current?.start()
    await AudioRecorderPlayer.startRecorder((time: number) => {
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
        const audioRecordPermission = await AndroidUtils.checkPermission(AndroidUtils.RECORD_AUDIO)
        const writeExternalStorage = await AndroidUtils.checkPermission(AndroidUtils.WRITE_EXTERNAL_STORAGE)
        if (audioRecordPermission && writeExternalStorage) {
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
    try {
      await AudioRecorderPlayer.stopRecorder()
      recordingAnimationRef.current && recordingAnimationRef.current.stop()

      const audioFileType = Device.isIOS ? 'm4a' : 'mp4'
      const path = `${FileSystem.cacheDirectory}sound.${audioFileType}` // Correctly formatted path

      // Read the file as a base64 string
      const base64String = await FileSystem.readAsStringAsync(path, {
        encoding: FileSystem.EncodingType.Base64
      })

      const data = {
        voiceMessage: base64String,
        voiceDuration: audioTimerText.timeValue,
        type: 'AUDIO',
        ...(replyInfo && {
          replyToMessageType: replyInfo.replyMessageType,
          replyToUsername: replyInfo.replyUsername,
          replyToMessage: replyInfo.replyMessage
        })
      }

      onSendPress(data)
      setReplyInfo(null)
    } catch (error) {
      Logger.error('Error in sending audio', error)
    }
  }, [audioTimerText, replyInfo])

  const onDeleteAudio = useRef(async () => {
    await AudioRecorderPlayer.stopRecorder()
    recordingAnimationRef.current && recordingAnimationRef.current.stop()
    setAudioTimerText(DEFAULT_AUDIO_TIMER)
    setIsAudio(false)
    scaleDownInputAnim()
  }).current

  const onChangeText = (text: string) => {
    if (copiedText.current && text?.includes(copiedText.current)) {
      // Revert to previous text if paste is detected
      text = text?.replace(copiedText.current, '')
      Clipboard.setString('')
      copiedText.current = ''
    }
    text = removeNumberEmojis(text)
    setChatInputText(text)
    if (text.length > 0) {
      expandInputAnim(true)
    } else {
      scaleDownInputAnim()
    }
  }

  const submitText = useCallback(() => {
    if (!chatInputText.trim()) return
    const data = {
      message: chatInputText,
      ...(replyInfo && {
        replyToMessageType: replyInfo.replyMessageType,
        replyToUsername: replyInfo.replyUsername,
        replyToMessage: replyInfo.replyMessage
      })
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
    onSendPress(data)
    Keyboard.dismiss()
    setChatInputText('')
    setReplyInfo(null)
  }, [chatInputText, replyInfo])

  const getInputText = useCallback(() => ({
    text: chatInputText,
    isInputFocused: chatInputRef.current?.isFocused()
  }), [chatInputText])

  const setInputText = useRef((text: string, shouldFocus = true) => {
    setChatInputText(text)
    if (shouldFocus) {
      chatInputRef.current?.focus()
    }
  }).current

  const focus = useRef(() => {
    chatInputRef.current?.focus()
  }).current

  const getReplyInfo = useCallback(() => replyInfo, [replyInfo])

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

  return (
    <>
      {showChatPhrases ? <ChatTemplates onClickChatPhrases={onClickChatPhrases} /> : null}
      <View style={styles.ChatActionContainer}>
        <View style={styles.InputContainer}>
          <View style={styles.InputContainerGradient}>
            { isAudio ?
              (
                <View style={styles.AudioContainer}>
                  <CustomTouchableOpacity onPress={onDeleteAudio} onLongPress={onDeleteAudio}>
                    <CustomImage source={images.image_bin} style={styles.BinImage} />
                  </CustomTouchableOpacity>
                  <RecordingAnimation ref={recordingAnimationRef} />
                  <CustomFastText style={styles.TimerText}>{audioTimerText.timerText}</CustomFastText>
                  <View style={styles.SendAudioImage}>
                    <CustomTouchableOpacity onPress={onSendAudio}>
                      <CustomImage source={images.image_send_button} style={styles.SendButton} contentFit={'contain'} />
                    </CustomTouchableOpacity>
                  </View>
                </View>
              )
              : (
                <View style={styles.RowCentred}>
                  <CustomTouchableOpacity style={styles.TagUserContainer} onPress={toggleUserSheet} disabled={userListLength === 0}>
                    <CustomFastText style={styles.TagText}>@</CustomFastText>
                  </CustomTouchableOpacity>
                  <CustomTextInput
                    ref={chatInputRef}
                    onFocus={onTextFocus}
                    autoFocus={initialInputFocused}
                    placeholder={translate('pokerTable.typeYourMessage')}
                    placeholderTextColor={colors.palette.white48}
                    style={styles.InputStyle}
                    autoCorrect={false}
                    onChangeText={onChangeText}
                    underlineColorAndroid={colors.palette.transparent}
                    multiline={true}
                    value={chatInputText}
                    contextMenuHidden={true}/>
                  <View style={styles.SendMsgIconContainer}>
                    {showAudioChat && (
                      <CustomPressable style={[styles.StartRecordButtonContainer, audioButtonContainerStyle]} onPress={checkPermissionAudio}>
                        <ReanimatedCustomImage
                          source={images.image_audio_note}
                          style={[styles.StartRecordButton, audioButtonStyle]}
                          contentFit={'contain'}
                        />
                      </CustomPressable>
                    )}
                    <CustomPressable style={[styles.SendButtonContainer, sendButtonStyle]} onPress={submitText}>
                      <ReanimatedCustomImage
                        source={images.image_send_button}
                        style={[styles.SendButton, sendButtonImageStyle]}
                        contentFit={'contain'}
                      />
                    </CustomPressable>
                  </View>
                </View>
              )}
          </View>
        </View>
      </View>
    </>
  )

}))
