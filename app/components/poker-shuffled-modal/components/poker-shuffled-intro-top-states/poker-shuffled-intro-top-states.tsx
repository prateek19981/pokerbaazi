import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-intro-top-states.styles'
import { CARD_SUIT, TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import { useTypewriter } from '../../hooks'
import { LineExpanding } from '../line-expanding'
import { PokerShuffledWelcomeCorner } from '../poker-shuffled-welcome-corner'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}

const PokerShuffledIntroTopStates = () => {
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.public_top_state_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      {/* corner images */}
      <PokerShuffledWelcomeCorner/>

      <View style={styles.ContentContainer}>
        <Description />
        <LineExpanding containerStyle={styles.LineContainer} delay={0} duration={1000} suit={CARD_SUIT.CLUB} />
      </View>
    </View>
  )
}

const Description = () => {
  const displayText = useTypewriter(typeWritingText.introTopStates, 50, 0)
  return (
    <View style={styles.DescriptionContainer}>
    <View style={styles.AbsoluteCenter}>
      <CustomText style={styles.IntroOrange}>
        {displayText.split(TEXT_SEPRATOR)[0]}
        <CustomText style={styles.IntroWhite}>{displayText.split(TEXT_SEPRATOR)[1]}</CustomText>
      </CustomText>
    </View>
  </View>
  )
}
export { PokerShuffledIntroTopStates }
