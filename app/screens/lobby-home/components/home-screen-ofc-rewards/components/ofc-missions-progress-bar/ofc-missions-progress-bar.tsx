import React, { useEffect } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { CustomFastText, CustomImage, CustomView } from '@components'
import { getImage } from '@assets'
import { convertNumberToCommasKLC } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './ofc-missions-progress-bar.styles'

export const OfcRewardsProgressBar = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { coinBalance, approachingSlab, achievedSlabs = [] } = props || {}

  const progress = useSharedValue((coinBalance / approachingSlab) * 100, true)

  const progressStyle = useAnimatedStyle(() => {
    return {
      width: `${Math.max(progress.value, 1 + progress.value / 2)}%`,
      height: `${Math.min(100, Math.max(progress.value * 150, 70))}%`
    }
  })

  const progressBgStyle = useAnimatedStyle(() => {
    return {
      left: `${Math.min(Math.max(progress.value, 1 + progress.value / 2), 90)}%`,
    }
  })

  const progressValueStyle = useAnimatedStyle(() => {
    return {
      left: `${Math.min(Math.max(progress.value, 1 + progress.value / 2), 98)}%`,
    }
  })

  useEffect(() => {
    progress.value = withTiming((coinBalance / approachingSlab) * 100, {
      duration: 500, // adjust timing to make animation faster or slower
    })
  }, [coinBalance, approachingSlab])

  const renderAchievedSlabs = (item) => {
    const milestoneProgress = (item / approachingSlab) * 100
    const milestoneStyle = {
      left: `${milestoneProgress}%`,
      transform: [{ translateX: -15 }], // Adjust to align the circle correctly on the milestone
    }
    return (
        <Animated.View key={item} style={[styles.Milestone, milestoneStyle]}>
          <CustomFastText style={styles.MilestoneText}>{convertNumberToCommasKLC(item)}</CustomFastText>
        </Animated.View>
    )
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.ProgressBarContainer}>
        <Animated.View style={[styles.ProgressBar, progressStyle]} />
        {achievedSlabs.map(renderAchievedSlabs)}
        <Animated.View style={[styles.ProgressValueContainer, progressBgStyle]}>
          <CustomView style={styles.ProgressValueBg}>
            <CustomView style={styles.RowCenter}>
                <CustomImage source={getImage('coin_balance')} style={styles.CoinsIcon} />
                <CustomFastText style={styles.ProgressValueText}>{coinBalance}</CustomFastText>
            </CustomView>
            <CustomImage source={getImage('sparkling')} style={styles.StarsIcon} />
          </CustomView>
        </Animated.View>
        <Animated.View style={[styles.TriangleContainer, progressValueStyle]}>
          <CustomView style={styles.Triangle}/>
        </Animated.View>
      </CustomView>
      <CustomView style={styles.LabelsContainer}>
        <CustomView style={styles.LeftLabel}>
          <CustomView style={styles.LabelIndicator} />
          <CustomFastText style={styles.Label}>0</CustomFastText>
        </CustomView>
        <CustomView style={styles.RightLabel}>
          <CustomView style={styles.LabelIndicator} />
          <CustomFastText style={styles.Label}>{approachingSlab}</CustomFastText>
        </CustomView>
      </CustomView>
    </CustomView>
  )
}
