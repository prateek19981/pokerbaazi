import { View } from 'react-native'
import React, { useEffect } from 'react'
import { ANIMATION_DURATION, backgroundColorConfig } from '../../shuffled-constants'
import { getAvatarIcon, images } from '@utils'
import { CustomImage, CustomText, GradientText, IconAvatar, RadialGradientBackground } from '@components'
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
import { gradientTextColors, styles } from './poker-shuffled-nps-silver.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
}

const ANIMATION_TIME = {
  // w.r.t. mounting and animation duration.
  avatarScaleOutComplete: 1000,
}

export const PokerShuffledNpsSilver = observer(() => {
  const rotatingImageSharedValue = useSharedValue(0)
  const scalingImageSharedValue = useSharedValue(0)

  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const userImage = getAvatarIcon(personalData.stateHeroList?.[1]?.userAvatarId)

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

  const rotationBackgroundAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${rotation.value}deg` }, { scale: scalingImageSharedValue.value }],
  }))

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.private_extra_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        {/* rotating background image and user image */}
        <View style={styles.UserDefaultWithRotatingBackground}>
          <Animated.Image
            source={images.rotating_all_suits}
            style={[styles.RotatingImageBackground, rotationBackgroundAnimationStyle]}
          />
          <Animated.View entering={BounceIn.delay(100).duration(600)} style={styles.UserDefaultContainer}>
            {
              personalData.stateHeroList?.[1]?.userImage
                ? <CustomImage source={{ uri: personalData.stateHeroList?.[1]?.userImage }} style={styles.UserDefaultStyle} />
                : <IconAvatar icon={userImage} style={styles.IconStyle}/>
            }
          </Animated.View>
        </View>

        {/* description */}
        <View style={styles.DescriptionContainer}>
          <Animated.View entering={SlideInLeft.delay(1000).duration(600)} style={styles.BlueBox}>
            <View style={styles.FlexGap} />
            <GradientText style={styles.NpsUsernameGradient}
            gradientColors={gradientTextColors}
            angle={180}
            numberOfLines={1}>
              { personalData.stateHeroList?.[1]?.userRealName }
            </GradientText>
            <CustomText style={styles.TitleWin} numberOfLines={1}>
                {"NPS Silver Medallist"}
            </CustomText>
            <View style={styles.FlexRowCenterSelf}>
              <CustomImage source={images.marker_icon} style={styles.Marker} />
              <CustomText style={styles.State} numberOfLines={1}>
              { personalData.stateHeroList?.[1]?.userState }
              </CustomText>
            </View>

            <View style={styles.TrianglesBottomRight}>
              <View style={styles.Triangle} />
              <View style={styles.Triangle} />
            </View>
            <View style={styles.TrianglesTopLeft}>
              <View style={styles.Triangle} />
              <View style={styles.Triangle} />
            </View>
          </Animated.View>
          <Animated.View entering={BounceIn.delay(1000).duration(600)} style={styles.MedalContainer}>
            <CustomImage source={images.nps_silver} style={styles.MedalStyle} />
          </Animated.View>
        </View>
      </View>
    </View>
  )
})
