import React from 'react'
import { CustomLinearGradient, CustomFastText, CustomView } from '@components'
import { styles } from './missions-progress-bar.styles'

type ProgressBarProps = {
  progressPercentage: number
  progressBackgroundColor?: string
  showProgressIndicator?: boolean
  progressColors?: any
}

const GradientDefaultColors = ['#7056FB', '#7056FB']

export const MissionsProgressBar = (props: ProgressBarProps) => {
  const { progressPercentage = 0, progressBackgroundColor, showProgressIndicator = true, progressColors = GradientDefaultColors } = props
  const progress = Math.min(Math.max(progressPercentage, 0), 100)

  const ProgressIndicator = () => (
    <CustomView style={[styles.ProgressIndicator, progress > 90 ? styles.ProgressIndicatorMargin : styles.ProgressIndicatorLeftMargin]}>
      <CustomFastText style={styles.ProgressIndicatorText}>{`${progress}%`}</CustomFastText>
    </CustomView>
  )

  return (
    <CustomView style={[styles.Container, progressBackgroundColor && { backgroundColor: progressBackgroundColor }]}>
      <CustomLinearGradient colors={progressColors} style={[styles.Progress, { width: `${progress}%` }]} />
      {progress <= 100 && showProgressIndicator ? <ProgressIndicator /> : null}
    </CustomView>
  )
}
