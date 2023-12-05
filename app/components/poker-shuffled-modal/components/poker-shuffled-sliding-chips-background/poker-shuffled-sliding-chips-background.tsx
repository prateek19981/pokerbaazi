import React, { useEffect } from 'react'
import { styles } from './poker-shuffled-sliding-chips-background.styles'
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { ANIMATION_DURATION, SLIDING_CHIPS_BACKGROUND_TRANSLATION } from '../../shuffled-constants'
import { CustomImage } from '@components'
import { View } from 'react-native'
import { images } from '@utils'

export const PokerShuffledSlidingChipsBackground = (props: SlidingSingleImageProps): JSX.Element => {
  const { delay = 0 } = props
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
    transform: [{ translateY: interpolate(slidingAnimation.value, [0, 1], [0, SLIDING_CHIPS_BACKGROUND_TRANSLATION]) }],
  }))

  return (
    <View style={styles.Container}>
      <Animated.View style={[styles.SlidingContainer, animatedStyles]}>
        <Animated.View style={[styles.Chipleft, animatedStyles]} >
          <CustomImage source={images.public_goat_background_chips_1} style={styles.AbsoluteFill}/>
        </Animated.View>
        <Animated.View style={[styles.Chipright, animatedStyles]} >
        <CustomImage source={images.public_goat_background_chips_2} style={styles.AbsoluteFill}/>

          </Animated.View>
      </Animated.View>
      <Animated.View style={styles.Chipbottomleft} >
      <CustomImage source={images.public_goat_background_chips_3} style={styles.AbsoluteFill}/>

      </Animated.View>
    </View>
  )
}

interface SlidingSingleImageProps {
  delay?: number
}
