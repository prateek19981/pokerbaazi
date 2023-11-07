import React, { forwardRef, FunctionComponent, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'

import { CustomReanimatedText, ReanimatedCustomImage } from '../custom-native-components'

import {
  BUTTON_WIDTH,
  GRADIENT_COLORS,
  H_SWIPE_RANGE,
  H_WAVE_RANGE,
  INTERPOLATE_RANGES,
  makeStyles,
  SWIPEABLE_DIMENSIONS,
} from './slide-to-unlock.styles'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import { animateTiming, images } from '@utils'
import Animated, {
  Extrapolate,
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import LinearGradient from 'react-native-linear-gradient'

export interface SlideToUnlockRef {
  reset: () => void
}

interface SlideToUnlockProps {
  ref: Ref<SlideToUnlockRef>
  onComplete: FunctionType
  sliderText: string
}

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient)

export const SlideToUnlock: FunctionComponent<SlideToUnlockProps> = memo(forwardRef((props, ref:Ref<SlideToUnlockRef>) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onComplete, sliderText = "Slide" } = props

  const positionX = useSharedValue(0, true)
  const toggledValue = useSharedValue(false, true)
  const [toggled, setToggled] = useState(false)

  const slideToUnlockBackgroundStyle = useAnimatedStyle(() => {
    const opacity = interpolate(positionX.value, INTERPOLATE_RANGES.positionXInput, INTERPOLATE_RANGES.gradientOpacityOutput)
    const width = H_WAVE_RANGE + positionX.value
    return {
      width,
      opacity
    }
  })

  const slideToUnlockTextStyle = useAnimatedStyle(() => {
    const opacity = interpolate(positionX.value, INTERPOLATE_RANGES.positionXInput, INTERPOLATE_RANGES.textOpacityOutput, Extrapolate.CLAMP)
    const translateX = interpolate(positionX.value, INTERPOLATE_RANGES.positionXInput, INTERPOLATE_RANGES.textPositionOutput, Extrapolate.CLAMP)
    return {
      opacity,
      transform: [{
        translateX
      }]
    }
  })

  const slideToUnlockThumbStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(positionX.value, INTERPOLATE_RANGES.thumbBGInput, INTERPOLATE_RANGES.thumbBGOutput)
    return {
      // backgroundColor,
      transform: [{ translateX: positionX.value }],
    }
  })

  const handleComplete = async (isToggled) => {
    if (isToggled !== toggled) {
      setToggled(isToggled)
      // console.log('Reached here', { isToggled })
      onComplete(isToggled)
    }
  }

  const panGesture = useMemo(() => Gesture.Pan()
    .onStart(() => {
      toggledValue.value = toggled
    })
    .onChange(({ translationX }) => {
      const newValue = toggledValue.value ? H_SWIPE_RANGE + translationX : translationX
      if (newValue >= 0 && newValue <= H_SWIPE_RANGE) {
        positionX.value = newValue
      }
    })
    .onFinalize(({ velocityX }) => {
      if (positionX.value < BUTTON_WIDTH / 2 - SWIPEABLE_DIMENSIONS / 2) {
        positionX.value = withSpring(0, { velocity: velocityX })
        runOnJS(handleComplete)(false)
      } else {
        positionX.value = withSpring(H_SWIPE_RANGE, { velocity: velocityX })
        runOnJS(handleComplete)(true)
      }
    })
  , [toggled])

  const reset = useRef(async () => {
    await animateTiming(positionX, 0, { duration: 500 })
    toggledValue.value = false
    setToggled(false)
  }).current

  useImperativeHandle(ref, () => ({ reset }))

  return (
    <View style={styles.SlideToUnlockContainer}>
      <AnimatedLinearGradient
        style={[styles.ColorWave, slideToUnlockBackgroundStyle]}
        colors={GRADIENT_COLORS}
        start={{ x: 0.0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
      />
      <GestureDetector gesture={panGesture}>
        {/* <Animated.View style={[styles.SlideToUnlockThumb, slideToUnlockThumbStyle]} /> */}
        <ReanimatedCustomImage source={images.image_fingerprint_thumb} style={[styles.ThumbImage, slideToUnlockThumbStyle]} />
      </GestureDetector>
      <CustomReanimatedText style={[styles.SlideToUnlockText, slideToUnlockTextStyle]}>{sliderText}</CustomReanimatedText>
    </View>
  )
}))
