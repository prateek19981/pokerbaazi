import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-states-leaderboards-winnings.styles'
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

export const PokerShuffledStatesLeaderboardsWinnings = observer(() => {
  const store = useStores()
  const { topStates } = store.PokerShuffledStore?.publicData || {}
  const {
    mostLeaderboardWinnings,
  } = topStates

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
        <Description />
        <View style ={styles.Margin30}>
          <Animated.View entering={SlideInLeft.delay(2000)} >
            <CustomText style={styles.StateText}>1. {mostLeaderboardWinnings[0]}</CustomText>
          </Animated.View>
          <Animated.View entering={SlideInLeft.delay(2200)}>
            <CustomText style={styles.StateText}>2. {mostLeaderboardWinnings[1]}</CustomText>
          </Animated.View>
          <Animated.View entering={SlideInLeft.delay(2400)}>
            <CustomText style={styles.StateText}>3. {mostLeaderboardWinnings[2]}</CustomText>
          </Animated.View>
        </View>
      </View>
    </View>
  )
})

const Description = () => {
  const displayText = useTypewriter(typeWritingText.statesLeaderboardWinnings, 50, 0)
  return (
    <View style={styles.DescriptionContainer}>
      <View style={styles.AbsoluteCenter}>
        <CustomText style={styles.DescriptionTourneyWhite}>{displayText}</CustomText>
      </View>
    </View>
  )
}
