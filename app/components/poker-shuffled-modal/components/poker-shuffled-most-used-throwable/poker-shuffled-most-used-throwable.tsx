import { View } from 'react-native'
import React from 'react'
import { TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomLottieView, CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, { BounceIn, ZoomIn } from 'react-native-reanimated'
import { styles } from './poker-shuffled-most-used-throwable.styles'
import { TitlePattern } from '../title-pattern'
import { useLottieReinit, useTypewriter } from '../../hooks'
import { getLottieSource } from '../../../../../app/screens/poker-tables/poker-modals/poker-modal-player-details'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
// lottie used
const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  slidingTitleText: 600,
  descriptionText: 800,
}

export const PokerShuffledMostUsedThrowable = observer(() => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const { lottieRef } = useLottieReinit(true)

  const LottieSource = getLottieSource(Number(personalData.throwableId), true)
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.purple} />
        <PokerShuffledSingleSlidingImage source={images.private_self_background_pattern_5} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        {/* podium background image and user image */}
        <View style={styles.EmojiWithPodiumBackground}>
          <Animated.Image
            entering={BounceIn.delay(100).duration(600)}
            source={images.podium_chalk}
            resizeMode={'contain'}
            style={styles.PodiumImageBackground}
          />
          <Animated.View entering={ZoomIn.delay(500).duration(300)} style={styles.EmojiDefaultContainer}>
            <CustomLottieView ref={lottieRef} autoPlay style={styles.AbsoluteFill} loop={true} source={LottieSource} />
          </Animated.View>
        </View>

        {/* description */}
        <View>
          <TitlePattern title="YOUR CONSTANT MOOD" delay={DELAY.slidingTitleText} backgroundColor="chalk" textColor="purple" />
          <Description/>
        </View>
      </View>
    </View>
  )
})
const Description = () => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const displayText = useTypewriter(
    typeWritingText.mostUsedThrowable.replace('@PERCENTAGE', String(Math.round(Number(personalData.throwablePercentage)))),
    50,
    DELAY.descriptionText,
  )

  return (
    <View style={styles.DescriptionContainer}>
      <View style={styles.DescriptionAbsoluteContainer}>
        <CustomText style={styles.DescriptionWhite}>
          {displayText.split(TEXT_SEPRATOR)?.[0]}
          <CustomText style={styles.DescriptionChalk}>{displayText.split(TEXT_SEPRATOR)?.[1]}</CustomText>
          {displayText.split(TEXT_SEPRATOR)?.[2]}
        </CustomText>
      </View>
    </View>
  )
}
