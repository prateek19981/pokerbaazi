import { View } from 'react-native'
import React from 'react'
import { styles, gradientColors } from './poker-shuffled-tourney-cashed.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomLottieView, CustomText, GradientText, RadialGradientBackground } from '@components'
import { PokerShuffledDoubleSlidingImage } from '../poker-shuffled-sliding-double-background'
import Animated, { SlideInLeft, SlideInRight } from 'react-native-reanimated'
import MoneyBag from '../../assets/lotties/money-bag.json'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useLottieReinit } from '../../hooks'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}
// lottie used
export const PokerShuffledTourneyCashed = observer(() => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const { lottieRef } = useLottieReinit(false)

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.orange} />
        <PokerShuffledDoubleSlidingImage
          source={images.diamond_ceil_background_pattern}
          delay={DELAY.slidingBackground}
        />
      </View>

      <View style={styles.ContentContainer}>
        <View style={styles.CardAndChips}>
        <CustomLottieView ref={lottieRef} autoPlay loop={false} source={MoneyBag} style={styles.AbsoluteFill}/>
        </View>

        <Animated.View entering={SlideInLeft.duration(600)}>
          <CustomText style={styles.DescriptionTourneyWhite}>{'You conquered the tables\nand cashed'}</CustomText>
        </Animated.View>
        <Animated.View entering={SlideInRight.duration(600)}>
          <GradientText angle={122} style={styles.DescriptionTourneyGradient} gradientColors={gradientColors}>
            {convertNumberToCommasKLC(Math.round(personalData.tourCashed))}
          </GradientText>
        </Animated.View>
        <Animated.View entering={SlideInLeft.duration(600)}>
          <CustomText style={styles.DescriptionTourneyWhite}>{personalData.tourCashed === 1 ? 'tournament' : 'tournaments'}</CustomText>
          <View style={styles.DescriptionGap}/>
          <CustomText style={styles.DescriptionTourneyWhite}>{'Impressive!\nThat’s a'}
           <CustomText style={styles.DescriptionBlue}> {Math.round(personalData?.tourCashedPercentage)}% </CustomText>
            {'win ratio'}</CustomText>
        </Animated.View>
      </View>
    </View>
  )
})
