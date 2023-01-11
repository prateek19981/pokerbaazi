import React, { forwardRef, useImperativeHandle, useState } from 'react'
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, { useAnimatedGestureHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './floating-video.styles'
import { View } from 'react-native'
import { images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import ProgressWebView from 'react-native-progress-webview'

const MIN_TRANSLATE_X = 0
const MIN_TRANSLATE_Y = 100

export const FloatingVideo = forwardRef((props: any, ref) => {
  const store = useStores()

  const [isMaximised, setIsMaximised] = useState(false)
  const [isClosed, setIsClosed] = useState(false)

  const videoWidth = 200
  const videoHeight = 300
  const id = "FoMlSB6ftQg"

  const MAX_TRANSLATE_X = Device.screenWidth - videoWidth
  const MAX_TRANSLATE_Y = Device.screenHeight - videoHeight

  const translateX = useSharedValue(MAX_TRANSLATE_X)
  const translateY = useSharedValue((Device.screenHeight - videoHeight) / 2)

  const onGestureEvent = useAnimatedGestureHandler({
    onStart: (_, ctx:any) => {
      ctx.startX = translateX.value
      ctx.startY = translateY.value
    },

    onActive: (event, ctx) => {
      translateX.value = Math.min(Math.max(ctx.startX + event.translationX, MIN_TRANSLATE_X), MAX_TRANSLATE_X)
      translateY.value = Math.min(Math.max(ctx.startY + event.translationY, MIN_TRANSLATE_Y), MAX_TRANSLATE_Y)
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

  const onClose = () => {
    trackCustomEventFirebase(
      TRACK_EVENTS.HOME_VIDEO_CLOSE_CLICKED,
      store.AuthStore,
      { video_url: store.AppStateStore.lastPlayedVideoUrl }
    )
    setIsClosed(true)
  }

  const onFullScreen = () => {
    if (!isMaximised) {
      trackEventCleverTap(
        TRACK_EVENTS.HOME_VIDEO_MAXIMIZE_CLICKED,
        store.AuthStore,
        { video_url: store.AppStateStore.lastPlayedVideoUrl }
      )
    } else {
      trackCustomEventFirebase(
        TRACK_EVENTS.HOME_VIDEO_MINIMIZE_CLICKED,
        store.AuthStore,
        { video_url: store.AppStateStore.lastPlayedVideoUrl }
      )
    }
    setIsMaximised(!isMaximised)
  }

  const show = () => {
    setIsClosed(false)
  }

  const hide = () => {
    setIsClosed(true)
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  if (isClosed) {
    return null
  }

  return (
    <PanGestureHandler onGestureEvent={onGestureEvent}>
      <Animated.View style={animatedStyle}>
        <View style={[
          isMaximised ? styles.VideoContainerFull : styles.VideoContainer,
          { width: isMaximised ? Device.screenWidth : videoWidth, height: isMaximised ? Device.screenHeight : videoHeight }
        ]}>
          <View style={[styles.VideoStyle, { width: videoWidth, height: videoHeight }]}>
            <ProgressWebView
              source={{ uri: `https://www.youtube.com/embed/${id}?autoplay=1`, method: 'GET' }}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              startInLoadingState={true}
              originWhitelist={['*']}
              mediaPlaybackRequiresUserAction={Device.isAndroid ? false : undefined}
            />
          </View>
          <View style={[styles.ButtonsContainer, isMaximised && styles.ButtonsContainerFullScreen]}>
            <CustomTouchableOpacity hitSlop={styles.ButtonHitSlop} onPress={onClose}>
              <CustomImage style={styles.CloseStyle} source={images['close_icon']} />
            </CustomTouchableOpacity>
            <CustomTouchableOpacity hitSlop={styles.ButtonHitSlop} onPress={onFullScreen}>
              <CustomImage style={styles.ExpandStyle} source={images['full_screen_icon']} />
            </CustomTouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </PanGestureHandler>
  )
})
