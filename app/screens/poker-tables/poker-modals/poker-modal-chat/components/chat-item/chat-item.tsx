import React, { memo, useEffect, useRef, useState } from 'react'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Easing, View } from 'react-native'
import { styles } from './chat-item.style'
import { useStores } from '@models'
import { AudioRecorderPlayer, Device, getAvatarIcon, images } from '@utils'
import { animateSpring, animateTiming } from '../../../../poker-table-view-new/blocks'
import { LongPressGestureHandler, PanGestureHandler, State } from 'react-native-gesture-handler'
import {
  CircularProgress,
  CustomGradient,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  IconAvatar,
  ReanimatedFastImage,
} from '@components'
import { colors } from '@theme'
import { ChatItemProps } from './chat-item.props'

export const ChatItem = memo((props: ChatItemProps) => {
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
    setAudio,
  } = props

  const store = useStores()
  const translateX = useSharedValue(0)
  const opacity = useSharedValue(0)
  const isSwiped = useRef(false)
  const animatedCircularRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const replyingToMessageType = path ? 'AUDIO' : 'TEXT'
  const filePath = Device.isIOS ? `file://${path}` : path

  const replyChatStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateX: translateX.value - 30 }],
    }
  })

  const reverseStyle = useAnimatedStyle(() => {
    return { transform: [{ translateX: translateX.value }] }
  })

  useEffect(() => {
    if (currentAudio && playing && currentAudio !== filePath) {
      setPlaying(false)
    }
  }, [currentAudio])

  const onGestureEvent = useRef(({ nativeEvent }) => {
    if (nativeEvent.translationX > 0) {
      if (!isSwiped.current) isSwiped.current = true
      animateSpring(translateX, nativeEvent.translationX)
      animateTiming(opacity, 1, { duration: 100 })
    }
  }).current

  const onHandlerStateChange = useRef(({ nativeEvent }) => {
    if (nativeEvent.state === State.END && isSwiped.current) {
      animateSpring(translateX, 0)
      animateTiming(opacity, 0)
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
        <View style={styles.ChatMessageBlock}>
          <ReanimatedFastImage
            source={images['image_reply_chat']}
            style={[styles.ReplyChatImg, replyChatStyle]}
          />
          <Animated.View
            style={[
              styles.FlatListItemContainer,
              isSelf && styles.FlexReverse,
              reverseStyle,
            ]}
          >
            <IconAvatar icon={getAvatarIcon(avatarId, store)} style={styles.AvatarStyle} />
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
              {!isSelf && <CustomText style={styles.GreyText}>{username}</CustomText>}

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
                    <CustomText style={[styles.ReplyUserNameText, styles.GreyText]}>{replyUsername}</CustomText>
                    <View style={[styles.RowCentred, replyMessageType === 'AUDIO' && styles.AudioMessage]}>
                      {replyMessageType === 'AUDIO' && (
                        <CustomImage source={images['image_audio_note_small']} style={styles.AudioNoteSmallImg} />
                      )}
                      <CustomText numberOfLines={1} style={styles.ReplyMessageText}>
                        {replyMessage}
                      </CustomText>
                    </View>
                  </View>
                </View>
              )}
              {!path && <CustomText style={[styles.ChatText, isSelf && styles.AudioText]}>{message}</CustomText>}
              {!!path && (
                <View style={styles.RowCentred}>
                  <CustomTouchableOpacity onPress={onAudioClick} style={styles.CircularWrapper}>
                    <View style={styles.MusicControlButton}>
                      <CustomImage
                        source={playing ? images['image_pause_icon'] : images['image_play_icon']}
                        style={styles.MusicControlIcon}
                        resizeMode={'contain'}
                      />
                    </View>
                    <CircularProgress
                      size={14}
                      width={2}
                      value={0}
                      ref={animatedCircularRef}
                      tintColor={colors.palette.orange}
                      backgroundColor={colors.palette.whiteO1}
                    />
                  </CustomTouchableOpacity>
                  <View style={styles.DurationContainer}>
                    <CustomText style={styles.DurationText}>{voiceDuration}s</CustomText>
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
