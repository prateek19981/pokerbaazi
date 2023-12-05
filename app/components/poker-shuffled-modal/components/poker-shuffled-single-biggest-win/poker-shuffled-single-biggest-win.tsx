import { View } from 'react-native'
import React from 'react'
import { styles } from './poker-shuffled-single-biggest-win.styles'
import { backgroundColorConfig } from '../../shuffled-constants'
import { images } from '@utils'
import { CustomImage, CustomText, GradientText, RadialGradientBackground } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, { BounceIn, SlideInLeft, SlideInRight } from 'react-native-reanimated'
import { translate } from '@translate'
import { PokerShuffledSlidingChipsBackground } from '../poker-shuffled-sliding-chips-background'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  introText: 0,
}

export const PokerShuffledSingleBiggestWin = observer(() => {
  const store = useStores()
  const { goatWinner } = store.PokerShuffledStore?.publicData || {}
  const { username, amount, imageUrl, location } = goatWinner
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.public_goat_background_pattern} delay={DELAY.slidingBackground} />
        {/* one more coin style */}
        <PokerShuffledSlidingChipsBackground delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        <Animated.View entering={BounceIn} style={styles.AvatarContainerWithBackground}>
          <CustomImage source={{ uri: imageUrl }} style={styles.AbsoluteFill} />
        </Animated.View>
        <Animated.View entering={SlideInLeft.delay(500)}>
          <CustomText numberOfLines={1} style={styles.TextWhite}>
            {username.toUpperCase()}
          </CustomText>
          <CustomText numberOfLines={1} style={styles.TextWhiteBold}>
            {"Winner of G.O.A.T 2023"}
          </CustomText>
        </Animated.View>
        <Animated.View entering={SlideInRight.delay(500)}>
          <GradientText style={styles.GradientBold72}>
            {translate('common.rupee')}
            {amount}
          </GradientText>
        </Animated.View>
        <Animated.View entering={BounceIn.delay(500)} style={styles.FlexRowCenterSelf}>
          <CustomImage source={images.marker_icon} style={styles.Marker} />
          <CustomText style={styles.State} numberOfLines={1}>
            {location}
          </CustomText>
        </Animated.View>
      </View>
    </View>
  )
})
