import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-intro-extras.styles'
import { TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { CustomText, RadialGradientBackground } from '@components'
import { useTypewriter } from '../../hooks'
import { LineExpanding } from '../line-expanding'
import { PokerShuffledWelcomeCorner } from '../poker-shuffled-welcome-corner'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}

const PokerShuffledIntroExtras = () => {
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
        <LineExpanding doubleSuits containerStyle={styles.LineContainer} delay={0} duration={1000}/>
      </View>
    </View>
  )
}

const Description = () => {
  const displayText = useTypewriter(typeWritingText.introExtras, 50, DELAY.introText)
  return (
    <View style={styles.DescriptionContainer}>
    <View style={styles.AbsoluteCenter}>
      <CustomText style={styles.IntroWhite}>
        {displayText.split(TEXT_SEPRATOR)[0]}
        <CustomText style={styles.IntroOrange}>{displayText.split(TEXT_SEPRATOR)[1]}</CustomText>
        {displayText.split(TEXT_SEPRATOR)[2]}
      </CustomText>
    </View>
  </View>

  )
}
export { PokerShuffledIntroExtras }
