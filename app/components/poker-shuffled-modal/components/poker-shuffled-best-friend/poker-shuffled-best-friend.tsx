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
import { styles } from './poker-shuffled-best-friend.styles'
import { ANIMATION_DURATION, TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { RadialGradientBackground, CustomImage, CustomText, IconAvatar } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import { convertNumberToCommasKLC, getAvatarIcon, images } from '@utils'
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

export const PokerShuffledBestFriend = observer(() => {
  const rotatingImageSharedValue = useSharedValue(0)
  const store = useStores()

  const { personalData } = store.PokerShuffledStore
  const displayText = useTypewriter(typeWritingText.bestFriendDescription.replace('@USERNAME', personalData.bestFriendUserName).replace('@NUMBER hands', `${convertNumberToCommasKLC(Math.round(personalData.bestFriendHandsPlayedCount))} ${personalData.bestFriendHandsPlayedCount === 1 ? 'hand' : 'hands'}`), 30, DELAY.descriptionText)
  const userImage = getAvatarIcon(personalData.bestFriendAvatarImg)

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
        <RadialGradientBackground colors={backgroundColorConfig.purple} />
        <PokerShuffledSingleSlidingImage source={images.private_friend_background_pattern_4} delay={DELAY.slidingBackground} />
      </View>

      {/* corner images */}
      <View style={styles.AbsoluteFill}>
        <CustomImage source={images.heart_chips_thread_top} style={styles.DecoratorTopLeft} />
        <CustomImage source={images.heart_chips_thread_bottom} style={styles.DecoratorBottomRight} />
      </View>

      <View style={styles.ContentContainer}>
        {/* avatar container */}
        <View style={styles.AvatarContainerWithBackground}>
          <Animated.Image
            source={images.rotating_hearts}
            style={[styles.RotatingImageBackground, rotationAvatarBackgroundAnimationStyle]}
          />
          <Animated.View style={[styles.AvatarContainer, scalingAvatarAnimationStyle]}>
            <IconAvatar icon={userImage} style={styles.IconStyle}/>
          </Animated.View>
        </View>

        <View>
          <TitlePattern title="BEST FRIEND" delay={ DELAY.slidingTitleText} backgroundColor='chalk' textColor='purple' />
          <View style={styles.DecriptionContainer}>
            <View style={styles.DescriptionAbsoluteContainer}>
              <CustomText style={styles.Description}>
                {displayText.split(TEXT_SEPRATOR)?.[0]}
                <CustomText style={styles.UsernameHighlighted}>{displayText.split(TEXT_SEPRATOR)?.[1]}</CustomText>
                {displayText.split(TEXT_SEPRATOR)?.[2]}
                <CustomText style={styles.DescriptionHighlighted}>{displayText.split(TEXT_SEPRATOR)?.[3]}</CustomText>
                {displayText.split(TEXT_SEPRATOR)?.[4]}
              </CustomText>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
})
