import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-end-public.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, {
  BounceIn,
  FadeIn,
  SlideInLeft,
} from 'react-native-reanimated'
import { PokerShuffledWelcomeCorner } from '../poker-shuffled-welcome-corner'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introTextPublic: 0,
  introTextPrivate: 2500,
}

const PokerShuffledEndPublic = () => {
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.public_end_frame_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      <Animated.View style={styles.ContentContainer}>
        <View>
          <Animated.View entering={SlideInLeft.delay(200).duration(500)}>
            <CustomText style={styles.TextWhite}>{'Thank you for playing with us in 2023,'}</CustomText>
          </Animated.View>
          <Animated.View entering={BounceIn.delay(1000)}>
            <CustomText style={styles.TextOrangeBoldBig}>{'Baazigar.'}</CustomText>
          </Animated.View>
          <Animated.View entering={FadeIn.delay(1500)}>
            <CustomText style={styles.TextWhite}>{'We totally enjoyed shuffling the year! '}</CustomText>
          </Animated.View>
        </View>
      </Animated.View>

      {/* corner images */}
      <PokerShuffledWelcomeCorner />
    </View>
  )
}
export { PokerShuffledEndPublic }
