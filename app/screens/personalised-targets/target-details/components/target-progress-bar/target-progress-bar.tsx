import React, { useEffect, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { CustomImage } from '@components'
import { colors } from '@theme'
import { images } from '@utils'

import { styles } from './target-progress-bar.styles'

type ProgressBarProps = {
  progressBarHeight: number
  lastMilestoneHeight: number
  eligibleCoins: number
  milestones: any[]
}

export const TargetProgressBar = (props: ProgressBarProps) => {
  const { progressBarHeight = 0, lastMilestoneHeight = 0, milestones, eligibleCoins = 0 } = props

  const lastMilestone = milestones?.[milestones.length - 1] || {}

  // TODO - Need to set the progress to precise value
  // const currentActiveMilestoneIndex = milestones.findIndex(milestone => milestone.coins > eligibleCoins) || 0
  // const previousMilestoneCoins = (currentActiveMilestoneIndex > 0 ? milestones?.[currentActiveMilestoneIndex - 1] : {})?.coins || 0
  // const currentMilestoneCoins = milestones[currentActiveMilestoneIndex]?.coins - previousMilestoneCoins
  // console.log(currentActiveMilestoneIndex, previousMilestoneCoins, currentMilestoneCoins, progressBarHeight, lastMilestoneHeight)

  const { coins: maxCoinsToAchieve = 0 }: any = lastMilestone
  const progress = eligibleCoins < maxCoinsToAchieve ? (eligibleCoins * 100) / maxCoinsToAchieve : 100
  const progressStickHeight = progressBarHeight ? progressBarHeight - lastMilestoneHeight + 10 : 0
  const progressGradientHeight = (progress * progressBarHeight) / 100

  const animatedHeight = useRef(new Animated.Value(0)).current
  const animatedProgressIndicatorTop = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue: progressGradientHeight > 0 && lastMilestoneHeight > 0 ? progressGradientHeight - lastMilestoneHeight + 15 : 0,
      duration: 500,
      easing: Easing.linear,
      useNativeDriver: false
    }).start()

    Animated.timing(animatedProgressIndicatorTop, {
      toValue: progressGradientHeight > 0 && lastMilestoneHeight > 0 ? progressGradientHeight - lastMilestoneHeight + 10 : 0,
      duration: 500,
      easing: Easing.linear,
      useNativeDriver: false
    }).start()

  }, [progressGradientHeight, lastMilestoneHeight])

  const Progress = () => (
    <Animated.View style={[styles.ProgressAchievedContainer, { height: animatedHeight }]}>
      <LinearGradient
        colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]}
        style={styles.ProgressAchieved}
      />
    </Animated.View>
  )

  const ProgressIndicator = () => (
    <Animated.View style={[styles.ProgressIndicator, { top: animatedProgressIndicatorTop }]}>
      <CustomImage resizeMode={'contain'} source={images.progress_coin} style={styles.ProgressCoin} />
    </Animated.View>
  )

  return (
    <View style={styles.Container}>
      <View>
        <ProgressIndicator />
        <Progress />
        <LinearGradient
          colors={[colors.palette.blue0C5, colors.palette.blue153]}
          style={[styles.ProgressRemaining, { height: progressStickHeight }]}
        />
      </View>
    </View>
  )
}
