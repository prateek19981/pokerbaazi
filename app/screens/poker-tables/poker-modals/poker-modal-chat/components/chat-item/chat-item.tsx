import { ACTIVE_AVATAR } from '@constants'
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Easing, View } from 'react-native'
import Animated, {
  Extrapolation,
  FadeInDown,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'

import { useStores } from '@models'
import { AudioRecorderPlayer, Device, images } from '@utils'
import { CircularProgressRef, CustomImage, CustomText, IconAvatar } from '@components'
import { colors } from '@theme'

import { styles } from './chat-item.style'
import { ReplyContainer } from '../reply-container/reply-container'
import { AudioMessageContainer } from '../audio-message-container/audio-message-container'
import { MESSAGE_TYPE } from '../../poker-modal-chat.props'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { Timestamp } from '../timestamp/timestamp'
import { EmojiMessage } from '../emoji-message/emoji-message'
import { getAvatarIcon } from '@assets'

const usernameColors = [
  colors.palette.greenF00,
  colors.palette.yellow0B,
  colors.palette.pinkFFA,
  colors.palette.orange05,
]

const swipeVelocityMultiplier = Device.isAndroid ? 2 : 1.5

const ContextMenuActions: Array<ContextMenuAction> = [
  // { title: "Copy", systemIcon: 'doc.on.doc' },
  { title: "Reply", systemIcon: 'arrow.down.message' }
]

if (Device.isIOS) {
  ContextMenuActions.push({ title: "Report", systemIcon: 'exclamationmark.bubble', subtitle: 'Coming Soon', disabled: true, destructive: true })
}

const SWIPE_THRESHOLD_FOR_REPLY = 40

export interface ChatItemProps {
  avatarId: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  username: string
  message: string
  messageType: MESSAGE_TYPE
  isSelf: boolean
  onReplyToMessage: FunctionType
  onLongPressOptionSelection: FunctionType
  replyMessage: string
  replyUsername: string
  path: string
  replyMessageType: string
  voiceDuration: number
  timestamp: number
  isSwipeable: boolean
  vibrate: FunctionType
}

export const ChatItem = memo((props: ChatItemProps) => {
  const {
    avatarId,
    activeAvatar,
    avatarExternalImage,
    username,
    message,
    messageType,
    isSelf,
    onReplyToMessage,
    replyMessage,
    replyUsername,
    replyMessageType,
    onLongPressOptionSelection,
    path,
    voiceDuration,
    timestamp,
    isSwipeable,
    vibrate
  } = props

  const usernameColor = usernameColors[avatarId % usernameColors.length]
  const isEmoji = messageType === MESSAGE_TYPE.EMOJI

  const store = useStores()
  const translateX = useSharedValue(0, true)
  const animatedCircularRef = useRef<CircularProgressRef>(null)
  const isReplying = useRef(false)

  const [playing, setPlaying] = useState(false)
  const [currentAudio, setAudio] = useState(null)
  const [isSwipeGestureActive, setSwipeGestureActive] = useState(false)

  const replyingToMessageType = path ? 'AUDIO' : 'TEXT'
  const filePath = Device.isIOS ? `file://${path}` : path

  const messageBlockStyle = useAnimatedStyle(() => {
    return { transform: [{ translateX: translateX.value }] }
  })

  const replyStyle = useAnimatedStyle(() => {
    const opacity = interpolate(translateX.value, [0, 60], [0, 1], Extrapolation.CLAMP)
    return { opacity }
  })

  useEffect(() => {
    if (currentAudio && playing && currentAudio !== filePath) {
      setPlaying(false)
    }
  }, [currentAudio])

  const setIsReplying = useRef((value: boolean) => {
    if (isReplying.current !== value) {
      isReplying.current = value
      if (value) {
        vibrate()
      }
    }
  }).current

  const dragFinish = useRef((force: boolean) => {
    if (isReplying.current || force) {
      if (force && !isReplying.current) {
        vibrate()
      }
      const msg = path ? `Voice Message ${voiceDuration}s` : message
      onReplyToMessage(username, msg, replyingToMessageType)
    }
  }).current

  const panGesture = useMemo(() => Gesture.Pan()
    .activeOffsetX([-10, 10])
    .activeOffsetY([-100, 100])
    .enabled(isSwipeable && !isEmoji)
    .onStart(() => {
      runOnJS(setIsReplying)(false)
    })
    .onChange(({ translationX }) => {
      if (translationX > 0) {
        translateX.value = translationX
        runOnJS(setIsReplying)(translationX > SWIPE_THRESHOLD_FOR_REPLY)
      }
      if (translateX.value > SWIPE_THRESHOLD_FOR_REPLY/2) {
        runOnJS(setSwipeGestureActive)(true)
      }
    })
    .onEnd(({ translationX, velocityX }) => {
      runOnJS(dragFinish)(translationX > SWIPE_THRESHOLD_FOR_REPLY)
      translateX.value = withSpring(0, { velocity: (velocityX * swipeVelocityMultiplier), overshootClamping: true })
    })
    .onFinalize(() => {
      runOnJS(setSwipeGestureActive)(false)
    })
    , [])

  const onAudioClick = useCallback(() => {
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
        setAudio(filePath as any)
      }
      AudioRecorderPlayer.startPlayer(filePath, (data: { totalDuration: number; progress: number; message: any }) => {
        const { totalDuration, progress, message } = data
        if (filePath === message) {
          if (animatedCircularRef.current) {
            animatedCircularRef.current.animate((progress / totalDuration) * 100, 1, Easing.quad)
          }
          if (totalDuration === progress) {
            setPlaying(false)
          }
        }
      })
    }
  }, [playing])

  const onContextMenuPress = useRef(({ nativeEvent }) => {
    if (!isEmoji) {
      const msg = path ? `Voice Message ${voiceDuration}s` : message
      onLongPressOptionSelection(username, msg, replyingToMessageType, nativeEvent?.name || "")
    }
  }).current

  const AudioOrTextMessage = () => {
    let tagText = ''
    let messageText = String(message)
    const text = messageText?.split('@')
    if (text[0] === "") {
      const breakMessage = messageText.split(' ')
      const username = breakMessage[0] || ''
      const pendingMessage = messageText.replace(username, '')
      tagText = `${username}`
      messageText = pendingMessage
    }

    const Children = <View style={[styles.BalloonOpponent, isSelf && styles.BalloonSelf]} testID={`${timestamp}`}>
      <CustomText style={[styles.UsernameText, !isSelf && { color: usernameColor }]}>{isSelf ? 'You' : username}</CustomText>
      {!!replyUsername && <ReplyContainer isSelf={isSelf} replyMessage={replyMessage} replyUsername={replyUsername} replyMessageType={replyMessageType} />}
      {!path && <CustomText style={[styles.ChatText, isSelf && styles.AudioText]}><CustomText style={styles.TagText}>{tagText}</CustomText>{messageText}</CustomText>}
      {!!path && <AudioMessageContainer animatedCircularRef={animatedCircularRef} onAudioClick={onAudioClick} playing={playing} voiceDuration={voiceDuration} />}
      <Timestamp timestamp={timestamp} />
    </View>

    if (isSwipeGestureActive) {
      return <>
        {Children}
      </>
    }

    return (
      <ContextMenu
        actions={ContextMenuActions}
        onPress={onContextMenuPress}
        previewBackgroundColor={colors.palette.transparent}
        testID={`${timestamp}`}
      >
        {Children}
      </ContextMenu>
    )
  }

  return (
    <>
      {!isEmoji
        ? <Animated.View style={[styles.ReplyChatImgContainer, replyStyle]}>
          <CustomImage source={images['image_reply_chat']} style={styles.ReplyChatImg} />
        </Animated.View>
        : null
      }
      <GestureDetector gesture={panGesture}>
        <Animated.View entering={FadeInDown} style={[styles.ChatMessageContainer, isSelf && styles.FlexReverse, messageBlockStyle]}>
          <IconAvatar icon={getAvatarIcon(avatarId)} style={styles.AvatarStyle} showRing={true} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} />
          {isEmoji
            ? <EmojiMessage username={username} usernameColor={usernameColor} message={message} timestamp={timestamp} isSelf={isSelf} />
            : <AudioOrTextMessage />
          }
        </Animated.View>
      </GestureDetector>
    </>
  )
})
