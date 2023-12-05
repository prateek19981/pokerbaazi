import { View } from 'react-native'
import React, { useEffect } from 'react'
import { WIDTH, styles } from './poker-shuffled-end.styles'
import { backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, {
  BounceIn,
  Easing,
  SlideInLeft,
  SlideInRight,
  SlideOutRight,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'
import { useTypewriter } from '../../hooks'
import { PokerShuffledWelcomeCorner } from '../poker-shuffled-welcome-corner'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introTextPublic: 0,
  introTextPrivate: 2500,
}

const PokerShuffledEnd = (props) => {

  const slide = useSharedValue(0)
  useEffect(() => {
    slide.value = withDelay(
      2500,
      withTiming(WIDTH, {
        duration: 300,
        easing: Easing.linear,
      }),
    )
  })
  const slideAnimation = useAnimatedStyle(() => ({ flexDirection: 'row', transform: [{ translateX: -slide.value }] }))
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.public_end_frame_background_pattern} delay={DELAY.slidingBackground} />
      </View>

        <Animated.View style={slideAnimation}>
          <Animated.View exiting={SlideOutRight.duration(200)} style={styles.ContentContainer}>
            <View>
              <Animated.View entering={SlideInLeft.delay(200).duration(500)}>
                <CustomText style={styles.TextWhite}>{'We totally enjoyed shuffling '}</CustomText>
              </Animated.View>
              <Animated.View entering={SlideInRight.delay(200).duration(500)}>
                <CustomText style={styles.TextWhite}>{'the year and showing how'}</CustomText>
              </Animated.View>
              <Animated.View entering={BounceIn.delay(200).duration(500)}>
                <CustomText style={styles.TextOrangeBold}>{'You Hold The Cards'}</CustomText>
              </Animated.View>
            </View>
          </Animated.View>

          <View style={styles.ContentContainer}>
            <Description delay={DELAY.introTextPrivate}/>
            <Animated.View entering={BounceIn.delay(5000)}>
              <CustomText style={styles.TextOrangeBoldBig}>{'Baazigar.'}</CustomText>
            </Animated.View>
          </View>
        </Animated.View>

      {/* corner images */}
      <PokerShuffledWelcomeCorner />
    </View>
  )
}
const Description = ({ delay }: { delay: number }) => {
  const displayText = useTypewriter(typeWritingText.end, 50, delay)
  return (
    <View style={styles.DescriptionContainer}>
      <View style={styles.AbsoluteCenter}>
        <CustomText style={styles.TextWhite}>{displayText}</CustomText>
      </View>
    </View>
  )
}
export { PokerShuffledEnd }
