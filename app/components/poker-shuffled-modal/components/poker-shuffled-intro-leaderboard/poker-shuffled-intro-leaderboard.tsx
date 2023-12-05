import { View } from 'react-native'
import React, { useEffect } from 'react'
import { styles } from './poker-shuffled-intro-leaderboard.styles'
import { CustomImage, RadialGradientBackground, CustomText, GradientText } from '@components'
import { ANIMATION_DURATION, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, {
  BounceIn,
  Easing,
  FadeIn,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { useTypewriter } from '../../hooks'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  slidingTitleText: 600,
  descriptionAfter: 2800,

}

export const PokerShuffledIntroLeaderboard = observer(() => {
  const store = useStores()
  const { leaderboards } = store.PokerShuffledStore?.publicData || {}
  const { totalPrize } = leaderboards

  const rotatingImageSharedValue = useSharedValue(0)
  useEffect(() => {
    rotatingImageSharedValue.value = withTiming(1, {
      duration: ANIMATION_DURATION,
      easing: Easing.linear,
    })
  })
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.public_leaderboard_background_pattern} delay={DELAY.slidingBackground} />
      </View>
      <View style={styles.ContentContainer}>
      <DescriptionBefore/>

        <View style={styles.RecapTitleContainer}>

          <Animated.View entering={FadeIn.duration(1000).delay(2000)} style={styles.LineGroupContainer}>
            <View style={styles.Line} />
            <CustomImage source={images.suits_group} style={styles.SuitsGroup} />
            <View style={styles.Line} />
          </Animated.View>

          <Animated.View entering={BounceIn.delay(2000)}>
            <GradientText style={styles.RecapTitle}>{translate('common.rupee')} {`${convertNumberToCommasKLC(Math.round(totalPrize))}`.toUpperCase() }</GradientText>
          </Animated.View>

          <Animated.View entering={FadeIn.duration(1000).delay(2000)} style={styles.LineGroupContainer}>
            <View style={styles.Line} />
            <CustomImage source={images.suits_group} style={styles.SuitsGroup} />
            <View style={styles.Line} />
          </Animated.View>
        </View>

      <DescriptionAfter/>
      </View>

    </View>
  )
})

const DescriptionBefore = () => {
  const displayText = useTypewriter(typeWritingText.introLeaderboardsBefore, 50, 0)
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
const DescriptionAfter = () => {
  const displayText = useTypewriter(typeWritingText.introLeaderboardsAfter, 50, DELAY.descriptionAfter)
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
