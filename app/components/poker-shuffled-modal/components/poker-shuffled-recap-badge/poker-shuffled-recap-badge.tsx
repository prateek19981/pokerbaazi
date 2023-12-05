import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-recap-badge.styles'
import { CustomImage, RadialGradientBackground, CustomText, GradientText, CustomLottieView } from '@components'
import { backgroundColorConfig } from '../../shuffled-constants'
import { images } from '@utils'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, {
  BounceIn,
  SlideInLeft,
} from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useLottieReinit } from '../../hooks'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  slidingTitleText: 600,
  descriptionText: 800,
}
// lottie used
// render condition (daysPlayedBadge||badge||tourneyPlayedBadge ||tourneyWinBadge ||tourneyRankHolderBadge )
export const PokerShuffledRecapBadge = observer(() => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const recapBadgeItems = []
  const { lottieRef: grinderLottieRef } = useLottieReinit(false)
  const { lottieRef: playerSlayerLottieRef } = useLottieReinit(false)
  const { lottieRef: gloryHunterLottieRef } = useLottieReinit(false)
  const { lottieRef: tournamentTitanLottieRef } = useLottieReinit(false)
  const { lottieRef: dominatorLottieRef } = useLottieReinit(false)

  personalData?.daysPlayedBadge &&
    recapBadgeItems.push({
      key: 'Grinder',
      lottieUri: require('../../assets/lotties/grinder.json'),
      defaultImageUri: images.grinder_badge,
      description: 'The Grinder',
      subDescription: 'For playing dedicatedly',
      lottieRef: grinderLottieRef
    })
  personalData?.favOpponentBadge &&
    recapBadgeItems.push({
      key: 'PlayerSlayer',
      lottieUri: require('../../assets/lotties/player-slayer.json'),
      defaultImageUri: images.player_slayer_badge,
      description: 'The Player Slayer',
      subDescription: 'For repeatedly beating a player',
      lottieRef: playerSlayerLottieRef
    })
  personalData?.tournamentPlayedBadge &&
    recapBadgeItems.push({
      key: 'GloryHunter',
      lottieUri: require('../../assets/lotties/glory-hunter.json'),
      defaultImageUri: images.threat_badge,
      description: 'The Glory Hunter',
      subDescription: 'For playing tournaments ',
      lottieRef: gloryHunterLottieRef
    })
  personalData?.tourWinBadge &&
    recapBadgeItems.push({
      key: 'TournamentTitan',
      lottieUri: require('../../assets/lotties/tournament-titan.json'),
      defaultImageUri: images.tournament_won_badge,
      description: 'The Tournament\nTitan',
      subDescription: 'For cashing tournaments',
      lottieRef: tournamentTitanLottieRef
    })
  personalData?.tourRankHolderBadge &&
    recapBadgeItems.push({
      key: 'Dominator',
      lottieUri: require('../../assets/lotties/dominator.json'),
      defaultImageUri: images.dominator_badge,
      description: 'The Dominator',
      subDescription: 'For being a podium finisher',
      lottieRef: dominatorLottieRef
    })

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

          <Animated.View entering={SlideInLeft}>
            <GradientText style={styles.RecapTitle}>{'YOUR BRAG BOARD'}</GradientText>
          </Animated.View>

          <Animated.View entering={BounceIn} style={styles.LineGroupContainer}>
            <View style={styles.Line} />
            <CustomImage source={images.suits_group} style={styles.SuitsGroup} />
            <View style={styles.Line} />
          </Animated.View>
        </View>
        {/* grid  */}
        <View style={styles.GridContainer}>
          {recapBadgeItems.map((item, index) => {
            return (
              <Animated.View entering={BounceIn.delay(index * 200)} key={item.key} style={styles.GridItemContainer}>
                <View style={styles.AvatarContainerWithBackground}>
                  <Animated.View style={styles.AvatarContainer}>
                    <CustomLottieView ref={item.lottieRef} autoPlay loop={false} source={item.lottieUri} style={styles.Lottie} />
                  </Animated.View>
                </View>
                <Animated.View entering={SlideInLeft.delay(index * 200)}>
                  <CustomText numberOfLines={2} style={styles.DescriptionWidth}>
                    {item.description}
                  </CustomText>
                  <CustomText numberOfLines={2} style={styles.SubDescriptionWidth}>
                    {item.subDescription}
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
