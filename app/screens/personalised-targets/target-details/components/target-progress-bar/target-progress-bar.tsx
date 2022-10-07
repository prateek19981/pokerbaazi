import React, { useEffect, useRef } from 'react'
import { Easing, View , Animated, StyleSheet} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { CustomImage } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import { styles } from './target-progress-bar.styles'
import { useStores } from '@models'

type ProgressBarProps = {
  progressBarHeight: number
  lastMilestoneHeight: number
  eligibleCoins: number
  lastMilestone: { [key: string]: string | null | number }
  isClaimTrigerred: boolean
}

export const TargetProgressBar = (props: ProgressBarProps) => {
  const { progressBarHeight = 0, lastMilestoneHeight = 0, eligibleCoins = 0, lastMilestone = {}, isClaimTrigerred= false } = props
  const store = useStores()
  const { coins: maxCoinsToAchieve = 0 }: any = lastMilestone
  const progress = eligibleCoins < maxCoinsToAchieve ? (eligibleCoins * 100) / maxCoinsToAchieve : 100
  const progressStickHeight = progressBarHeight ? progressBarHeight  - lastMilestoneHeight + 18: 0
  const progressGradientHeight = (progress * progressStickHeight) / 100

  const animatedHeight = useRef(new Animated.Value(0)).current
  const animatedProgressIndicatorTop = useRef(new Animated.Value(0)).current


  useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue:  progressGradientHeight > 0 && lastMilestoneHeight > 0 ? progressGradientHeight + 15 : 0,
      duration: 5000,
      easing: Easing.linear,
      useNativeDriver: false
    }).start(() => {      
      if(isClaimTrigerred){
        store.PersonalisedTargetStore.updateRewardClaimedModal(true)
      }
    })

    Animated.timing(animatedProgressIndicatorTop, {
      toValue:  progressGradientHeight > 0 && lastMilestoneHeight > 0 ? progressGradientHeight + 10 : 0,
      duration: 5000,
      easing: Easing.linear,
      useNativeDriver: false
    }).start()

  }, [progressGradientHeight, lastMilestoneHeight, isClaimTrigerred])

  const Progress = () => (
    <Animated.View style={[styles.ProgressAchievedContainer,{height: animatedHeight}]}>
      <LinearGradient
        colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]}
        style={styles.ProgressAchieved}
      />
    </Animated.View>
  )

  const ProgressIndicator = () => (
    <Animated.View style={[styles.ProgressIndicator, { top: animatedProgressIndicatorTop }]}>
      <CustomImage resizeMode={'contain'} source={images['progress_coin']} style={styles.ProgressCoin} />
    </Animated.View>
  )

  return (
    <View style={styles.Container}>
      <View>
        <ProgressIndicator />
        <Progress />
        <LinearGradient
          colors={[colors.palette.blue0C5, colors.palette.blue153]}
          style={StyleSheet.flatten([
            styles.ProgressRemaining,
            {
              height: progressStickHeight,
            },
          ])}
        />
      </View>
    </View>
  )
}
