import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated'
import { View } from 'react-native'
import { styles } from './recording-animation.style'

export interface IRecordingAnimationRef {
  start: () => void
  stop: () => void
}

export const RecordingAnimation = memo(forwardRef((_, ref: Ref<IRecordingAnimationRef>) => {

  const scaleY = useSharedValue(0, true)
  const scaleY2 = useSharedValue(0, true)
  const scaleY3 = useSharedValue(0, true)
  const scaleY4 = useSharedValue(0, true)

  const scaleYStyle = useAnimatedStyle(() => {
    return { transform: [{ scaleY: scaleY.value }] }
  })

  const scaleY2Style = useAnimatedStyle(() => {
    return { transform: [{ scaleY: scaleY2.value }] }
  })

  const scaleY3Style = useAnimatedStyle(() => {
    return { transform: [{ scaleY: scaleY3.value }] }
  })

  const scaleY4Style = useAnimatedStyle(() => {
    return { transform: [{ scaleY: scaleY4.value }] }
  })

  const start = () => {
    scaleY.value = withRepeat(withSequence(
      withTiming(8, { duration: 200 }),
      withTiming(12, { duration: 200 })
    ), -1)
    scaleY2.value = withRepeat(withSequence(
      withTiming(24, { duration: 350 }),
      withTiming(12, { duration: 350 })
    ), -1)
    scaleY3.value = withRepeat(withSequence(
      withTiming(11, { duration: 160 }),
      withTiming(21, { duration: 160 })
    ), -1)
    scaleY4.value = withRepeat(withSequence(
      withTiming(32, { duration: 300 }),
      withTiming(26, { duration: 300 })
    ), -1)
  }

  const stop = useRef(() => {
    cancelAnimation(scaleY)
    cancelAnimation(scaleY2)
    cancelAnimation(scaleY3)
    cancelAnimation(scaleY4)
    scaleY.value = 1
    scaleY2.value = 1
    scaleY3.value = 1
    scaleY4.value = 1
  }).current

  useImperativeHandle(ref, () => ({ start, stop }))

  return (
    <View style={styles.RowCentred}>
      <Animated.View style={[styles.WaveBar, scaleYStyle]} />
      <Animated.View style={[styles.WaveBar, scaleY2Style]} />
      <Animated.View style={[styles.WaveBar, scaleY3Style]} />
      <Animated.View style={[styles.WaveBar, scaleY4Style]} />
      <Animated.View style={[styles.WaveBar, scaleY3Style]} />
      <Animated.View style={[styles.WaveBar, scaleY2Style]} />
      <Animated.View style={[styles.WaveBar, scaleYStyle]} />
      <Animated.View style={[styles.WaveBar, scaleY2Style]} />
      <Animated.View style={[styles.WaveBar, scaleY3Style]} />
      <Animated.View style={[styles.WaveBar, scaleY4Style]} />
      <Animated.View style={[styles.WaveBar, scaleY3Style]} />
      <Animated.View style={[styles.WaveBar, scaleY2Style]} />
      <Animated.View style={[styles.WaveBar, scaleYStyle]} />
      <Animated.View style={[styles.WaveBar, scaleY2Style]} />
      <Animated.View style={[styles.WaveBar, scaleY3Style]} />
      <Animated.View style={[styles.WaveBar, scaleY4Style]} />
      <Animated.View style={[styles.WaveBar, scaleY3Style]} />
      <Animated.View style={[styles.WaveBar, scaleY2Style]} />
      <Animated.View style={[styles.WaveBar, scaleYStyle]} />
    </View>
  )
}))
