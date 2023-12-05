import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-tourney-played.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomLottieView, CustomText, GradientText, RadialGradientBackground } from '@components'
import { PokerShuffledDoubleSlidingImage } from '../poker-shuffled-sliding-double-background'
import Animated, { SlideInLeft, SlideInRight } from 'react-native-reanimated'
import { colors } from '@theme'
import CardAndChips from '../../assets/lotties/card-and-chips.json'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useLottieReinit } from '../../hooks'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}
// lottie used
export const PokerShuffledTourneyPlayed = observer(() => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const { lottieRef } = useLottieReinit(false)

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.chalk} />
        <PokerShuffledDoubleSlidingImage
          source={images.spades_ceil_background_pattern}
          delay={DELAY.slidingBackground}
        />
      </View>

      <View style={styles.ContentContainer}>
        <View style={styles.CardAndChips}>
          <CustomLottieView ref={lottieRef} autoPlay loop={false} source={CardAndChips} />
        </View>

        <Animated.View entering={SlideInLeft.duration(600)}>
          <CustomText style={styles.DescriptionTourneyDark}>{'You played'}</CustomText>
        </Animated.View>
        <Animated.View entering={SlideInRight.duration(600)}>
          <GradientText style={styles.DescriptionTourneyGradient} gradientColors={[colors.palette.purple, colors.palette.purpleFF]}>
            {convertNumberToCommasKLC(Math.round(personalData.noTournamentsPlayed))}
          </GradientText>
        </Animated.View>
        <Animated.View entering={SlideInLeft.duration(600)}>
          <CustomText style={styles.DescriptionTourneyDark}>{personalData.noTournamentsPlayed === 1 ? 'tournament  for thrill\nand glory' : 'tournaments for thrill\nand glory'}</CustomText>
        </Animated.View>
      </View>
    </View>
  )
})
