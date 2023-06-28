import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, Platform, StatusBar, View } from 'react-native'
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions'
import * as RNFS from 'react-native-fs'
import Clipboard from '@react-native-community/clipboard'

import { AnimationType, CustomGradient, CustomImage, CustomKeyboardAvoidingView, CustomPressable, CustomText, CustomTextInput, GenericErrorLottie, IconAvatar, ReanimatedCustomImage, SwipeModal, Icon } from '@components'
import { AndroidUtils, AudioRecorderPlayer, Device, FlatList, getAvatarIcon, images, TRACK_EVENTS, trackCustomEventFirebase, animateTiming } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { GameVariants, GAME_LIST_TYPE, SnackbarStatus, ToasterPriority } from '@constants'
import { Logger } from '@services'

import { MODAL_WIDTH } from '../constants'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { ChatItem, RecordingAnimation } from './components'

import { PokerModalChatComponentProps, PokerModalChatProps } from './poker-modal-chat.props'
import { styles } from './poker-modal-chat.style'

const CHAT_OPTION_ITEM_HEIGHT = 50

const DeprecatedChat = () => (
  <GenericErrorLottie
    containerStyle={{}}
    detail={'Chat is only supported on Android Version 10 & above'}
    lottieSource={images['image_no_chats']}
    isLottie={false}
    isImage={true}
  />
)

const CancelButton = props => {
  return (
    <View style={styles.ChatPhrasesFooterWrapper}>
      <CustomPressable
        useRn={true}
        animationType={AnimationType.OPACITY} onPress={props.onCancel} style={styles.ChatPhrasesFooterContainer}>
        <CustomText style={styles.ChatPhrasesFooterText}>Cancel</CustomText>
      </CustomPressable>
    </View>
  )
}

const PokerModalChatComponent = memo(
  forwardRef((props: PokerModalChatComponentProps, ref) => {
    const { onHide, onSendPress, chatHistory, users, renderContent, isChatBlocked } = props

    const store = useStores()
    const table = store.PokerTables.activeTable
    const authDetails = store.AuthStore
    const { userNickname: username } = authDetails
    const chatPhrasesFromConfig = store.AppStaticConfigStore.chatPhrases
    const voiceMaxDuration = store.AppStaticConfigStore.voiceMaxDuration

    const optionSheetRef = useRef(null)
    const actionSheetRef = useRef(null)
    const userSheetRef = useRef(null)
    const inputText = useRef('')
    const chatInputRef = useRef(null)
    const chatList = useRef<any>(null)
    const gameModalRef = useRef(null)
    const checkBoxRef = useRef([]).current
    const actionModalRef = useRef(false)
    const optionModalRef = useRef(false)
    const usersModalRef = useRef(false)
    const replyNameRef = useRef(null)
    const replyBoxRef = useRef(null)
    const messageRef = useRef(null)
    const replyInfo = useRef(null)
    const msgOptionRef = useRef(null)
    const inputContainerRef = useRef(null)
    const iconTranslateX = useSharedValue(0)
    const width = useSharedValue(MODAL_WIDTH - 100)
    const iconOpacity = useSharedValue(1)
    const audioTimerRef = useRef(null)
    const audioContainerRef = useRef(null)
    const textContainerRef = useRef(null)
    const audioDuration = useRef(0)
    const recordingAnimationRef = useRef(null)
    const sendAudioRef = useRef(null)
    const copyRef = useRef(null)
    const [currentAudio, setAudio] = useState(null)
    const inputAnimation = useRef(null)
    const chatReplySection = useRef(null)
    const chatBlockSection = useRef(null)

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

    useEffect(() => {
      if (inputText.current) {
        iconTranslateX.value = 500
        width.value = MODAL_WIDTH - 20
        iconOpacity.value = 0
      }
    }, [renderContent])

    const closeActionSheet = () => {
      actionModalRef.current = false
      actionSheetRef.current?.hide()
    }

    const openedActionSheet = async () => {
      actionModalRef.current = true
      actionSheetRef.current?.show()
      Keyboard.dismiss()
      trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_TEMPLATE_ICON_CLICKED, store.AuthStore)
    }

    const closeOptionSheet = () => {
      optionModalRef.current = false
      optionSheetRef.current?.hide()
    }

    const onPressChatOption = (key, index) => {
      const value = !store.PokerTables.pokerTableSettings.chatSettings[key]
      store.PokerTables.setChatSettings(key)
      checkBoxRef[index]?.setNativeProps({ style: value ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    }

    const openOptionSheet = () => {
      optionModalRef.current = true
      optionSheetRef?.current && optionSheetRef.current.show()
      Keyboard.dismiss()
    }

    const openUserSheet = () => {
      usersModalRef.current = true
      userSheetRef.current?.show()
      Keyboard.dismiss()
    }

    const closeUserSheet = () => {
      usersModalRef.current = false
      userSheetRef.current?.hide()
    }

    // TODO : Refactor function related to action, options and users list

    const toggleOptionSheet = () => {
      if (actionModalRef.current) {
        closeActionSheet()
      }

      if (usersModalRef.current) {
        closeUserSheet()
      }

      if (optionModalRef.current) {
        closeOptionSheet()
      } else {
        openOptionSheet()
      }
    }

    const toggleActionSheet = () => {
      if (optionModalRef.current) {
        closeOptionSheet()
      }

      if (usersModalRef.current) {
        closeUserSheet()
      }

      if (actionModalRef.current) {
        closeActionSheet()
      } else {
        openedActionSheet().then()
      }
    }

    const toggleUserSheet = () => {
      if (optionModalRef.current) {
        closeOptionSheet()
      }

      if (actionModalRef.current) {
        closeActionSheet()
      }

      if (usersModalRef.current) {
        closeUserSheet()
      } else {
        openUserSheet()
      }
    }

    const closeSheet = () => {
      closeActionSheet()
      closeOptionSheet()
      closeUserSheet()
    }

    const submitText = async () => {
      if (!inputText.current.trim()) return
      const data = {
        message: inputText.current,
        ...(replyInfo.current && {
          replyToMessageType: replyInfo.current.replyMessageType,
          replyToUsername: replyInfo.current.replyUsername,
          replyToMessage: replyInfo.current.replyMessage,
        }),
      }
      const table = store.PokerTables.activeTable
      const gameState = table?.c?.gameState || {}
      const { isAllInFold = false, isFreeRollTourney = false, isPracticeGame = false, isPrivateTable = false, isSng = false, isTourney = false, isZoomGame = false, gameId } = gameState
      const listType = isSng ? GAME_LIST_TYPE.SIT_AND_GO : isFreeRollTourney ? GAME_LIST_TYPE.FREE_ROLL : isTourney ? GAME_LIST_TYPE.TOURNAMENT : isAllInFold ? GAME_LIST_TYPE.All_IN_OR_FOLD : isPracticeGame ? GAME_LIST_TYPE.PRACTICE_GAME : isZoomGame ? GAME_LIST_TYPE.ZOOM_GAME : isPrivateTable ? GAME_LIST_TYPE.PRIVATE_GAME : GAME_LIST_TYPE.CASH_GAME
      trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_MESSAGE_SENT, store.AuthStore, {
        chatMessage: `${inputText.current}`,
        list_type: listType,
        game_type: GameVariants[gameId] || null,
        table_id: table?.roomId,
        big_blind: gameState?.gameBigBlind,
        min_buy_in: gameState?.gameMinBuyIn
      })
      await onSendPress(data)
      Keyboard.dismiss()
      chatInputRef.current?.setNativeProps({ text: '' })
      inputText.current = ''
      replyInfo.current = null
    }

    const showChatBlock = useRef((isChatBlocked) => {
      setTimeout(() => {
        if (isChatBlocked) {
          chatReplySection.current && chatReplySection.current?.setNativeProps({ display: 'none' })
          chatBlockSection.current && chatBlockSection.current?.setNativeProps({ display: 'flex' })
        } else {
          chatReplySection.current && chatReplySection.current?.setNativeProps({ display: 'flex' })
          chatBlockSection.current && chatBlockSection.current?.setNativeProps({ display: 'none' })
        }
      }, 250)
    }).current

    const show = useCallback(() => {
      StatusBar.setHidden(false)
      gameModalRef.current?.show()
      showChatBlock(isChatBlocked)
    }, [isChatBlocked])

    const hide = useRef(() => {
      gameModalRef.current?.hide()
      StatusBar.setHidden(true)
    }).current

    const onClickChatPhrases = useRef(async item => {
      const data = {
        message: item,
        ...(replyInfo.current && {
          replyToMessageType: replyInfo.current.replyMessageType,
          replyToUsername: replyInfo.current.replyUsername,
          replyToMessage: replyInfo.current.replyMessage,
        }),
      }

      onSendPress(data).then()
      closeActionSheet()
      replyInfo.current = null
      trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_TEMPLATE_MESSAGE_SENT, store.AuthStore, { chatMessage: `${item}` })
    }).current

    const chatPhrasesItems = ({ item, index }) => {
      return (
        <CustomPressable
          useRn={true}
          animationType={AnimationType.OPACITY}
          style={[
            styles.ChatPhrasesContainer,
            index === chatPhrasesFromConfig.length - 1 && styles.ChatOptionsBottomRadius,
            index === 0 && styles.ChatOptionsTopRadius,
          ]}
          onPress={() => onClickChatPhrases(item)}
        >
          <CustomText style={[styles.ChatPhrasesText, styles.ChatPhrasesTextWidth, styles.TextAlign]}>{item}</CustomText>
          <CustomImage resizeMode="contain" source={images['image_send']} style={styles.SendChatLogo} />
        </CustomPressable>
      )
    }

    const expandInputAnim = useRef(async () => {
      await Promise.all([
        animateTiming(iconTranslateX, 100, { duration: 200 }),
        animateTiming(iconOpacity, 0, { duration: 200 }),
        animateTiming(width, MODAL_WIDTH - 20, { duration: 200 })
      ])
    }).current

    const scaleDownInputAnim = useRef(async () => {
      await Promise.all([
        animateTiming(iconTranslateX, 0, { duration: 200 }),
        animateTiming(iconOpacity, 1, { duration: 200 }),
        animateTiming(width, MODAL_WIDTH - 100, { duration: 200 })
      ])
    }).current

    const onChangeText = async (text: string) => {
      inputText.current = text
      if (text.length > 0) {
        if (!inputAnimation.current) {
          inputAnimation.current = expandInputAnim
          await inputAnimation.current()
          inputAnimation.current = null
        }
      } else {
        scaleDownInputAnim()
      }
    }

    const getChatOptionItemLayout = (data, index) => {
      return { length: CHAT_OPTION_ITEM_HEIGHT, offset: CHAT_OPTION_ITEM_HEIGHT * index, index }
    }

    const chatOptionsList = [
      { id: 1, label: 'Mute spectator chat', key: 'muteSpectator' },
      { id: 2, label: 'Hide chat bubbles', key: 'hideChatBubble' },
      { id: 3, label: 'Mute all chat', key: 'muteAll' },
    ]

    const chatOptions = ({ item, index }) => {
      return (
        <CustomPressable
          useRn={true}
          animationType={AnimationType.OPACITY}
          style={[
            styles.ChatPhrasesContainer,
            index === 2 && styles.ChatOptionsBottomRadius,
            index === 0 && styles.ChatOptionsTopRadius,
          ]}
          onPress={() => onPressChatOption(item.key, index)}
        >
          <CustomText style={[styles.ChatPhrasesText, styles.ChatOptionText]}> {item.label} </CustomText>
          <CustomImage
            ref={ref => {
              checkBoxRef[index] = ref
            }}
            style={
              store.PokerTables.pokerTableSettings.chatSettings[item.key]
                ? styles.CheckBoxActiveImage
                : styles.CheckBoxImage
            }
            source={images['image_checkbox']}
          />
        </CustomPressable>
      )
    }

    const renderUsers = useRef(({ item, index }) => (
      <CustomPressable
        useRn={true}
        animationType={AnimationType.OPACITY}
        style={[
          styles.ChatPhrasesContainer,
          styles.UserListContainer,
          users.length === index + 1 && styles.ChatOptionsBottomRadius,
          index === 0 && styles.ChatOptionsTopRadius,
        ]}
        onPress={() => {
          if (chatInputRef.current) {
            chatInputRef.current.setNativeProps({ text: `${inputText.current}@${item.username} ` })
            chatInputRef.current.focus()
          }
          onChangeText(`${inputText.current}@${item.username} `)
          closeUserSheet()
        }}
      >
        <IconAvatar icon={getAvatarIcon(item.avatarId, store)} style={styles.UserListAvatarStyle} />
        <CustomText style={[styles.ChatPhrasesText, styles.UserNameText]}>{item.username}</CustomText>
      </CustomPressable>
    )).current

    const onReplyToMessage = (username, message, msgType, fromOption = false) => {
      if (fromOption) {
        msgOptionRef.current && msgOptionRef.current.setNativeProps({ display: 'none' })
        inputContainerRef.current && inputContainerRef.current.setNativeProps({ display: 'flex' })
      }
      const msg = Device.isIOS ? message : message?.length > 40 ? `${message?.slice(0, 40)}...` : message
      replyNameRef.current?.setNativeProps({ text: username })
      messageRef.current?.setNativeProps({ text: msg })
      replyBoxRef.current?.setNativeProps({ display: 'flex' })
      replyInfo.current = {
        replyUsername: username,
        replyMessage: message,
        replyMessageType: msgType,
      }
      setTimeout(() => {
        chatInputRef.current && chatInputRef.current.focus()
      }, 0)
    }
    const closeReplyBox = () => {
      replyBoxRef.current?.setNativeProps({ display: 'none' })
      replyNameRef.current?.setNativeProps({ text: '' })
      messageRef.current?.setNativeProps({ text: '' })
      replyInfo.current = null
    }

    const onLongPress = useRef((username, message, msgType) => {
      closeReplyBox()
      Keyboard.dismiss()
      replyInfo.current = {
        replyUsername: username,
        replyMessage: message,
        replyMessageType: msgType,
      }
      if (replyInfo.current.replyMessageType === 'TEXT') {
        copyRef.current && copyRef.current.setNativeProps({ display: 'flex' })
      }
      inputContainerRef.current && inputContainerRef.current.setNativeProps({ display: 'none' })
      msgOptionRef.current && msgOptionRef.current.setNativeProps({ display: 'flex' })
    }).current

    const onClickReplyOption = () => {
      onReplyToMessage(
        replyInfo.current.replyUsername,
        replyInfo.current.replyMessage,
        replyInfo.current.replyMessageType,
        true,
      )
    }

    const onClickCopyOption = () => {
      Clipboard.setString(replyInfo.current.replyMessage)
      msgOptionRef.current && msgOptionRef.current.setNativeProps({ display: 'none' })
      inputContainerRef.current && inputContainerRef.current.setNativeProps({ display: 'flex' })
      copyRef.current && copyRef.current.setNativeProps({ display: 'none' })
      replyInfo.current = null
      setTimeout(() => {
        chatInputRef.current && chatInputRef.current.focus()
      }, 0)
    }

    const renderItem = useCallback(
      ({ item }) => {
        const {
          avatarId,
          username: name,
          message,
          replyMessage,
          replyUsername,
          path,
          replyMessageType,
          voiceDuration,
        } = item
        const isSelf = name === username || name === 'You'
        return (
          <ChatItem
            avatarId={avatarId}
            username={name}
            message={message}
            isSelf={isSelf}
            replyMessage={replyMessage}
            replyUsername={replyUsername}
            onReplyToMessage={onReplyToMessage}
            onLongPress={onLongPress}
            path={path}
            replyMessageType={replyMessageType}
            voiceDuration={voiceDuration}
            currentAudio={currentAudio}
            setAudio={setAudio}
          />
        )
      },
      [currentAudio],
    )

    const onDeleteAudio = useRef(async () => {
      await AudioRecorderPlayer.stopRecorder()
      recordingAnimationRef.current && recordingAnimationRef.current.stop()
      audioTimerRef.current && audioTimerRef.current.setNativeProps({ text: '00:00' })
      audioContainerRef.current && audioContainerRef.current.setNativeProps({ display: 'none' })

      textContainerRef.current && textContainerRef.current.setNativeProps({ display: 'flex' })
      scaleDownInputAnim()
    }).current

    const onSendAudio = useRef(async () => {
      await AudioRecorderPlayer.stopRecorder()
      recordingAnimationRef.current && recordingAnimationRef.current.stop()
      sendAudioRef.current && sendAudioRef.current.setNativeProps({ pointerEvents: 'none' })
      const audioFileType = Device.isIOS ? 'm4a' : 'mp4'
      const fileSuffix = Device.isIOS ? '//' : '///'
      const path = `file:${fileSuffix}${RNFS.CachesDirectoryPath}/sound.${audioFileType}`
      const base64String = await RNFS.readFile(path, 'base64')
      const data = {
        voiceMessage: base64String,
        voiceDuration: audioDuration.current,
        type: 'AUDIO',
        ...(replyInfo.current && {
          replyToMessageType: replyInfo.current.replyMessageType,
          replyToUsername: replyInfo.current.replyUsername,
          replyToMessage: replyInfo.current.replyMessage,
        }),
      }
      onSendPress(data)
      replyInfo.current = null
    }).current

    const onLongPressAudioRecord = useRef(async () => {
      closeSheet()
      Keyboard.dismiss()
      expandInputAnim()
      textContainerRef.current && textContainerRef.current.setNativeProps({ display: 'none' })
      audioContainerRef.current && audioContainerRef.current.setNativeProps({ display: 'flex' })
      recordingAnimationRef.current && recordingAnimationRef.current.start()
      await AudioRecorderPlayer.startRecorder(time => {
        const _time = parseInt(`${time / 1000}`)
        const timeToShow = _time <= 9 ? `00:0${_time}` : `00:${_time}`
        audioTimerRef.current && audioTimerRef.current.setNativeProps({ text: timeToShow })
        audioDuration.current = _time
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

    const listEmptyComponent = useRef(() => (
      <GenericErrorLottie
        containerStyle={styles.InvertedEmptyListComponent}
        detail={translate(`emptyStateMessages.noChatHistoryAvailable`)}
        lottieSource={images['image_no_chats']}
        isLottie={false}
        isImage={true}
      />
    )).current

    const onModalHide = useRef(async () => {
      Keyboard.dismiss()
      await AudioRecorderPlayer.stopRecorder()
      await AudioRecorderPlayer.stopPlayer()
      replyInfo.current = null
      iconTranslateX.value = 0
      width.value = MODAL_WIDTH - 100
      iconOpacity.value = 1
      hide()
      closeActionSheet()
      closeOptionSheet()
      closeUserSheet()
      onHide()
    }).current

    const openUserList = () => {
      if (users.length > 0) {
        toggleUserSheet()
      }
    }

    const chatContent = () => (
      <View style={styles.FlexOne}>
        <FlatList
          ref={chatList}
          data={chatHistory || []}
          renderItem={renderItem}
          keyExtractor={(item, index) => item.username + index}
          inverted={true}
          ListEmptyComponent={listEmptyComponent}
          contentContainerStyle={!chatHistory?.length && styles.FlexOne}
        />
        <View ref={chatReplySection} style={styles.ReplySection}>
          <View ref={replyBoxRef} style={styles.ReplyContainer}>
            <View style={styles.ReplyInnerContainer}>
              <View style={[styles.RowCentred, styles.JustifyContentSB]}>
                <CustomTextInput
                  ref={replyNameRef}
                  style={styles.ReplyUserNameText}
                  underlineColorAndroid={null}
                  editable={false}
                />
                <CustomPressable
                  useRn={true}
                  animationType={AnimationType.OPACITY} onPress={closeReplyBox} hitSlop={{ top: 20, bottom: 30, left: 30, right: 20 }}>
                  <Icon name={'header-cross'} size={10} color={colors.palette.greyC9} />
                </CustomPressable>
              </View>
              <CustomTextInput ref={messageRef} style={styles.ReplyMessageText} underlineColorAndroid={null} editable={false} />
            </View>
          </View>
          <View style={styles.ChatActionContainer}>
            <View ref={msgOptionRef} style={styles.MessageOptionContainer}>
              <CustomPressable
                useRn={true}
                animationType={AnimationType.OPACITY} style={styles.MessageOptionBlock} onPress={onClickReplyOption}>
                <CustomImage source={images['image_reply_chat']} style={styles.MessageOptionIcon} />
                <CustomText style={styles.MessageOptionText}>Reply</CustomText>
              </CustomPressable>
              <CustomPressable
                useRn={true}
                animationType={AnimationType.OPACITY} ref={copyRef} style={[styles.MessageOptionBlock, styles.CopyOption]} onPress={onClickCopyOption}>
                <CustomImage source={images['image_clipboard']} style={styles.MessageOptionIcon} />
                <CustomText style={styles.MessageOptionText}>Copy</CustomText>
              </CustomPressable>
            </View>
             <Animated.View style={[styles.InputContainer, inputContainerStyle]} ref={inputContainerRef}>
              <CustomGradient
                colors={[colors.palette.grey2B, colors.palette.grey45]}
                useAngle={true}
                angle={260}
                angleCenter={{ x: 0.5, y: 0.5 }}
                style={styles.InputContainerGradient}
              >
                <View style={styles.AudioContainer} ref={audioContainerRef}>
                  <CustomPressable
                    useRn={true}
                    animationType={AnimationType.OPACITY} onPress={onDeleteAudio} onLongPress={onDeleteAudio}>
                    <CustomImage source={images['image_bin']} style={styles.BinImage} />
                  </CustomPressable>
                  <RecordingAnimation ref={recordingAnimationRef} />
                  <CustomTextInput
                    ref={audioTimerRef}
                    editable={false}
                    underlineColorAndroid={null}
                    style={styles.TimerText}
                    defaultValue={'00:00'}
                  />
                  <View ref={sendAudioRef} style={styles.SendAudioImage}>
                    <CustomPressable
                      animationType={AnimationType.OPACITY} onPress={onSendAudio} useRn={true}>
                      <CustomImage
                        source={images['image_send_button']}
                        style={styles.SendButton}
                        resizeMode="contain"
                      />
                    </CustomPressable>
                  </View>
                </View>
                <View style={styles.RowCentred} ref={textContainerRef}>
                  <CustomPressable
                    animationType={AnimationType.OPACITY}
                    useRn={true}
                    style={styles.TagUserContainer}
                    onPress={openUserList}
                    disabled={users.length === 0}
                  >
                    <CustomText style={styles.TagText}>@</CustomText>
                  </CustomPressable>
                  <CustomTextInput
                    ref={chatInputRef}
                    onFocus={closeSheet}
                    placeholder={translate('pokerTable.typeYourMessage')}
                    placeholderTextColor={colors.palette.greyCC}
                    style={styles.InputStyle}
                    autoCorrect={false}
                    onChangeText={onChangeText}
                    underlineColorAndroid={null}
                    multiline={true}
                  />
                  <View style={styles.SendMsgIconContainer}>
                    {!table?.newGameEngine && (
                      <CustomPressable
                        animationType={AnimationType.OPACITY}
                        style={[styles.StartRecordButtonContainer, audioButtonContainerStyle]}
                        onPress={checkPermissionAudio}
                      >
                        <ReanimatedCustomImage
                          source={images['image_audio_note']}
                          style={[styles.StartRecordButton, audioButtonStyle]}
                          resizeMode="contain"
                        />
                      </CustomPressable>
                    )}
                    <CustomPressable
                      animationType={AnimationType.OPACITY} style={[styles.SendButtonContainer, sendButtonStyle]} onPress={submitText}>
                      <ReanimatedCustomImage
                        source={images['image_send_button']}
                        style={[styles.SendButton, sendButtonImageStyle]}
                        resizeMode="contain"
                      />
                    </CustomPressable>
                  </View>
                </View>
              </CustomGradient>
             </Animated.View>
          <Animated.View style={[styles.Row, rowStyle]}>
            <Icon
              onPress={toggleActionSheet}
              style={styles.ChatActionIcon}
              name={'table-chat'}
              key={'table-chat'}
              size={26}
              color={colors.palette.grey}
            />
            <Icon
              name={'table-chat-more'}
              onPress={toggleOptionSheet}
              style={styles.ChatActionIcon}
              size={26}
              color={colors.palette.grey}
            />
          </Animated.View>
          </View>
        </View>
        <View ref={chatBlockSection} style={styles.ChatBlock}>
          <CustomImage source={images['image_block_sign']} style={styles.BlockSignImage}/>
          <View style={styles.ChatBlockContainer}>
            <CustomText style={styles.BlockTitle}>You have been blocked due to misconduct</CustomText>
            <CustomText style={styles.BlockDescription}>Please contact player relations</CustomText>
          </View>
        </View>
        <SwipeModal
          tag={'PokerModalChatActionSheet'}
          ref={actionSheetRef}
          animationOffset={-500}
          onBackdropPress={closeActionSheet}
          showHeader={false}
          modalStyle={styles.ModalSheetStyle}
          backdropColor={colors.palette.transparent}
          containerStyle={styles.CloseOptionModal}
        >
          <FlatList
            data={chatPhrasesFromConfig}
            scrollEnabled={false}
            keyExtractor={item => item}
            renderItem={chatPhrasesItems}
            getItemLayout={getChatOptionItemLayout}
            ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
            ListFooterComponent={() => <CancelButton onCancel={closeActionSheet} />}
            style={styles.ChatPhrasesFooter}
          />
        </SwipeModal>
        <SwipeModal
          tag={'PokerModalChatOptions'}
          ref={optionSheetRef}
          animationOffset={-500}
          onBackdropPress={closeOptionSheet}
          backdropColor={colors.palette.transparent}
          showHeader={false}
          modalStyle={styles.ModalSheetStyle}
          containerStyle={styles.CloseOptionModal}
        >
          <FlatList
            data={chatOptionsList}
            scrollEnabled={false}
            keyExtractor={item => item.label}
            renderItem={chatOptions}
            getItemLayout={getChatOptionItemLayout}
            ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
            ListFooterComponent={() => <CancelButton onCancel={closeOptionSheet} />}
            style={styles.ChatPhrasesFooter}
          />
        </SwipeModal>
        <SwipeModal
          tag={'PokerModalChatUserSheet'}
          ref={userSheetRef}
          animationOffset={-500}
          onBackdropPress={closeUserSheet}
          backdropColor={colors.palette.transparent}
          showHeader={false}
          modalStyle={styles.ModalSheetStyle}
          containerStyle={styles.CloseOptionModal}
        >
          <FlatList
            data={users}
            scrollEnabled={false}
            keyExtractor={item => item.username}
            renderItem={renderUsers}
            getItemLayout={getChatOptionItemLayout}
            ItemSeparatorComponent={() => <View style={styles.ChatPhrasesSeparator} />}
            ListFooterComponent={() => <CancelButton onCancel={closeUserSheet} />}
            style={styles.ChatPhrasesFooter}
          />
        </SwipeModal>
      </View>
    )

    useEffect(() => {
      inputText.current && chatInputRef.current && chatInputRef.current.setNativeProps({ text: inputText.current })
    }, [chatInputRef.current])

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerModalChat'}
        ref={gameModalRef}
        onBackdropPress={hide}
        showHeader={false}
        horizontal={true}
        slideDirection={'right'}
        animationOffset={-150}
        animationInDuration={250}
        animationOutDuration={250}
        lazy={true}
        modalStyle={styles.Modal}
        containerStyle={styles.ModalContainer}
        contentContainerStyle={styles.MainContainer}
        renderContent={renderContent}
        onModalHide={onModalHide}
      >
        <View style={styles.FlexOne}>
          <CustomKeyboardAvoidingView
            style={styles.FlexOne}
            behavior={'height'}
            keyboardVerticalOffset={15}
            enabled={!(Device.isAndroid && [28, 29].includes(Number(Platform.Version))) }
          >
           {AndroidUtils.isDeprecatedAndroid() ? <DeprecatedChat /> : chatContent()}
          </CustomKeyboardAvoidingView>
        </View>
      </SwipeModal>
    )
  }),
)

const initialState = { loaded: false, chatMessages: [], users: [], isChatBlocked: false }

export const PokerModalChat = forwardRef((props: PokerModalChatProps, ref) => {
  const store = useStores()
  const chatModalRef = useRef(null)

  const chatData = useRef(null)

  const [data, setData] = useState(initialState)

  const addMessage = useRef(() => {
    const table = store.PokerTables.activeTable
    const gameState = table?.c?.gameState || {}
    chatData.current = {
      loaded: true,
      chatMessages: gameState?.chatMessages || [],
      users: gameState?.userSeats?.filter(seat => seat.seatId !== gameState.userSeatId) || [],
      isChatBlocked: gameState?.isChatBlocked
    }
    setData(chatData.current)
  }).current

  const hide = () => {
    chatModalRef.current?.hide()
  }

  const show = () => {
    chatModalRef.current?.show()
    addMessage()
  }

  const onSendPress = useRef(async msg => {
    const table = store.PokerTables.activeTable
    await table?.c?.sendChatMessage(msg)
    hide()
  }).current

  const onHide = useRef(() => {
    chatData.current = null
    setData(initialState)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, addMessage }))

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      chatHistory={data.chatMessages}
      users={data.users}
      onSendPress={onSendPress}
      renderContent={data.loaded}
      onHide={onHide}
      isChatBlocked={data.isChatBlocked}
    />
  )
})
