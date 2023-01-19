import React, { useRef, useEffect, memo, useCallback } from 'react'
import { GestureEvent, PanGestureHandler, PanGestureHandlerEventPayload } from 'react-native-gesture-handler'
import { Device } from '@baazi-games/rn-utils-device'

import { AnimationType, CustomImage, CustomPressable, CustomVideo } from '@components'
import { styles } from './floating-video.styles'
import { Animated, View } from 'react-native'
import { images, Logger, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { State } from 'react-native-gesture-handler/src/State'
import { Audio } from 'expo-av'

const MIN_TRANSLATE_X = 20
const MIN_TRANSLATE_Y = 0

const TopButtons = (props: {onClose: FunctionType, onFullScreen: FunctionType}) => {
  const { onClose, onFullScreen } = props
  return (
    <View style={styles.ButtonsContainer}>
      <CustomPressable useRn={true} animationType={AnimationType.OPACITY} hitSlop={styles.ButtonHitSlop} onPress={onClose}>
        <CustomImage style={styles.CloseStyle} source={images['close_icon']} />
      </CustomPressable>
      <CustomPressable useRn={true} animationType={AnimationType.OPACITY} hitSlop={styles.ButtonHitSlop} onPress={onFullScreen}>
        <CustomImage style={styles.ExpandStyle} source={images['full_screen_icon']} />
      </CustomPressable>
    </View>
  )
}

const FloatingVideoComponent = observer(() => {
  const store = useStores()

  const { floatingVideoPlayerDetails } = store.AppStateStore

  const MAX_TRANSLATE_X = Device.screenWidth - floatingVideoPlayerDetails.videoWidth
  const MAX_TRANSLATE_Y = Device.screenHeight - floatingVideoPlayerDetails.videoHeight

  const translateX = useRef(new Animated.Value(MAX_TRANSLATE_X)).current
  const translateY = useRef(new Animated.Value((Device.screenHeight - floatingVideoPlayerDetails.videoHeight) / 2)).current

  const startX = useRef(MAX_TRANSLATE_X)
  const startY = useRef((Device.screenHeight - floatingVideoPlayerDetails.videoHeight) / 2)

  const videoRef = useRef(null)

  const handleGestureStateChange = useRef(({ nativeEvent }) => {
    if (nativeEvent.state === State.END) {
      startX.current += nativeEvent.translationX
      startY.current += nativeEvent.translationY
    }
  }).current

  const onGestureEvent = useRef((event: GestureEvent<PanGestureHandlerEventPayload>) => {
    translateX.setValue(
      Math.min(Math.max(startX.current + event.nativeEvent.translationX, MIN_TRANSLATE_X), MAX_TRANSLATE_X)
    )
    translateY.setValue(
      Math.min(Math.max(startY.current + event.nativeEvent.translationY, MIN_TRANSLATE_Y), MAX_TRANSLATE_Y)
    )
  }).current

  const animatedStyle = useRef({
    transform: [
      { translateX },
      { translateY },
    ],
  }).current

  const hidePlayer = useRef(async () => {
    await videoRef.current?.setIsMutedAsync(true)
    await videoRef.current?.stopAsync()
    store.AppStateStore.showFloatingVideoPlayer(false)
  }).current

  const onClose = useRef(async () => {
    trackCustomEventFirebase(
      TRACK_EVENTS.FLOATING_VIDEO_CLOSE_CLICKED,
      store.AuthStore,
      { video_url: floatingVideoPlayerDetails.videoUrl }
    )
    hidePlayer()
  }).current

  const onFullScreen = useRef(() => {
    trackEventCleverTap(
      TRACK_EVENTS.HOME_VIDEO_MAXIMIZE_CLICKED,
      store.AuthStore,
      { video_url: floatingVideoPlayerDetails.videoUrl }
    )
    videoRef.current?.presentFullscreenPlayer()
    videoRef.current?.playAsync()
  }).current

  const onError = useCallback((error) => {
    Logger.info('error', error)
    hidePlayer()
  }, [])

  if (!floatingVideoPlayerDetails.isVisible || !floatingVideoPlayerDetails.videoUrl) {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: false,
    })
    return null
  } else {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
    })
  }

  return (
    <PanGestureHandler onGestureEvent={onGestureEvent} onHandlerStateChange={handleGestureStateChange}>
      <Animated.View style={[styles.GestureHandlerStyle, animatedStyle, {
        width: floatingVideoPlayerDetails.videoWidth,
        height: floatingVideoPlayerDetails.videoHeight
      }]}>
        <View style={[styles.VideoContainer, {
          width: floatingVideoPlayerDetails.videoWidth,
          height: floatingVideoPlayerDetails.videoHeight
        }]}>
        <CustomVideo
          ref={videoRef}
          style={[styles.VideoStyle, {
            width: floatingVideoPlayerDetails.videoWidth,
            height: floatingVideoPlayerDetails.videoHeight
          }]}
          source={{ uri: floatingVideoPlayerDetails.videoUrl }}
          isLooping={false}
          useNativeControls={true}
          onError={onError}
          shouldPlay={true}
        />
        <TopButtons onClose={onClose} onFullScreen={onFullScreen} />
      </View>
      </Animated.View>
    </PanGestureHandler>
  )
})

export const FloatingVideo = memo(FloatingVideoComponent)
