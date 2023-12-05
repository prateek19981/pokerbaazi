import { View } from 'react-native'
import React, { useEffect } from 'react'
import { WIDTH, gradeintColors, styles } from './poker-shuffled-money-distributed.styles'
import { CARD_SUIT, backgroundColorConfig, typeWritingText } from '../../shuffled-constants'
import { RadialGradientBackground, CustomText, GradientText } from '@components'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import { convertNumberToCommasKLC, images } from '@utils'
import { useTypewriter } from '../../hooks'
import { LineExpanding } from '../line-expanding'
import Animated, { BounceIn, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'

const DELAY = {
  // w.r.t. mounting.
  slidingTitleText: 0,
  slidingSubtitleText: 1400,
  LineExpanding: 1000,
  bounceInMoney: 3500,
  percentageMore: 4500,
}

const ANIMATION_TIME = {
  // w.r.t. mounting and animation duration.
  avatarScaleOutComplete: 1000,
  slidingTitleStop: 1500,
}

export const PokerShuffledMoneyDistributed = observer(() => {
  const store = useStores()
  const { publicData } = store.PokerShuffledStore
  const { prizeMoneyDistributed, prizeMoneyIncreasedPercentage } = publicData

  const displayTextTitle = useTypewriter(typeWritingText.moneyDistributedTitle, 40, 0)
  const displayTextSubtitle = useTypewriter(typeWritingText.moneyDistributedSubTitle, 40, DELAY.slidingSubtitleText)

  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      {/* background - combination of gradient and screen sliding */}
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.purple} />
        <PokerShuffledSingleSlidingImage source={images.public_money_distributed_background_pattern} delay={0} />
      </View>

      <View style={styles.ContentContainer}>
        <View>
          <View style={styles.TitleContainer}>
            <CustomText style={styles.TextWhiteBold27}>{displayTextTitle}</CustomText>
          </View>
        </View>
        <LineExpanding containerStyle={styles.LineContainerFlexStart} suit={CARD_SUIT.DIAMOND_CHALK} delay={DELAY.LineExpanding} />

        <Animated.View style={styles.DescriptionContainer}>
          <View style={{ width: WIDTH }}>
            <View>
              <View style={styles.SubTitleContainer}>
                <CustomText style={styles.TextWhiteRegular30}>{displayTextSubtitle}</CustomText>
              </View>
            </View>
            <Animated.View entering={BounceIn.delay(DELAY.bounceInMoney)} style={styles.GradientContainer}>
              <GradientText style={styles.GradientBold109}>{translate('common.rupee')}{prizeMoneyDistributed}</GradientText>
            </Animated.View>

            <Animated.View entering={BounceIn.delay(DELAY.percentageMore)} style={styles.GradientContainerRow}>
              <GradientText
                style={styles.GradientBold29}
                gradientColors={gradeintColors}
              >{`${prizeMoneyIncreasedPercentage}%`}</GradientText>
              <CustomText style={styles.TextRegular29}>{' more than 2022'}</CustomText>
            </Animated.View>
          </View>
        </Animated.View>
      </View>
    </View>
  )
})
