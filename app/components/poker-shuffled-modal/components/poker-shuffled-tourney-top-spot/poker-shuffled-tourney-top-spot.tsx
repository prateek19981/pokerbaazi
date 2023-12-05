import { View } from 'react-native'
import React from 'react'
import { gradientColors, styles } from './poker-shuffled-tourney-top-spot.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomLottieView, CustomText, GradientText, RadialGradientBackground } from '@components'
import { PokerShuffledDoubleSlidingImage } from '../poker-shuffled-sliding-double-background'
import Animated, { SlideInLeft, SlideInRight } from 'react-native-reanimated'
import Medal from '../../assets/lotties/medal.json'
import BronzeMedal from '../../assets/lotties/bronze-medal.json'
import SilverMedal from '../../assets/lotties/silver-medal.json'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useLottieReinit } from '../../hooks'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}
// lottie used
export const PokerShuffledTourneyTopSpot = observer(() => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const { lottieRef: goldLottieRef } = useLottieReinit(false)
  const { lottieRef: silverLottieRef } = useLottieReinit(false)
  const { lottieRef: bronzeLottieRef } = useLottieReinit(false)

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledDoubleSlidingImage
          source={images.heart_ceil_background_pattern}
          delay={DELAY.slidingBackground}
        />
      </View>

      <View style={styles.ContentContainer}>
        <View style = {styles.LottieContainer}>

        <View style={styles.LottieContainerBronze}>
          <CustomLottieView ref= {bronzeLottieRef} autoPlay loop={false} source={BronzeMedal} />
        </View>
        <View style={styles.LottieContainerSilver}>
          <CustomLottieView ref= {silverLottieRef} autoPlay loop={false} source={SilverMedal} />
        </View>
        <View style={styles.LottieContainerGold}>
          <CustomLottieView ref= {goldLottieRef} autoPlay loop={false} source={Medal} />
        </View>
        </View>

        <Animated.View entering={SlideInLeft.duration(600)}>
          <CustomText style={styles.DescriptionTourneyWhite}>{'You were one of the Top 3 Rank Holders in'}</CustomText>
        </Animated.View>
        <Animated.View entering={SlideInRight.duration(600)}>
          <GradientText style={styles.DescriptionTourneyGradient} angle={117} gradientColors={gradientColors}>
            {convertNumberToCommasKLC(Math.round(personalData.tourRankHolder))}
          </GradientText>
        </Animated.View>
        <Animated.View entering={SlideInLeft.duration(600)}>
          <CustomText style={styles.DescriptionTourneyWhite}>{personalData.tourRankHolder === 1 ? 'tournament' : 'tournaments'}</CustomText>
        </Animated.View>
      </View>
    </View>
  )
})
