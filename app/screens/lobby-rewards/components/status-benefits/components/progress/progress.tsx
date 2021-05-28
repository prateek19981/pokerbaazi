import { StyleSheet, View } from 'react-native'
import React from 'react'
import { CustomSvgCharts } from '@components'
import { styles } from './progress.styles'
import { colors } from '@theme'

export const HorizontalProgress = (props) => {
  const {
    inactiveProgressColor,
    progressColor,
    progress,
    style
  } = props
  const data = [
    {
      progress: progress,
      inactive: (50000 - progress)
    }
  ]

  const colors = [progressColor, inactiveProgressColor]
  const keys = ['progress', 'inactive']

  return (
    <CustomSvgCharts.StackedBarChart
      style={style}
      keys={keys}
      colors={colors}
      data={data}
      horizontal={true}
      showGrid={false}
      // spacingInner={0.3}
      spacingOuter={0.05}
      contentInset={{ top: 10, left: 0, right: 1, bottom: 10 }}
    />
  )
}
