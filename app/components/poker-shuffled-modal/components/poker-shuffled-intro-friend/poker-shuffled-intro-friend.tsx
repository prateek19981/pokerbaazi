import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-intro-friend.styles'
import { CARD_SUIT, TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomImage, CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import { useTypewriter } from '../../hooks'
import { LineExpanding } from '../line-expanding'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}

const PokerShuffledIntroFriend = () => {
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.private_friend_background_pattern_1} delay={DELAY.slidingBackground} />
      </View>

      {/* corner images */}
      <View style={styles.AbsoluteFill}>
        <CustomImage source={images.triangle_top_left_corner_image} style={styles.DecoratorTopLeft} />
        <CustomImage source={images.triangle_bottom_right_corner_image} style={styles.DecoratorBottomRight} />
      </View>

      <View style={styles.ContentContainer}>
        <Description />
        <LineExpanding containerStyle={styles.LineContainer} delay={0} duration={1000} suit={CARD_SUIT.HEART} />
      </View>
    </View>
  )
}

const Description = () => {
  const displayText = useTypewriter(typeWritingText.introFriend, 50, DELAY.introText)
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
export { PokerShuffledIntroFriend }
