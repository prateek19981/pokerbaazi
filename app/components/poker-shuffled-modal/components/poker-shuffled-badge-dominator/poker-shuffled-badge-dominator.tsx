import { View } from 'react-native'
import React, { useEffect } from 'react'
import { styles } from './poker-shuffled-badge-dominator.styles'
import { ANIMATION_DURATION, CARD_SUIT, TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomLottieView, CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, {
  BounceIn,
  Easing,
  SlideInLeft,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { useLottieReinit, useTypewriter } from '../../hooks'
import { LineExpanding } from '../line-expanding'
import Dominator from '../../assets/lotties/dominator.json'
import { observer } from 'mobx-react-lite'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  descriptionText: 1500,
}

const ANIMATION_TIME = {
  // w.r.t. mounting and animation duration.
  avatarScaleOutComplete: 1000,
}
// lottie used

export const PokerShuffledBadgeDominator = observer(() => {
  const displayText = useTypewriter(typeWritingText.badgeDominator, 30, DELAY.descriptionText)
  const rotatingImageSharedValue = useSharedValue(0)
  const scalingImageSharedValue = useSharedValue(0)
  const { lottieRef } = useLottieReinit(false)
  useEffect(() => {
    scalingImageSharedValue.value = withTiming(1, {
      duration: ANIMATION_TIME.avatarScaleOutComplete,
      easing: Easing.elastic(2),
    })
    rotatingImageSharedValue.value = withTiming(1, {
      duration: ANIMATION_DURATION,
      easing: Easing.linear,
    })
  }, [])

  const rotation = useDerivedValue(() => {
    return interpolate(rotatingImageSharedValue.value, [0, ANIMATION_TIME.avatarScaleOutComplete / ANIMATION_DURATION, 1], [0, 0, 180])
  })

  const rotationBadgeBackgroundAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${rotation.value}deg` }, { scale: scalingImageSharedValue.value }],
  }))

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.private_badge_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        {/* rotating background image and badge */}
        <View style={styles.BadgeWithRotatingBackground}>
          <Animated.Image
            // entering={ZoomIn.duration(300)}
            source={images.rotating_diamond_blue}
            style={[styles.RotatingImageBackground, rotationBadgeBackgroundAnimationStyle]}
          />
          <View style={styles.BadgeContainer}>
            <CustomLottieView
            ref = {lottieRef}
            source={Dominator}
            autoPlay
            loop= {false}
            style={styles.AbsoluteFill}
            />
          </View>
        </View>

        {/* description */}
        <View>
          <Animated.View entering={SlideInLeft.delay(1000).duration(500).easing(Easing.out(Easing.quad))}>
            <CustomText style={styles.AboveLineText}>{"And that’s why you’re"}</CustomText>
          </Animated.View>
          <LineExpanding containerStyle={styles.ExpandingContainer} suit={CARD_SUIT.DIAMOND} delay={1000} duration={500} />
          <Animated.View entering={BounceIn.delay(1000).duration(600)} style={styles.Width}>
            <CustomText style={styles.BadgeTitle}>{'THE DOMINATOR'}</CustomText>
          </Animated.View>

          <View style={styles.DescriptionContainer}>
            <View style={styles.AbsoluteCenter}>
              <CustomText style={styles.DescriptionWhite}>
                {displayText.split(TEXT_SEPRATOR)[0]}
                <CustomText style={styles.DescriptionOrange}>{displayText.split(TEXT_SEPRATOR)[1]}</CustomText>
              </CustomText>
            </View>
          </View>

        </View>
      </View>
    </View>
  )
})
