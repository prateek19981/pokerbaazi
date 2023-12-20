import React, { useRef, memo, useCallback, useEffect } from 'react'
import { Animated, View } from 'react-native'
import { GestureEvent, PanGestureHandler, PanGestureHandlerEventPayload, State } from 'react-native-gesture-handler'
import { observer } from 'mobx-react-lite'

import { AnimationType, CustomImage, CustomPressable, CustomVideo } from '@components'
import { AndroidUtils, Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { ErrorHandler } from '@services'
import { useStores } from '@models'

import { styles } from './floating-video.styles'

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
  const { isShuffleModalVisible = false } = store.PokerShuffledStore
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

  const onGestureEvent = (event: GestureEvent<PanGestureHandlerEventPayload>) => {
    translateX.setValue(
      Math.min(Math.max(startX.current + event.nativeEvent.translationX, MIN_TRANSLATE_X), MAX_TRANSLATE_X)
    )
    translateY.setValue(
      Math.min(Math.max(startY.current + event.nativeEvent.translationY, MIN_TRANSLATE_Y), MAX_TRANSLATE_Y)
    )
  }

  const animatedStyle = useRef({
    transform: [
      { translateX },
      { translateY },
    ],
  }).current

  const hidePlayer = useRef(async () => {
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
    ErrorHandler.log(`floating_video_error url - ${floatingVideoPlayerDetails?.videoUrl} - ${error}`)
    hidePlayer()
  }, [])

  useEffect(() => {
    if (!AndroidUtils.isDeprecatedAndroid() && floatingVideoPlayerDetails.isVisible && floatingVideoPlayerDetails.videoUrl) {
      store.AudioPlayerStore.setPlaying(false)
    }

  }, [floatingVideoPlayerDetails])

  // update video position on player visible
  useEffect(() => {
    if (floatingVideoPlayerDetails.isVisible) {
      startX.current = MAX_TRANSLATE_X
      startY.current = (Device.screenHeight - floatingVideoPlayerDetails.videoHeight) / 2

      translateX.setValue(startX.current)
      translateY.setValue(startY.current)
    }
  }, [floatingVideoPlayerDetails])
  if (isShuffleModalVisible || !floatingVideoPlayerDetails.isVisible || !floatingVideoPlayerDetails.videoUrl || AndroidUtils.isDeprecatedAndroid()) {
    return null
  }

  const dimensions = {
    width: floatingVideoPlayerDetails.videoWidth,
    height: floatingVideoPlayerDetails.videoHeight
  }

  return (
    <PanGestureHandler onGestureEvent={onGestureEvent} onHandlerStateChange={handleGestureStateChange}>
      <Animated.View style={[styles.GestureHandlerStyle, animatedStyle, dimensions]}>
        <View style={[styles.VideoContainer, dimensions]}>
        <CustomVideo
          ref={videoRef}
          style={[styles.VideoStyle, dimensions]}
          source={{ uri: floatingVideoPlayerDetails.videoUrl }}
          isLooping={false}
          useNativeControls={true}
          onError={onError}
          shouldPlay={true}
          name="Floating Video"
        />
        <TopButtons onClose={onClose} onFullScreen={onFullScreen} />
      </View>
      </Animated.View>
    </PanGestureHandler>
  )
})

export const FloatingVideo = memo(FloatingVideoComponent)
