import { View } from 'react-native'
import React from 'react'
import { TEXT_SEPRATOR, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomLottieView, CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, { BounceIn, ZoomIn } from 'react-native-reanimated'
import { styles } from './poker-shuffled-most-used-emoji.styles'
import { TitlePattern } from '../title-pattern'
import { useLottieReinit, useTypewriter } from '../../hooks'
import { getLottieSource } from '../../../../../app/screens/poker-tables/poker-modals/poker-modal-player-details'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  slidingTitleText: 600,
  descriptionText: 800,
}
export const PokerShuffledMostUsedEmoji = observer(() => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const { lottieRef } = useLottieReinit(true)
  const LottieSource = getLottieSource(Number(personalData.emojiId), true)

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.orange} />
        <PokerShuffledSingleSlidingImage source={images.private_self_background_pattern_4} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        {/* podium background image and user image */}
        <View style={styles.EmojiWithPodiumBackground}>
          <Animated.Image
            entering={BounceIn.delay(100).duration(600)}
            source={images.podium_blue}
            resizeMode={'contain'}
            style={styles.PodiumImageBackground}
          />
          <Animated.View entering={ZoomIn.delay(500).duration(300)} style={styles.EmojiDefaultContainer}>
            <CustomLottieView ref={lottieRef} autoPlay={true} style={styles.AbsoluteFill} loop={true} source={LottieSource} />
          </Animated.View>
        </View>

        {/* description */}
        <View>
          <TitlePattern title="YOUR GO-TO EXPRESSION" delay={DELAY.slidingTitleText} backgroundColor="blue" textColor="orange" />
          <Description/>
        </View>
      </View>
    </View>
  )
})
// lottie used
const Description = () => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  const displayText = useTypewriter(typeWritingText.mostUsedEmoji.replace(' @POSITION', personalData.emojiPosition === 'Top' ? '' : ` ${personalData.emojiPosition}`), 50, DELAY.descriptionText)

  return (
        <View style={styles.DescriptionContainer}>
            <View style={styles.DescriptionAbsoluteContainer}>
              <CustomText style={styles.DescriptionWhite}>
                {displayText.split(TEXT_SEPRATOR)?.[0]}
                <CustomText style={styles.DescriptionBlue}>{displayText.split(TEXT_SEPRATOR)?.[1]}</CustomText>
                {displayText.split(TEXT_SEPRATOR)?.[2]}
              </CustomText>
            </View>
          </View>
  )
}
