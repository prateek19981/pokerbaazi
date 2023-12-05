import React, { useEffect } from 'react'
import { ImageSourcePropType, View } from 'react-native'
import { HEIGHT, styles } from './poker-shuffled-sliding-single-background.styles'
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'
import { ANIMATION_DURATION, SLIDING_SINGLE_BACKGROUND_TRANSLATION } from '../../shuffled-constants'
import { CustomImage } from '@components'

/**
 * TODO:  the animations here are derived from single shared value, ideally need to be passed as props.
 * A component to display an single image with a sliding animation in React Native.
 * @param {CustomImageSourceType} [props.source] - source of image for background.
 * @param {SharedValue<number>} [props.delay] - delay duration (ms).
 * @returns {JSX.Element} - Returns an animated React Native Image component.
 */
export const PokerShuffledSingleSlidingImage = (props: SlidingSingleImageProps): JSX.Element => {
  const { source, delay = 0 } = props
  const slidingAnimation = useSharedValue(0)

  useEffect(() => {
    slidingAnimation.value = withDelay(
      delay,
      withTiming(1, {
        duration: ANIMATION_DURATION - delay, // exact animation ending duration
        easing: Easing.linear,
      }),
    )
  }, [])

  const animatedStyles = useAnimatedStyle(() => ({

    transform: [{ translateY: interpolate(slidingAnimation.value, [0, 1], [0, -SLIDING_SINGLE_BACKGROUND_TRANSLATION]) }],
  }))

  return <Animated.View style={[styles.Container, animatedStyles]}>
    <CustomImage source={source} style={styles.BackgroundPattern} />
    <CustomImage source={source} style={styles.BackgroundPattern} />
    <CustomImage source={source} style={styles.BackgroundPattern} />
  </Animated.View>
}

interface SlidingSingleImageProps {
  source: CustomImageSourceType
  delay?: number
}
