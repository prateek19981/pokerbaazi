import { View } from 'react-native'
import React from 'react'
import { gradientColors, styles } from './poker-shuffled-tourney-big-win.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomLottieView, CustomText, GradientText, RadialGradientBackground } from '@components'
import { PokerShuffledDoubleSlidingImage } from '../poker-shuffled-sliding-double-background'
import Animated, { SlideInLeft, SlideInRight } from 'react-native-reanimated'
import Trophy from '../../assets/lotties/trophy.json'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'
import { useLottieReinit } from '../../hooks'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}
// lottie used
export const PokerShuffledTourneyBigWin = observer(() => {

  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const { lottieRef } = useLottieReinit(false)

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.purple} />
        <PokerShuffledDoubleSlidingImage
          source={images.club_ceil_background_pattern}
          delay={DELAY.slidingBackground}
        />
      </View>

      <View style={styles.ContentContainer}>
        <View style={styles.LottieContianer}>
          <CustomLottieView ref={lottieRef} autoPlay loop={false} source={Trophy} />
        </View>

        <Animated.View entering={SlideInLeft.duration(600)}>
          <CustomText style={styles.DescriptionTourneyWhite}>{'You bagged a bonanza with'}</CustomText>
        </Animated.View>
        <Animated.View entering={SlideInRight.duration(600)}>
          <GradientText style={styles.DescriptionTourneyGradient} angle={115} gradientColors={gradientColors}>
            {translate('common.rupee')}{convertNumberToCommasKLC(Math.round(personalData.biggestTourWinAmount))}
          </GradientText>
        </Animated.View>
        <Animated.View entering={SlideInLeft.duration(600)}>
          <CustomText style={styles.DescriptionTourneyWhite}>{'as your biggest\n tournament winning'}</CustomText>
        </Animated.View>
      </View>
    </View>
  )
})
