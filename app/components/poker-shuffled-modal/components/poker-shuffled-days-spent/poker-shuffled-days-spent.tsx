import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-days-spent.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, { BounceIn, SlideInLeft, SlideInRight } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}

export const PokerShuffledDaysSpent = observer(() => {
  const store = useStores()
  const { personalData } = store.PokerShuffledStore
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.chalk} />
        <PokerShuffledSingleSlidingImage source={images.private_self_background_pattern_2} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        <Animated.View entering={SlideInLeft} >
          <CustomText style={styles.TextBlack} >{'You spent'}</CustomText>
        </Animated.View>
        <Animated.View entering={BounceIn} >
          <CustomText style={styles.TextOrange}>{`${convertNumberToCommasKLC(Math.round(personalData.noDaysPlayed))} ${personalData.noDaysPlayed === 1 ? 'day' : 'days'}`}</CustomText>
        </Animated.View>
        <Animated.View entering={SlideInRight} >
          <CustomText style={styles.TextBlack}>{'grinding'}</CustomText>
        </Animated.View>
      </View>
    </View>
  )
})
