import { View } from 'react-native'
import React, { useEffect } from 'react'
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { styles } from './poker-shuffled-rival.styles'
import { ANIMATION_DURATION, TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { RadialGradientBackground, CustomImage, CustomText, IconAvatar } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import { getAvatarIcon, images } from '@utils'
import { useTypewriter } from '../../hooks'
import { TitlePattern } from '../title-pattern'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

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

export const PokerShuffledRival = observer(() => {

  const store = useStores()
  const { personalData } = store.PokerShuffledStore

  const displayText = useTypewriter(typeWritingText.rival.replace("@USERNAME", personalData.rivalUserName), 50, DELAY.descriptionText)
  const userImage = getAvatarIcon(personalData.rivalAvatarImg)

  const rotatingImageSharedValue = useSharedValue(0)

  useEffect(() => {
    rotatingImageSharedValue.value = withTiming(1, {
      duration: ANIMATION_DURATION,
      easing: Easing.linear,
    })
  })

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
        <PokerShuffledSingleSlidingImage source={images.private_friend_background_pattern_2} delay={DELAY.slidingBackground} />
      </View>

      {/* corner images */}
      <View style={styles.AbsoluteFill}>
        <CustomImage source={images.diamond_chips_thread_top} style={styles.DecoratorTopRight} />
        <CustomImage source={images.diamond_chips_thread_bottom} style={styles.DecoratorBottomLeft} />
      </View>

      <View style={styles.ContentContainer}>
        {/* avatar container */}
        <View style={styles.AvatarContainerWithBackground}>
          <Animated.Image
            source={images.rotating_diamond}
            style={[styles.RotatingImageBackground, rotationAvatarBackgroundAnimationStyle]}
          />
          <Animated.View style={[styles.AvatarContainer, scalingAvatarAnimationStyle]}>
            <IconAvatar icon={userImage} style={styles.IconStyle}/>
          </Animated.View>
        </View>

        <View>
        <TitlePattern title="RIVAL NO. 1" delay={ DELAY.slidingTitleText} backgroundColor='orange' textColor='chalk' />
          <View style={styles.DecriptionContainer}>

            <View style={styles.DescriptionAbsoluteContainer}>
                <CustomText style={styles.UsernameHighlightedOrange}>
                {displayText.split(TEXT_SEPRATOR)?.[0]}
                <CustomText style={styles.Description}>{displayText.split(TEXT_SEPRATOR)?.[1]}</CustomText>
              </CustomText>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
})
