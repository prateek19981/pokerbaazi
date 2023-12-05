import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-states-biggest-pot.styles'
import { backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledDoubleSlidingImage } from '../poker-shuffled-sliding-double-background'
import Animated, { SlideInLeft } from 'react-native-reanimated'
import { useTypewriter } from '../../hooks'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}

export const PokerShuffledStatesBiggestPot = observer(() => {
  const store = useStores()
  const { topStates } = store.PokerShuffledStore?.publicData || {}
  const {
    biggestPotWon,
  } = topStates
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.green} />
        <PokerShuffledDoubleSlidingImage
          source={images.spades_ceil_background_pattern}
          delay={DELAY.slidingBackground}
        />
      </View>

      <View style={styles.ContentContainer}>
        <Description />
        <View>
          <Animated.View entering={SlideInLeft.delay(2000)} >
            <CustomText style={styles.StateText}>1. {biggestPotWon[0]}</CustomText>
          </Animated.View>
          <Animated.View entering={SlideInLeft.delay(2200)}>
            <CustomText style={styles.StateText}>2. {biggestPotWon[1]}</CustomText>
          </Animated.View>
          <Animated.View entering={SlideInLeft.delay(2400)}>
            <CustomText style={styles.StateText}>3. {biggestPotWon[2]}</CustomText>
          </Animated.View>
        </View>
      </View>
    </View>
  )
})
const Description = () => {
  const displayText = useTypewriter(typeWritingText.statesPotWinners, 50, 0)
  return (
    <View style={styles.DescriptionContainer}>
      <View style={styles.AbsoluteCenter}>
        <CustomText style={styles.DescriptionTourneyWhite}>{displayText}</CustomText>
      </View>
    </View>
  )
}
