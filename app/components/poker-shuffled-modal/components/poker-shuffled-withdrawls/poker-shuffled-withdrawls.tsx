import { View } from 'react-native'
import React, { useEffect } from 'react'
import Animated, {
  BounceIn,
  Easing,
  SlideInLeft,
  SlideInRight,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { gradientTextColors, styles } from './poker-shuffled-withdrawls.styles'
import { ANIMATION_DURATION, backgroundColorConfig } from '../../shuffled-constants'
import { RadialGradientBackground, CustomText, GradientText, CustomLottieView } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import { images } from '@utils'
import Phone from '../../assets/lotties/phone.json'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useLottieReinit } from '../../hooks'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 1000,
  slidingTitleText: 1000,
  descriptionText: 1500,
}

const ANIMATION_TIME = {
  // w.r.t. mounting and animation duration.
  avatarScaleOutComplete: 1000,
  slidingTitleStop: 1500,
}
// lottie used
export const PokerShuffledWithdrawls = observer(() => {
  const rotatingImageSharedValue = useSharedValue(0)
  const store = useStores()
  const { lottieRef } = useLottieReinit(false)
  const { publicData } = store.PokerShuffledStore
  const { withdrawalDuration } = publicData
  useEffect(() => {
    rotatingImageSharedValue.value = withTiming(1, {
      duration: ANIMATION_DURATION,
      easing: Easing.linear,
    })
  })

  // rotation animation (avatar and avatar background).
  const scaleOut = useDerivedValue(() => {
    return interpolate(rotatingImageSharedValue.value, [0, ANIMATION_TIME.avatarScaleOutComplete / ANIMATION_DURATION, 1], [0, 1, 1])
  })
  const rotation = useDerivedValue(() => {
    return interpolate(rotatingImageSharedValue.value, [0, ANIMATION_TIME.avatarScaleOutComplete / ANIMATION_DURATION, 1], [0, 0, 180])
  })

  const rotationAvatarBackgroundAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${rotation.value}deg` }, { scale: scaleOut.value }],
  }))
  const scalingAvatarAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ scale: Math.min(scaleOut.value * 2, 1) }],
  }))

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.chalk} />
        <PokerShuffledSingleSlidingImage source={images.public_withdrawals_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        {/* avatar container */}
        <View style={styles.AvatarContainerWithBackground}>
          <Animated.Image
            source={images.rotating_diamond}
            style={[styles.RotatingImageBackground, rotationAvatarBackgroundAnimationStyle]}
          />
          <Animated.View style={[styles.AvatarContainer, scalingAvatarAnimationStyle]}>
            <CustomLottieView
              ref={lottieRef}
              source={Phone}
              loop={false}
              autoPlay
              style={styles.AbsoluteFill}
            />
          </Animated.View>
        </View>
        <View>
          <Animated.View entering={SlideInLeft.delay(500)}>
            <CustomText style={styles.TextBlackMedium20}>{'The year of crazy cashouts'}</CustomText>
          </Animated.View>
          <Animated.View entering={SlideInRight.delay(500)}>
            <CustomText style={[styles.TextBlackRegular17, styles.MiddleTextMargin]}>{'One withdrawal was processed every'}</CustomText>
          </Animated.View>
          <Animated.View entering={BounceIn.delay(500)}>
            <GradientText gradientColors={gradientTextColors} style={styles.GradientBold54}>
              {`${withdrawalDuration} seconds`}
            </GradientText>
          </Animated.View>
          <Animated.View entering={BounceIn.delay(1000)}>
            <CustomText style={styles.TextBlackRegular17}>{'in 2023'}</CustomText>
          </Animated.View>
        </View>
      </View>
    </View>
  )
})
