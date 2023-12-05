import { View } from 'react-native'
import React, { useEffect } from 'react'
import { styles } from './poker-shuffled-leaderboard-prizes.styles'
import { CustomImage, RadialGradientBackground, CustomText } from '@components'
import { ANIMATION_DURATION, backgroundColorConfig } from '../../shuffled-constants'
import { convertNumberToCommasKLC, images } from '@utils'
import { PokerShuffledSingleSlidingImage } from '../poker-shuffled-sliding-single-background'
import Animated, {
  BounceIn,
  Easing,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'

const DELAY = {
  // w.r.t. mounting.
  slidingBackground: 0,
  slidingTitleText: 600,
  descriptionText: 800,
}
export const PokerShuffledLeaderboardPrizes = observer(() => {
  const store = useStores()
  const { leaderboards } = store.PokerShuffledStore?.publicData || {}
  const { prizeLow, prizeHigh, prizeMicro, prizeMid, prizeVip } = leaderboards
  const rotatingImageSharedValue = useSharedValue(0)
  const leaderboardItems = [
    {
      key: 'micro',
      rotatingImageUri: images.rotating_diamond_blue,
      imageUri: images.chip_diamond,
      stakeGroup: 'Micro Stakes',
      stake: '[2/5 and 5/10]',
      prize: `${convertNumberToCommasKLC(Math.round(prizeMicro))}`.toUpperCase()
    },
    {
      key: 'low',
      rotatingImageUri: images.rotating_all_suits,
      imageUri: images.chip_heart,
      stakeGroup: 'Low Stakes',
      stake: '[10/25 and 25/50]',
      prize: `${convertNumberToCommasKLC(Math.round(prizeLow))}`.toUpperCase()
    },
    {
      key: 'mid',
      rotatingImageUri: images.rotating_all_suits,
      imageUri: images.chip_club,
      stakeGroup: 'Mid Stakes',
      stake: '[50/100 and 100/200]',
      prize: `${convertNumberToCommasKLC(Math.round(prizeMid))}`.toUpperCase()
    },
    {
      key: 'high',
      rotatingImageUri: images.rotating_all_suits,
      imageUri: images.chip_spade,
      stakeGroup: 'High Stakes',
      stake: '[250/500]',
      prize: `${convertNumberToCommasKLC(Math.round(prizeHigh))}`.toUpperCase()
    },
    {
      key: 'vip',
      rotatingImageUri: images.rotating_all_suits,
      imageUri: images.chip_vip,
      stakeGroup: 'VIP Stakes',
      stake: '[500/1000]',
      prize: `${convertNumberToCommasKLC(Math.round(prizeVip))}`.toUpperCase()
    },
  ]
  useEffect(() => {
    rotatingImageSharedValue.value = withTiming(1, {
      duration: ANIMATION_DURATION,
      easing: Easing.linear,
    })
  })
  const rotation = useDerivedValue(() => {
    return interpolate(rotatingImageSharedValue.value, [0, 1], [0, 180])
  })
  const rotationAvatarBackgroundAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotateZ: `${rotation.value}deg` }],
  }))
  return (
    <View style={styles.PokerShuffledAnimationContainer}>
      <View style={styles.AbsoluteFill}>
        <RadialGradientBackground colors={backgroundColorConfig.blue} />
        <PokerShuffledSingleSlidingImage source={images.public_leaderboard_background_pattern} delay={DELAY.slidingBackground} />
      </View>

      <View style={styles.ContentContainer}>
        {/* grid  */}
        <View style={styles.GridContainer}>
          {leaderboardItems.map((item, index) => {
            return (
              <Animated.View entering={BounceIn.delay(index * 400)} key={item.key} style={styles.GridItemContainer}>
                <View style={styles.AvatarContainerWithBackground}>
                  <Animated.Image
                    source={item.rotatingImageUri}
                    style={[styles.RotatingImageBackground, rotationAvatarBackgroundAnimationStyle]}
                  />
                  <Animated.View style={styles.AvatarContainer}>
                    <CustomImage source={item.imageUri} style={styles.AvatarStyle} />
                  </Animated.View>
                </View>

                <Animated.View >
                  <CustomText numberOfLines={2} style={styles.TextStakeGroup}>
                    {item.stakeGroup}
                  </CustomText>
                  <CustomText numberOfLines={2} style={styles.TextPrize}>
                    {translate(`common.rupee`)} {item.prize}
                  </CustomText>
                  <CustomText numberOfLines={2} style={styles.TextStake}>
                    {item.stake}
                  </CustomText>
                </Animated.View>
              </Animated.View>
            )
          })}
        </View>
      </View>
    </View>
  )
})
