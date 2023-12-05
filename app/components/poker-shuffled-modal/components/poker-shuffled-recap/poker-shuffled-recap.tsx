import { View } from 'react-native'
import React, { useEffect } from 'react'
import { styles } from './poker-shuffled-recap.styles'
import { CustomImage, RadialGradientBackground, CustomText, GradientText, CustomLottieView, IconAvatar } from '@components'
import { ANIMATION_DURATION, backgroundColorConfig } from '../../shuffled-constants'
import { convertNumberToCommasKLC, getAvatarIcon, images } from '@utils'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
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
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'
import { useLottieReinit } from '../../hooks'
// lottie used
const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  slidingTitleText: 600,
  descriptionText: 800,
}
// personalData.rivalUserName && personalData.rivalAvatarImg &&
// personalData.favOpponentUserName && personalData.favOpponentAvatarImg &&
// personalData.biggestWinAmount && personalData.playerCard && personalData.tableCard1 &&
// personalData.biggestTourWinAmount &&

export const PokerShuffledRecap = observer(() => {
  const rotatingImageSharedValue = useSharedValue(0)
  const store = useStores()
  const { lottieRef: biggestTourLottieRef } = useLottieReinit(false)
  const { lottieRef: biggestPotLottieRef } = useLottieReinit(false)
  const { personalData } = store.PokerShuffledStore

  const recapItems = []
  personalData?.rivalUserName && recapItems.push({ key: 'rival', lottieRef: null, rotatingBackground: "rotating_spade_blue", imageUri: personalData.rivalAvatarImg, defaultImageUri: images.nps_user_default, description: 'Rival No. 1', value: personalData?.rivalUserName })
  personalData?.favOpponentUserName && recapItems.push({ key: 'opponent', lottieRef: null, rotatingBackground: "rotating_heart_blue", imageUri: personalData.favOpponentAvatarImg, defaultImageUri: images.user_default, description: 'Fav Opponent ', value: personalData?.favOpponentUserName })
  personalData?.biggestWinAmount && recapItems.push({ key: 'pot', lottieRef: biggestPotLottieRef, rotatingBackground: "rotating_club_blue", imageUri: require('../../assets/lotties/biggest-pot-won.json'), defaultImageUri: images.biggest_pot, description: 'Biggest Pot Won', value: `${translate('common.rupee')} ${convertNumberToCommasKLC(Math.round(personalData?.biggestWinAmount))}` })
  personalData?.biggestTourWinAmount && recapItems.push({ key: 'tournament', lottieRef: biggestTourLottieRef, rotatingBackground: "rotating_diamond_blue", imageUri: require('../../assets/lotties/cash.json'), defaultImageUri: images.biggest_tournament, description: 'Biggest Tournament Winning', value: `${translate('common.rupee')} ${convertNumberToCommasKLC(Math.round(personalData?.biggestTourWinAmount))}` })

  useEffect(() => {
    rotatingImageSharedValue.value = withTiming(1, {
      duration: ANIMATION_DURATION,
      easing: Easing.linear,
    })
  }, [])
  const rotation = useDerivedValue(() => {
    return interpolate(rotatingImageSharedValue.value, [0, 1], [0, 180])
  })
  const rotationAvatarBackgroundAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${rotation.value}deg` }],
  }))
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.private_recap_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        {/* shuffled title */}
        <View style={styles.RecapTitleContainer}>

          <Animated.View entering={BounceIn} style={styles.LineGroupContainer}>
            <View style={styles.Line} />
            <CustomImage source={images.suits_group} style={styles.SuitsGroup} />
            <View style={styles.Line} />
          </Animated.View>

          <Animated.View entering={SlideInLeft} >
            <GradientText style={styles.RecapTitle}>{'SHUFFLED'}</GradientText>
          </Animated.View>
          <Animated.View entering={SlideInRight} style={styles.RecapGradientContainer }>
            <GradientText style={styles.RecapTitleMini}>{'SUMMED UP'}</GradientText>
          </Animated.View>

          <Animated.View entering={BounceIn} style={styles.LineGroupContainer}>
            <View style={styles.Line} />
            <CustomImage source={images.suits_group} style={styles.SuitsGroup} />
            <View style={styles.Line} />
          </Animated.View>
        </View>
        {/* grid  */}
        <View style={styles.GridContainer}>
          {recapItems.map((item, index) => {
            return (
              <Animated.View entering={BounceIn.delay(index * 200)} key={item.key} style={styles.GridItemContainer}>
                <View style={styles.AvatarContainerWithBackground}>
                  <Animated.Image
                    source={images[item.rotatingBackground]}
                    style={[styles.RotatingImageBackground, rotationAvatarBackgroundAnimationStyle]}
                  />
                  <Animated.View style={styles.AvatarContainer}>
                    {(item.key === 'opponent' || item.key === 'rival') ? (
                      <IconAvatar icon={getAvatarIcon(item.imageUri)} style={styles.AvatarStyle}/>
                    ) : (
                      <View style={styles.LottieContainer}>
                        <CustomLottieView
                            ref= {item.lottieRef}
                            source={item.imageUri}
                            autoPlay
                            loop={true}
                            style={styles.Lottie}
                          />
                        </View>
                    )}
                  </Animated.View>
                </View>
                <Animated.View entering={SlideInLeft.delay(index * 200)}>
                  <CustomText numberOfLines={2} style={[styles.DescriptionWhiteSmall, styles.DescriptionWidth]}>
                    {item.description}
                  </CustomText>
                  <CustomText numberOfLines={1} style={[styles.DescriptionWhiteSmall, styles.DescriptionWidth]}>
                    {item.value}
                  </CustomText>
                </Animated.View>
              </Animated.View>
            )
          })}
        </View>
      </View>
    </View>
  )
})
