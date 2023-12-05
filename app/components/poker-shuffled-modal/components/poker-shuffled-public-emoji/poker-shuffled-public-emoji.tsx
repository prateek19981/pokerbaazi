import { View } from 'react-native'
import React from 'react'
import { backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomLottieView, CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, { BounceIn, SlideInLeft, SlideInRight, ZoomIn } from 'react-native-reanimated'
import { styles } from './poker-shuffled-public-emoji.styles'
import { useLottieReinit, useTypewriter } from '../../hooks'
import { getLottieSource } from '../../../../../app/screens/poker-tables/poker-modals/poker-modal-player-details'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  slidingTitleText: 600,
  descriptionText: 800,
}
// lottie used
export const PokerShuffledPublicEmoji = observer(() => {
  const store = useStores()
  const { lottieRef } = useLottieReinit(true)

  const {
    mostUsedEmojiId,
    mostUsedEmojiIdPercentage,
  } = store.PokerShuffledStore?.publicData || {}
  const LottieSource = getLottieSource(mostUsedEmojiId, true)

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.orange} />
        <PokerShuffledSingleSlidingImage source={images.public_emoji_background_pattern} delay={DELAY.slidingBackground} />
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
              <Description/>
            </View>
            <Animated.View entering={SlideInLeft.delay(1000).duration(500)}>
              <CustomText style={styles.TextWhite}>{'used by'}</CustomText>
            </Animated.View>
            <Animated.View entering={BounceIn.delay(1000).duration(500)}>
              <CustomText style={styles.TextBlueBoldBig}>{Math.round(mostUsedEmojiIdPercentage)}%</CustomText>
            </Animated.View>
            <Animated.View entering={SlideInRight.delay(1000).duration(500)}>
              <CustomText style={styles.TextWhite}>{'players at the tables'}</CustomText>
            </Animated.View>

      </View>
    </View>
  )
})

const Description = () => {
  const displayText = useTypewriter(typeWritingText.publicEmoji, 50, 0)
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
