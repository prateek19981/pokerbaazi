import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-intro-single-biggest-win.styles'
import { backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { CustomText, RadialGradientBackground } from '@components'
import { useTypewriter } from '../../hooks'
import { LineExpanding } from '../line-expanding'
import { PokerShuffledWelcomeCorner } from '../poker-shuffled-welcome-corner'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}

const PokerShuffledIntroSingleBiggestWin = () => {
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
      </View>

      {/* corner images */}
      <PokerShuffledWelcomeCorner/>

      <View style={styles.ContentContainer}>
        <Description />
        <LineExpanding doubleSuits containerStyle={styles.LineContainer} delay={0} duration={700}/>
      </View>
    </View>
  )
}

const Description = () => {
  const displayText = useTypewriter(typeWritingText.introSingleBiggestWin, 50, DELAY.introText)
  return (
    <View style={styles.DescriptionContainer}>
    <View style={styles.AbsoluteCenter}>
      <CustomText style={styles.IntroWhite}>
        {displayText}
      </CustomText>
    </View>
  </View>

  )
}
export { PokerShuffledIntroSingleBiggestWin }
