import React, { useCallback, useRef, useState } from 'react'
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, { useAnimatedGestureHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'

import { AnimationType, CustomImage, CustomPressable } from '@components'
import { styles, videoHeight, videoWidth } from './floating-video.styles'
import { View } from 'react-native'
import { images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import ProgressWebView from 'react-native-progress-webview'
import { observer } from 'mobx-react-lite'

const MIN_TRANSLATE_X = 20
const MIN_TRANSLATE_Y = 100
const MAX_TRANSLATE_X = Device.screenWidth - videoWidth
const MAX_TRANSLATE_Y = Device.screenHeight - videoHeight

export const FloatingVideo = observer(() => {
  const store = useStores()

  const { showFloatingVideoPlayer, floatingVideoPlayerUrl } = store.AppStateStore

  const [isMaximised, setIsMaximised] = useState(false)

  const translateX = useSharedValue(MAX_TRANSLATE_X)
  const translateY = useSharedValue((Device.screenHeight - videoHeight) / 2)

  const onGestureEvent = useAnimatedGestureHandler({
    onStart: (_, ctx:any) => {
      if (!isMaximised) {
        ctx.startX = translateX.value
        ctx.startY = translateY.value
      }
    },

    onActive: (event, ctx) => {
      if (!isMaximised) {
        translateX.value = Math.min(Math.max(ctx.startX + event.translationX, MIN_TRANSLATE_X), MAX_TRANSLATE_X)
        translateY.value = Math.min(Math.max(ctx.startY + event.translationY, MIN_TRANSLATE_Y), MAX_TRANSLATE_Y)
      }
    },

  })

  const animatedStyle = useAnimatedStyle(() => {
    return {
      height: videoHeight,
      width: videoWidth,
      position: 'absolute',
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    }
  })

  const onClose = useRef(() => {
    trackCustomEventFirebase(
      TRACK_EVENTS.FLOATING_VIDEO_CLOSE_CLICKED,
      store.AuthStore,
      { video_url: floatingVideoPlayerUrl }
    )
    store.AppStateStore.setShowFloatingVideoPlayer(false, "")
  }).current

  const onFullScreen = useCallback(() => {
    if (!isMaximised) {
      trackEventCleverTap(
        TRACK_EVENTS.FLOATING_VIDEO_MAXIMIZE_CLICKED,
        store.AuthStore,
        { video_url: floatingVideoPlayerUrl }
      )
      translateX.value = 0
      translateY.value = 0
    } else {
      trackCustomEventFirebase(
        TRACK_EVENTS.FLOATING_VIDEO_MINIMIZE_CLICKED,
        store.AuthStore,
        { video_url: floatingVideoPlayerUrl }
      )
      translateX.value = MAX_TRANSLATE_X
      translateY.value = (Device.screenHeight - videoHeight) / 2
    }
    setIsMaximised(!isMaximised)
  }, [isMaximised])

  console.log('re-render')

  if (!showFloatingVideoPlayer || !floatingVideoPlayerUrl) {
    return null
  }

  return (
    <PanGestureHandler onGestureEvent={onGestureEvent}>
      <Animated.View style={animatedStyle}>
        <View style={isMaximised ? styles.VideoContainerFull : styles.VideoContainer}>
          <View style={[styles.VideoStyle, isMaximised && styles.VideoStyleFull]}>
            <ProgressWebView
              source={{ uri: `https://www.youtube.com/embed/${floatingVideoPlayerUrl}?autoplay=1`, method: 'GET' }}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              startInLoadingState={true}
              originWhitelist={['*']}
              ignoreSilentHardwareSwitch={true}
              mediaPlaybackRequiresUserAction={Device.isAndroid ? false : undefined}
            />
          </View>
          <View style={[styles.ButtonsContainer, isMaximised && styles.ButtonsContainerFullScreen]}>
            <CustomPressable useRn={true} animationType={AnimationType.OPACITY} hitSlop={styles.ButtonHitSlop} onPress={onClose}>
              <CustomImage style={styles.CloseStyle} source={images['close_icon']} />
            </CustomPressable>
            <CustomPressable useRn={true} animationType={AnimationType.OPACITY} hitSlop={styles.ButtonHitSlop} onPress={onFullScreen}>
              <CustomImage style={styles.ExpandStyle} source={images['full_screen_icon']} />
            </CustomPressable>
          </View>
        </View>
      </Animated.View>
    </PanGestureHandler>
  )
})
