import { View } from 'react-native'
import React, { useEffect } from 'react'
import { styles } from './poker-shuffled-welcome-corner.styles'
import { ANIMATION_DURATION } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomImage } from '@components'
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

const PokerShuffledWelcomeCorner = () => {
  const rotateY = useSharedValue(0)
  useEffect(() => {
    rotateY.value = withTiming(1, {
      duration: ANIMATION_DURATION,
      easing: Easing.linear,
    })
  }, [])
  const rotation = useDerivedValue(() => interpolate(rotateY.value, [0, 1], [0, 720]))
  const rotationAnimationStyles = useAnimatedStyle(() => ({
    transform: [{ rotateY: `${rotation.value}deg` }]
  }))
  return (
      <View style={styles.AbsoluteFill}>
        <CustomImage source={images.welcome_top_left} style={styles.DecoratorTopLeft} />
        <CustomImage source={images.welcome_bottom_right} style={styles.DecoratorBottomRight} />
        <Animated.View style={[rotationAnimationStyles, styles.TopPosition]}>
          <CustomImage source={images.welcome_heart_corner_suit} style={styles.WelcomeHeart} />
          <CustomImage source={images.welcome_diamond_corner_suit} style={styles.WelcomeDiamond} />
        </Animated.View>
        <Animated.View style={[rotationAnimationStyles, styles.BottomPosition]}>
          <CustomImage source={images.welcome_club_corner_suit} style={styles.WelcomeClub} />
          <CustomImage source={images.welcome_spade_corner_suit} style={styles.WelcomeSpade} />
        </Animated.View>
      </View>
  )
}
export { PokerShuffledWelcomeCorner }
