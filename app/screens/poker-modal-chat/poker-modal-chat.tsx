import React, { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import {
  Animated,
  Easing,
  Keyboard,
  KeyboardAvoidingView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { useStores } from '@models'
import { styles } from './poker-modal-chat-style'
import { PokerModalChatComponentProps, PokerModalChatProps } from './poker-modal-chat.props'
import {
  AnimatedFastImage,
  CircularProgress,
  CustomGradient,
  CustomImage,
  GenericErrorLottie,
  IconAvatar,
  SwipeModal,
} from '@components'
import { colors, Icon } from '@theme'
import { AudioRecorderPlayer, Device, FlatList, images, trackCustomEvent } from '@utils'
import { translate } from '@translate'
import { PokerTableChatHistoryItemModel } from '../poker-table-main/poker-table-main-state.props'
import { Sentry } from '@services'
import { LongPressGestureHandler, PanGestureHandler, State } from 'react-native-gesture-handler'
import Clipboard from '@react-native-community/clipboard'
import { check, checkMultiple, PERMISSIONS, request, requestMultiple, RESULTS } from 'react-native-permissions'
import * as RNFS from 'react-native-fs'
import { SnackbarDuration, SnackbarStatus } from '@constants'

const CancelButton = props => {
  return (
    <View style={styles.ChatPhrasesFooterWrapper}>
      <TouchableOpacity activeOpacity={0.6} onPress={props.onCancel} style={styles.ChatPhrasesFooterContainer}>
        <Text style={styles.ChatPhrasesFooterText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  )
}

const CHAT_OPTION_ITEM_HEIGHT = 50

interface ChatItemProps {
  avatarId: number
  username: string
  message: string
  isSelf: boolean
  onReplyToMessage: (username, message, msgType) => void
  onLongPress: (username, message, msgType) => void
  replyMessage: string
  replyUsername: string
  path: string
  replyMessageType: string
  voiceDuration: number
  currentAudio: string
  setAudio: (path) => void
}

const getAvatarIcon = avatarId => {
  avatarId = parseInt(avatarId)
  if (avatarId) {
    if (avatarId > 0 && avatarId <= 25) {
      return 'avatar-' + avatarId
    } else {
      return 'avatar-1'
    }
  } else {
    return 'avatar-1'
  }
}

const RecordingAnimation = forwardRef((props, ref) => {
  const scaleY = useRef(new Animated.Value(0)).current
  const scaleY2 = useRef(new Animated.Value(0)).current
  const scaleY3 = useRef(new Animated.Value(0)).current
  const scaleY4 = useRef(new Animated.Value(0)).current

  const animation = useRef(
    Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(scaleY, { toValue: 8, duration: 100, useNativeDriver: true }),
          Animated.timing(scaleY, { toValue: 12, duration: 100, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(scaleY2, { toValue: 24, duration: 175, useNativeDriver: true }),
          Animated.timing(scaleY2, { toValue: 12, duration: 175, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(scaleY3, { toValue: 11, duration: 80, useNativeDriver: true }),
          Animated.timing(scaleY3, { toValue: 21, duration: 80, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.timing(scaleY4, { toValue: 32, duration: 150, useNativeDriver: true }),
          Animated.timing(scaleY4, { toValue: 26, duration: 150, useNativeDriver: true }),
        ]),
      ]),
    ),
  ).current

  const start = () => {
    animation.start()
  }

  const stop = () => {
    animation.reset()
    scaleY.setValue(1)
    scaleY2.setValue(1)
    scaleY3.setValue(1)
    scaleY4.setValue(1)
  }

  useImperativeHandle(ref, () => ({ start, stop }))

  return (
    <View style={styles.RowCentred}>
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY2 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY3 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY4 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY3 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY2 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY2 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY3 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY4 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY3 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY2 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY2 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY3 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY4 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY3 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY: scaleY2 }] }]} />
      <Animated.View style={[styles.WaveBar, { transform: [{ scaleY }] }]} />
    </View>
  )
})

const ChatItem = memo((props: ChatItemProps) => {
  const {
    avatarId,
    username,
    message,
    isSelf,
    onReplyToMessage,
    replyMessage,
    replyUsername,
    replyMessageType,
    onLongPress,
    path,
    voiceDuration,
    currentAudio,
    setAudio
  } = props
  const translateX = useRef(new Animated.Value(0)).current
  const opacity = useRef(new Animated.Value(0)).current
  const isSwiped = useRef(false)
  const animatedCircularRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const replyingToMessageType = path ? 'AUDIO' : 'TEXT'
  const filePath = Device.isIOS ? `file://${path}` : path

  useEffect(() => {
    if (currentAudio && playing && currentAudio !== filePath) {
      setPlaying(false)
    }
  }, [currentAudio])

  const onGestureEvent = useRef(({ nativeEvent }) => {
    if (nativeEvent.translationX > 0) {
      if (!isSwiped.current) isSwiped.current = true
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: nativeEvent.translationX,
          useNativeDriver: false,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 100,
          useNativeDriver: false,
        }),
      ]).start()
    }
  }).current

  const onHandlerStateChange = useRef(({ nativeEvent }) => {
    if (nativeEvent.state === State.END && isSwiped.current) {
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: false,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          useNativeDriver: false,
        }),
      ]).start()
      const msg = path ? `Voice Message ${voiceDuration}s` : message
      onReplyToMessage(username, msg, replyingToMessageType)
      isSwiped.current = false
    }
  }).current

  const onAudioClick = async () => {
    if (AudioRecorderPlayer.path === filePath) {
      if (playing) {
        AudioRecorderPlayer.pausePlayer()
        setPlaying(false)
      } else {
        AudioRecorderPlayer.resumePlayer()
        setPlaying(true)
      }
    } else {
      setPlaying(true)
      if (currentAudio !== filePath) {
        setAudio(filePath)
      }
      AudioRecorderPlayer.startPlayer(filePath, data => {
        const { totalDuration, progress, message } = data
        if (filePath === message) {
          animatedCircularRef.current &&
            animatedCircularRef.current.animate((progress / totalDuration) * 100, 1, Easing.quad)
          if (totalDuration === progress) {
            setPlaying(false)
          }
        }
      })
    }
  }
  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}
      activeOffsetX={0}
      activeOffsetY={500}
    >
      <LongPressGestureHandler
        onHandlerStateChange={({ nativeEvent }) => {
          if (nativeEvent.state === State.ACTIVE) {
            const msg = path ? `Voice Message ${voiceDuration}s` : message
            onLongPress(username, msg, replyingToMessageType)
          }
        }}
        minDurationMs={800}
      >
        <View style={{ flexDirection: 'row', marginVertical: 20 }}>
          <AnimatedFastImage
            source={images['image_reply_chat']}
            style={{
              height: 20,
              width: 20,
              position: 'absolute',
              opacity: opacity,
              transform: [{ translateX: Animated.subtract(translateX, 30) }],
            }}
          />
          <Animated.View
            style={[
              styles.FlatListItemContainer,
              isSelf && { flexDirection: 'row-reverse' },
              { transform: [{ translateX }] },
            ]}
          >
            <IconAvatar icon={getAvatarIcon(avatarId)} style={styles.AvatarStyle} />
            <CustomGradient
              colors={
                isSelf
                  ? [colors.palette.blue007, colors.palette.blue2A]
                  : [colors.palette.grey2B, colors.palette.grey45]
              }
              style={styles.BalloonOpponent}
              useAngle={true}
              angle={isSelf ? 238 : 253}
              angleCenter={{ x: 0.5, y: 0.5 }}
            >
              {!isSelf && <Text style={styles.GreyText}>{username}</Text>}

              {!!replyUsername && (
                <View
                  style={[
                    styles.ReplyContainer,
                    styles.RepliedContainer,
                    { backgroundColor: isSelf ? colors.palette.blueBA : colors.palette.blue2B },
                  ]}
                >
                  <View
                    style={[
                      styles.ReplyInnerContainer,
                      { borderLeftColor: isSelf ? colors.palette.blue9D : colors.palette.blue82 },
                    ]}
                  >
                    <Text style={[styles.ReplyUserNameText, styles.GreyText]}>{replyUsername}</Text>
                    <View style={[styles.RowCentred, replyMessageType === 'AUDIO' && { left: -8 }]}>
                      {replyMessageType === 'AUDIO' && (
                        <CustomImage source={images['image_audio_note_small']} style={styles.AudioNoteSmallImg} />
                      )}
                      <Text numberOfLines={1} style={styles.ReplyMessageText}>
                        {replyMessage}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
              {!path && <Text style={[styles.ChatText, isSelf && { paddingTop: 0 }]}>{message}</Text>}
              {!!path && (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity activeOpacity={0.6} onPress={onAudioClick} style={styles.CircularWrapper}>
                    <View style={styles.MusicControlButton}>
                      <CustomImage
                        source={playing ? images['image_pause_icon'] : images['image_play_icon']}
                        style={styles.MusicControlIcon}
                        resizeMode={'contain'}
                      />
                    </View>
                    <CircularProgress
                      size={28}
                      width={2}
                      fill={0}
                      rotation={0}
                      ref={ref => {
                        animatedCircularRef.current = ref
                      }}
                      tintColor={colors.palette.orange}
                      backgroundColor={colors.palette.whiteO1}
                    />
                  </TouchableOpacity>
                  <View style={styles.DurationText}>
                    <Text style={{ fontSize: 10 }}>{voiceDuration}s</Text>
                  </View>
                </View>
              )}
            </CustomGradient>
          </Animated.View>
        </View>
      </LongPressGestureHandler>
    </PanGestureHandler>
  )
})

const PokerModalChatComponent = memo(
  forwardRef((props: PokerModalChatComponentProps, ref) => {
    const { onHide, onSendPress, chatHistory, users, renderContent } = props

    const optionSheetRef = useRef(null)
    const actionSheetRef = useRef(null)
    const userSheetRef = useRef(null)
    const inputText = useRef('')
    const chatInputRef = useRef<TextInput>(null)
    const chatList = useRef<FlatList<any>>(null)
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
    const iconTranslateX = useRef(new Animated.Value(0)).current
    const width = useRef(new Animated.Value(Device.horizontalScale(200))).current
    const iconOpacity = useRef(new Animated.Value(1)).current
    const audioTimerRef = useRef(null)
    const audioContainerRef = useRef(null)
    const textContainerRef = useRef(null)
    const audioDuration = useRef(0)
    const recordingAnimationRef = useRef(null)
    const sendAudioRef = useRef(null)
    const copyRef = useRef(null)
    const [currentAudio, setAudio] = useState(null)
    const inputAnimation = useRef(null)

    const store = useStores()
    const authDetails = store.AuthStore
    const { userNickname: username } = authDetails
    const chatPhrasesFromConfig = store.AppStaticConfigStore.chatPhrases
    const voiceMaxDuration = store.AppStaticConfigStore.voiceMaxDuration

    useEffect(() => {
      if (inputText.current) {
        iconTranslateX.setValue(500)
        width.setValue(Device.horizontalScale(280))
        iconOpacity.setValue(0)
      }
    }, [renderContent])

    const closeActionSheet = () => {
      actionModalRef.current = false
      if (!actionSheetRef?.current) {
        Sentry.log(
          `Screen: poker-modal-chat, method: closeActionSheet, ref: actionSheetRef, refValue: ${actionSheetRef}`,
        )
      }
      actionSheetRef.current && actionSheetRef.current.hide()
    }

    const openedActionSheet = async () => {
      actionModalRef.current = true
      if (!actionSheetRef?.current) {
        Sentry.log(
          `Screen: poker-modal-chat, method: openedActionSheet, ref: actionSheetRef, refValue: ${actionSheetRef}`,
        )
      }
      actionSheetRef.current && actionSheetRef.current.show()
      Keyboard.dismiss()
      await trackCustomEvent(authDetails, translate(`trackingEventNames.buttonClick`), `CLICKED_TEMPLATE_CHAT_MESSAGE_ICON`)
    }

    const closeOptionSheet = () => {
      optionModalRef.current = false
      if (!optionSheetRef?.current) {
        Sentry.log(
          `Screen: poker-modal-chat, method: closeOptionSheet, ref: optionSheetRef, refValue: ${optionSheetRef}`,
        )
      }
      optionSheetRef.current && optionSheetRef.current.hide()
    }

    const onPressChatOption = (key, index) => {
      const value = !store.PokerTables.pokerTableSettings.chatSettings[key]
      store.PokerTables.setChatSettings(key)
      checkBoxRef[index].setNativeProps({ style: value ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    }

    const openOptionSheet = () => {
      optionModalRef.current = true
      if (!optionSheetRef?.current) {
        Sentry.log(
          `Screen: poker-modal-chat, method: openOptionSheet, ref: optionSheetRef, refValue: ${optionSheetRef}`,
        )
      }
      optionSheetRef.current && optionSheetRef.current.show()
      Keyboard.dismiss()
    }

    const openUserSheet = () => {
      usersModalRef.current = true
      if (!userSheetRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: openUserSheet, ref: userSheetRef, refValue: ${userSheetRef}`)
      }
      userSheetRef.current && userSheetRef.current.show()
      Keyboard.dismiss()
    }

    const closeUserSheet = () => {
      usersModalRef.current = false
      if (!userSheetRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: closeUserSheet, ref: userSheetRef, refValue: ${userSheetRef}`)
      }
      userSheetRef.current && userSheetRef.current.hide()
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

      await onSendPress(data)
      Keyboard.dismiss()
      chatInputRef.current.setNativeProps({ text: '' })
      inputText.current = ''
      replyInfo.current = null
    }

    const hide = useRef(() => {
      if (!gameModalRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: hide, ref: gameModalRef, refValue: ${gameModalRef}`)
      }
      gameModalRef.current && gameModalRef.current.hide()
      StatusBar.setHidden(true)
    }).current

    const show = useRef(() => {
      StatusBar.setHidden(false)
      if (!gameModalRef?.current) {
        Sentry.log(`Screen: poker-modal-chat, method: show, ref: gameModalRef, refValue: ${gameModalRef}`)
      }
      gameModalRef.current && gameModalRef.current.show()
    }).current

    const onClickChatPhrases = useRef(async (item) => {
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
      await trackCustomEvent(authDetails, translate(`trackingEventNames.templateChatMsg`), `TEMPLATE_MESSAGE - ${item}`)

    }).current

    const chatPhrasesItems = ({ item, index }) => {
      return (
        <TouchableOpacity
          activeOpacity={0.6}
          style={[
            styles.ChatPhrasesContainer,
            index === (chatPhrasesFromConfig.length - 1) && styles.ChatOptionsBottomRadius,
            index === 0 && styles.ChatOptionsTopRadius,
          ]}
          onPress={() => onClickChatPhrases(item)}
        >
          <Text style={[styles.ChatPhrasesText, styles.TextAlign]}> {item} </Text>
          <CustomImage resizeMode="contain" source={images['image_send']} style={styles.SendChatLogo} />
        </TouchableOpacity>
      )
    }

    const onChangeText = (text: string) => {
      inputText.current = text
      if (text.length > 0) {
        if (!inputAnimation.current) {
          inputAnimation.current = Animated.parallel([
            Animated.timing(iconTranslateX, {
              toValue: 100,
              duration: 200,
              useNativeDriver: true,
            }),
            Animated.timing(iconOpacity, {
              toValue: 0,
              duration: 200,
              useNativeDriver: true,
            }),
            Animated.timing(width, {
              toValue: Device.horizontalScale(280),
              duration: 200,
              useNativeDriver: false,
            }),
          ])
          inputAnimation.current.start(() => {
            inputAnimation.current = null
          })
        }

      } else {
        Animated.parallel([
          Animated.timing(iconTranslateX, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(iconOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(width, {
            toValue: Device.horizontalScale(200),
            duration: 200,
            useNativeDriver: false,
          }),
        ]).start()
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
        <TouchableOpacity
          activeOpacity={0.6}
          style={[
            styles.ChatPhrasesContainer,
            index === 2 && styles.ChatOptionsBottomRadius,
            index === 0 && styles.ChatOptionsTopRadius,
          ]}
          onPress={() => onPressChatOption(item.key, index)}
        >
          <Text style={[styles.ChatPhrasesText, styles.ChatOptionText]}> {item.label} </Text>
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
        </TouchableOpacity>
      )
    }

    const renderUsers = useRef(({ item, index }) => (
      <TouchableOpacity
        activeOpacity={0.6}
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
        <IconAvatar icon={getAvatarIcon(item.avatarId)} style={styles.UserListAvatarStyle} />
        <Text style={[styles.ChatPhrasesText, styles.UserNameText]}>{item.username}</Text>
      </TouchableOpacity>
    )).current

    const onReplyToMessage = (username, message, msgType, fromOption = false) => {
      if (fromOption) {
        msgOptionRef.current && msgOptionRef.current.setNativeProps({ display: 'none' })
        inputContainerRef.current && inputContainerRef.current.setNativeProps({ display: 'flex' })
      }
      const msg = Device.isIOS ? message : message.length > 40 ? `${message.slice(0, 40)}...` : message
      replyNameRef.current.setNativeProps({ text: username })
      messageRef.current.setNativeProps({ text: msg })
      replyBoxRef.current.setNativeProps({ display: 'flex' })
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
      replyBoxRef.current.setNativeProps({ display: 'none' })
      replyNameRef.current.setNativeProps({ text: '' })
      messageRef.current.setNativeProps({ text: '' })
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

    const renderItem = useCallback(({ item }) => {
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
      const isSelf = name === username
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
    }, [currentAudio])

    const onDeleteAudio = useRef(async () => {
      await AudioRecorderPlayer.stopRecorder()
      recordingAnimationRef.current && recordingAnimationRef.current.stop()
      audioTimerRef.current && audioTimerRef.current.setNativeProps({ text: '00:00' })
      audioContainerRef.current && audioContainerRef.current.setNativeProps({ display: 'none' })

      textContainerRef.current && textContainerRef.current.setNativeProps({ display: 'flex' })
      Animated.parallel([
        Animated.timing(iconTranslateX, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(iconOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(width, {
          toValue: Device.horizontalScale(200),
          duration: 200,
          useNativeDriver: false,
        }),
      ]).start()
    }).current

    const onSendAudio = useRef(
      async () => {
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
      }
    ).current

    const onLongPressAudioRecord = useRef(async () => {
      Keyboard.dismiss()
      Animated.parallel([
        Animated.timing(iconTranslateX, {
          toValue: 100,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(iconOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(width, {
          toValue: Device.horizontalScale(280),
          duration: 200,
          useNativeDriver: false,
        }),
      ]).start(async () => {
        textContainerRef.current && textContainerRef.current.setNativeProps({ display: 'none' })
        audioContainerRef.current && audioContainerRef.current.setNativeProps({ display: 'flex' })
        recordingAnimationRef.current && recordingAnimationRef.current.start()
        await AudioRecorderPlayer.startRecorder(time => {
          const _time = parseInt(`${time / 1000}`)
          const timeToShow = _time <= 9 ? `00:0${_time}` : `00:${_time}`
          audioTimerRef.current && audioTimerRef.current.setNativeProps({ text: timeToShow })
          audioDuration.current = _time
          if (_time > (voiceMaxDuration - 1)) {
            recordingAnimationRef.current && recordingAnimationRef.current.stop()
          }
        }, voiceMaxDuration)
      })
    }).current

    const requestAudioIosPermission = () => {
      request(PERMISSIONS.IOS.MICROPHONE).then(async result => {
        if (result === RESULTS.GRANTED) {
          await onLongPressAudioRecord()
        } else {
          store.ToasterStore.addSnackbar(
            'Microphone Permission denied',
            SnackbarStatus.FAILURE,
            true,
            SnackbarDuration.MEDIUM,
          )
        }
      })
    }

    const checkPermissionAudio = async () => {
      if (Device.isIOS) {
        check(PERMISSIONS.IOS.MICROPHONE).then(async result => {
          switch (result) {
            case RESULTS.UNAVAILABLE:
              store.ToasterStore.addSnackbar(
                'Microphone Permission not available on this device',
                SnackbarStatus.FAILURE,
                true,
                SnackbarDuration.MEDIUM,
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
              store.ToasterStore.addSnackbar(
                'Microphone Permission denied',
                SnackbarStatus.FAILURE,
                true,
                SnackbarDuration.MEDIUM,
              )
              break
          }
        })
      } else {
        checkMultiple([
          PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
          PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
          PERMISSIONS.ANDROID.RECORD_AUDIO,
        ]).then(async status => {
          if (
            status[PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE] === RESULTS.GRANTED &&
            status[PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE] === RESULTS.GRANTED &&
            status[PERMISSIONS.ANDROID.RECORD_AUDIO] === RESULTS.GRANTED
          ) {
            await onLongPressAudioRecord()
          } else {
            requestMultiple([
              PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
              PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
              PERMISSIONS.ANDROID.RECORD_AUDIO,
            ]).then(async statuses => {
              if (
                statuses[PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE] === RESULTS.GRANTED &&
                statuses[PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE] === RESULTS.GRANTED &&
                statuses[PERMISSIONS.ANDROID.RECORD_AUDIO] === RESULTS.GRANTED
              ) {
                await onLongPressAudioRecord()
              } else {
                store.ToasterStore.addSnackbar(
                  'All Permissions are not granted',
                  SnackbarStatus.FAILURE,
                  true,
                  SnackbarDuration.MEDIUM,
                )
              }
            })
          }
        })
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

    const closeSheet = () => {
      closeActionSheet()
      closeOptionSheet()
      closeUserSheet()
    }

    const onModalHide = useRef(async () => {
      Keyboard.dismiss()
      await AudioRecorderPlayer.stopRecorder()
      await AudioRecorderPlayer.stopPlayer()
      replyInfo.current = null
      iconTranslateX.setValue(0)
      width.setValue(Device.horizontalScale(200))
      iconOpacity.setValue(1)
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
      <View style={{ flex: 1 }}>
        <FlatList
          ref={chatList}
          data={chatHistory || []}
          renderItem={renderItem}
          keyExtractor={(item, index) => item.username + index}
          inverted={true}
          ListEmptyComponent={listEmptyComponent}
          contentContainerStyle={!chatHistory?.length && { flex: 1 }}
        />
        <View ref={replyBoxRef} style={styles.ReplyContainer}>
          <View style={styles.ReplyInnerContainer}>
            <View style={[styles.RowCentred, styles.RowSB]}>
              <TextInput
                ref={replyNameRef}
                style={styles.ReplyUserNameText}
                underlineColorAndroid={null}
                editable={false}
              />
              <TouchableOpacity activeOpacity={0.6} onPress={closeReplyBox} hitSlop={{ top: 20, bottom: 30, left: 30, right: 20 }}>
                <Icon name={'header-cross'} size={10} color={colors.palette.greyC9} />
              </TouchableOpacity>
            </View>
            <TextInput ref={messageRef} style={styles.ReplyMessageText} underlineColorAndroid={null} editable={false} />
          </View>
        </View>
        <View style={styles.ChatActionContainer} onStartShouldSetResponder={() => true} onResponderGrant={closeSheet}>
          <View ref={msgOptionRef} style={styles.MessageOptionContainer}>
            <TouchableOpacity style={styles.MessageOptionBlock} activeOpacity={0.6} onPress={onClickReplyOption}>
              <CustomImage source={images['image_reply_chat']} style={styles.MessageOptionIcon} />
              <Text style={styles.MessageOptionText}>Reply</Text>
            </TouchableOpacity>
            <TouchableOpacity ref={copyRef} style={[styles.MessageOptionBlock, { display: 'none' }]} activeOpacity={0.6} onPress={onClickCopyOption}>
              <CustomImage source={images['image_clipboard']} style={styles.MessageOptionIcon} />
              <Text style={styles.MessageOptionText}>Copy</Text>
            </TouchableOpacity>
          </View>
          <Animated.View style={[styles.InputContainer, { width: width }]} ref={inputContainerRef}>
            <CustomGradient
              colors={[colors.palette.grey2B, colors.palette.grey45]}
              useAngle={true}
              angle={260}
              angleCenter={{ x: 0.5, y: 0.5 }}
              style={styles.InputContainerGradient}
            >
              <View style={styles.AudioContainer} ref={audioContainerRef}>
                <TouchableOpacity activeOpacity={0.6} onPress={onDeleteAudio} onLongPress={onDeleteAudio}>
                  <CustomImage source={images['image_bin']} style={styles.BinImage} />
                </TouchableOpacity>
                <RecordingAnimation ref={recordingAnimationRef} />
                <TextInput
                  ref={audioTimerRef}
                  editable={false}
                  underlineColorAndroid={null}
                  style={styles.TimerText}
                  defaultValue={'00:00'}
                />
                <View ref={sendAudioRef} style={styles.SendAudioImage}>
                  <TouchableOpacity activeOpacity={0.6} onPress={onSendAudio}>
                    <AnimatedFastImage
                      source={images['image_send_button']}
                      style={styles.SendButton}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.RowCentred} ref={textContainerRef}>
                <TouchableOpacity style={{ marginLeft: 10 }} activeOpacity={0.6} onPress={openUserList} disabled={users.length === 0}>
                  <Text style={styles.TagText}>@</Text>
                </TouchableOpacity>
                <TextInput
                  ref={chatInputRef}
                  onFocus={closeSheet}
                  placeholder={'Type your message'}
                  placeholderTextColor={colors.palette.greyCC}
                  style={styles.InputStyle}
                  autoCorrect={false}
                  onChangeText={onChangeText}
                  underlineColorAndroid={null}
                  multiline={true}
                />
                <View style={styles.SendMsgIconContainer}>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={{ position: 'absolute', right: -2, zIndex: iconOpacity }}
                    onPress={checkPermissionAudio}
                  >
                    <AnimatedFastImage
                      source={images['image_audio_note']}
                      style={{ width: 36, height: 36, opacity: iconOpacity }}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={submitText}
                    style={{
                      position: 'absolute',
                      right: 2,
                      zIndex: Animated.subtract(1, Animated.multiply(iconOpacity, 1)),
                    }}
                  >
                    <AnimatedFastImage
                      source={images['image_send_button']}
                      style={[
                        styles.SendButton,
                        {
                          opacity: Animated.subtract(1, Animated.multiply(iconOpacity, 1)),
                        },
                      ]}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </CustomGradient>
          </Animated.View>
          <Animated.View style={{ flexDirection: 'row', transform: [{ translateX: iconTranslateX }] }}>
            <Icon
              onPress={toggleActionSheet}
              style={styles.ChatActionIcon}
              name={'table-chat'}
              key={'table-chat'}
              size={Device.horizontalScale(24)}
              color={colors.palette.grey}
            />
            <Icon
              name={'table-chat-more'}
              onPress={toggleOptionSheet}
              style={styles.ChatActionIcon}
              size={Device.horizontalScale(24)}
              color={colors.palette.grey}
            />
          </Animated.View>
        </View>
        <SwipeModal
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
        onModalHide={onModalHide}
        animationOffset={-200}
        slideDirection={'right'}
        showHeader={false}
        lazy={true}
        modalStyle={styles.Modal}
        renderContent={renderContent}
        containerStyle={styles.ModalContainer}
        contentContainerStyle={styles.MainContainer}
      >
        <View style={{ flex: 1 }}>
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            enabled={true}
            behavior={Device.isIOS ? 'height' : 'padding'}
            keyboardVerticalOffset={15}
          >
            {chatContent()}
          </KeyboardAvoidingView>
        </View>
      </SwipeModal>
    )
  }),
)

export const PokerModalChat = forwardRef((props: PokerModalChatProps, ref) => {
  const store = useStores()
  const chatModalRef = useRef(null)
  const [data, setData] = useState<{ loaded: boolean; chatMessages: PokerTableChatHistoryItemModel[]; users: [] }>({
    loaded: false,
    chatMessages: [],
    users: [],
  })

  const addMessage = useRef(gameState => {
    setData({
      loaded: true,
      chatMessages: gameState?.state?.chatMessages || [],
      users: gameState?.state?.userSeats.filter(seat => seat.seatId !== gameState?.state?.userSeatId) || [],
    })
  }).current

  const show = gameState => {
    if (!chatModalRef?.current) {
      Sentry.log(`Screen: poker-modal-chat, method: parent show, ref: chatModalRef, refValue: ${chatModalRef}`)
    }
    chatModalRef.current && chatModalRef.current.show()
    addMessage(gameState)
  }

  const hide = () => {
    if (!chatModalRef?.current) {
      Sentry.log(`Screen: poker-modal-chat, method: parent hide, ref: chatModalRef, refValue: ${chatModalRef}`)
    }
    chatModalRef.current && chatModalRef.current.hide()
  }

  const onSendPress = useRef(async msg => {
    const table = store.PokerTables.activeTable
    await table.c.sendChatMessage(msg)
    hide()
  }).current

  const onHide = () => {
    setData({ loaded: false, chatMessages: [], users: [] })
  }

  useImperativeHandle(ref, () => ({ show, hide, addMessage }))

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      onHide={onHide}
      chatHistory={data.chatMessages}
      users={data.users}
      onSendPress={onSendPress}
      renderContent={data.loaded}
    />
  )
})
