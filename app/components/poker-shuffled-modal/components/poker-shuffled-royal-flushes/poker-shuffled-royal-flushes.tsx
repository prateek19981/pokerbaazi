import { View } from 'react-native'
import React from 'react'
import { TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomLottieView, CustomText, GradientText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, { BounceIn, SlideInLeft, SlideInRight } from 'react-native-reanimated'
import { styles } from './poker-shuffled-royal-flushes.styles'
import RoyalFlush from '../../assets/lotties/royal-flush.json'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

import { useLottieReinit, useTypewriter } from '../../hooks'
const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  description: 2500,
}
const ANIMATION_TIME = 500
export const PokerShuffledRoyalFlushes = observer(() => {
  const store = useStores()
  const { numberOfRoyalFlush } = store.PokerShuffledStore?.publicData || {}
  // lottie used
  const { lottieRef } = useLottieReinit(false)

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.public_royal_flush_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        <View style={styles.EmojiWithPodiumBackground}>
          <Animated.Image
            entering={BounceIn.delay(100).duration(600)}
            source={images.podium_orange}
            resizeMode={'contain'}
            style={styles.PodiumImageBackground}
          />
          <Animated.View style={styles.EmojiDefaultContainer}>
            <CustomLottieView ref={lottieRef} autoPlay loop={false} source={RoyalFlush} style={styles.AbsoluteFill} />
          </Animated.View>
        </View>

        {/* description */}
        <View style={styles.TextContainer}>
          <View>
            <Description/>
          </View>
            <Animated.View entering={SlideInLeft.duration(ANIMATION_TIME).delay(DELAY.description)}>
              <GradientText style={styles.AmountGradient}>{`${convertNumberToCommasKLC(Math.round(numberOfRoyalFlush))} Times`}</GradientText>
            </Animated.View>
            <Animated.View entering={SlideInRight.duration(ANIMATION_TIME).delay(DELAY.description)}>
              <CustomText style={styles.DescriptionWhite}>{"during the year"}</CustomText>
            </Animated.View>
        </View>
      </View>
    </View>
  )
})

const Description = () => {
  const displayText = useTypewriter(typeWritingText.royalFlushes, 50, 0)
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
