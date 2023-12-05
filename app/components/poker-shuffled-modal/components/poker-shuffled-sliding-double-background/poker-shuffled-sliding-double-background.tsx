import React, { useEffect } from 'react'
import { ImageSourcePropType, View } from 'react-native'
import { styles } from './poker-shuffled-sliding-double-background.styles'
import Animated, { Easing, SharedValue, interpolate, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { ANIMATION_DURATION, SLIDING_DOUBLE_BACKGROUND_TRANSLATION } from '../../shuffled-constants'

/**
 * TODO:  the animations here are derived from single shared value, ideally need to be passed as props.
 * A component to display an single image with a sliding animation in React Native.
 * @param {ImageSourcePropType | Animated.Node<ImageSourcePropType>} [props.source] - source of top image for background.
 * @param {SharedValue<number>} [props.delay] - delay duration (ms).
 * @returns {JSX.Element} - Returns an animated React Native Image component.
 */

export const PokerShuffledDoubleSlidingImage = (props: SlidingDoubleImageProps): JSX.Element => {
  const { source, delay = 0 } = props
  const slidingAnimation = useSharedValue(0)

  useEffect(() => {
    slidingAnimation.value = withDelay(
      delay,
      withTiming(1, {
        duration: ANIMATION_DURATION - delay,
        easing: Easing.linear,
      }))
  }, [])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(slidingAnimation.value, [0, 1], [-SLIDING_DOUBLE_BACKGROUND_TRANSLATION, 0]) }],
  }))

  return (
    <View style={styles.Container}>
      <View style={styles.HalfContainer}>
        <Animated.Image source={source} style={[styles.BackgroundPatternTop, animatedStyle]} />
      </View>
      <View style={[styles.HalfContainer, { transform: [{ rotate: '180deg' }] }]}>
        <Animated.Image source={source} style={[styles.BackgroundPatternBottom, animatedStyle]} />
      </View>
    </View>
  )
}

interface SlidingDoubleImageProps {
  source: ImageSourcePropType | Animated.Node<ImageSourcePropType>
  delay?: number
}
