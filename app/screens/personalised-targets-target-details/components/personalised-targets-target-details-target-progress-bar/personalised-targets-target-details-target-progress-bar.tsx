import React, { useEffect, useMemo, useRef } from 'react'
import { Animated, Easing, View } from 'react-native'

import { CustomLinearGradient, CustomImage } from '@components'
import { colors } from '@theme'
import { images } from '@utils'

import { styles } from './personalised-targets-target-details-target-progress-bar.styles'

type PersonalisedTargetProgressBarProps = {
  progressBarHeight: number
  lastMilestoneHeight: number
  eligibleCoins: number
  milestones: any[]
  milestoneStatusPositions: number[]
}

const Progress = ({animatedProgress, animatedProgressConfig}) => (
  <Animated.View style={[styles.ProgressAchievedContainer, { height: animatedProgress.interpolate(animatedProgressConfig) }]}>
    <CustomLinearGradient colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]} style={styles.ProgressAchieved} />
  </Animated.View>
)

const ProgressIndicator = ({animatedProgress, animatedProgressConfig}) => (
  <Animated.View style={[styles.ProgressIndicator, { transform: [{ translateY: animatedProgress.interpolate(animatedProgressConfig) }] }]}>
    <CustomImage contentFit={'contain'} source={images.progress_coin} style={styles.ProgressCoin} />
  </Animated.View>
)

export const PersonalisedTargetProgressBar = (props: PersonalisedTargetProgressBarProps) => {
  const { progressBarHeight = 0, lastMilestoneHeight = 0, milestoneStatusPositions, milestones, eligibleCoins = 0 } = props
  const lastMilestone = milestones?.[milestones.length - 1] || {}

  const { coins: maxCoinsToAchieve = 0 }: any = lastMilestone
  const progress = Math.max(Math.min(100 * (eligibleCoins / maxCoinsToAchieve), 100), 0)
  const progressStickHeight = progressBarHeight ? progressBarHeight - lastMilestoneHeight + 10 : 0

  const animatedProgress = useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.timing(animatedProgress, {
      toValue: progress,
      duration: 500,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start()
  }, [progress])

  const animatedProgressConfig = useMemo(() => {
    const offset = 30
    const inputRange = milestones.map((milestones) => 100 * (milestones.coins / maxCoinsToAchieve))
    const outputRange = inputRange.map((item, index) => milestoneStatusPositions[index] + offset || item)

    inputRange.unshift(0)
    outputRange.unshift(0)

    return { inputRange, outputRange }
  }, [milestoneStatusPositions])

  return (
    <View style={styles.Container}>
      <View>
        <ProgressIndicator animatedProgress={animatedProgress} animatedProgressConfig={animatedProgressConfig} />
        <Progress animatedProgress={animatedProgress} animatedProgressConfig={animatedProgressConfig} />
        <CustomLinearGradient
          colors={[colors.palette.blue0C5, colors.palette.blue153]}
          style={[styles.ProgressRemaining, { height: progressStickHeight }]}
        />
      </View>
    </View>
  )
}
