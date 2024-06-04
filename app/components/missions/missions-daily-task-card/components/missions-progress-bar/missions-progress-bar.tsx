import React, { useMemo } from 'react'
import { CustomFastText, CustomView } from '@components'
import { styles } from './missions-progress-bar.styles'
import { TextStyle, ViewStyle } from 'react-native'

interface MissionsProgressBarProps {
  currentProgress: number
  targetValue: number
  containerStyle?: ViewStyle
  progressTextStyle?: TextStyle
}

export const MissionsProgressBar = (props: MissionsProgressBarProps) => {
  const {
    currentProgress,
    targetValue,
    containerStyle,
    progressTextStyle
  } = props

  const { progressPercentage, progressPercentageFill } = useMemo(() => {
    const result = {
      progressPercentage: 0,
      progressPercentageFill: '0%'
    }
    if (targetValue) {
      result.progressPercentage = Math.floor(+(currentProgress / targetValue) * 100)
      if (result.progressPercentage >= 100)
        result.progressPercentage = 100
      result.progressPercentageFill = `${result.progressPercentage - result.progressPercentage * 0.1}%`
    }
    return result
  }, [currentProgress, targetValue])

  return (
    <CustomView style={containerStyle || styles.ProgressContainer}>
      <CustomView style={styles.ProgressBarContainer}>
        <CustomView style={styles.ProgressBar}>
          <CustomView style={[styles.ProgressBarFill, { width: progressPercentageFill }]}/>
        </CustomView>
        <CustomView style={[styles.ProgressTextContainer, { start: progressPercentageFill }]}>
          <CustomFastText style={styles.ProgressText}>{progressPercentage}%</CustomFastText>
        </CustomView>
      </CustomView>
      <CustomFastText style={progressTextStyle || styles.MissionProgressText }>{currentProgress}/{targetValue}</CustomFastText>
    </CustomView>
  )
}
