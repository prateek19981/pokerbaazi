import { StyleSheet, View } from 'react-native'
import React from 'react'
import { ProgressCircle, StackedBarChart } from 'react-native-svg-charts'
import { styles } from './progress.styles'
import { colors } from '@theme'

export const CircleProgress = (props) => {
  const { VPIPProgressColor, PFRProgressColor, vpip, pfr, children } = props
  return (
    <View>
      <ProgressCircle
        startAngle={Math.PI * -0.75}
        endAngle={Math.PI * 0.75}
        strokeWidth={7}
        style={styles.CicleProgressContainer}
        progress={vpip / 100}
        progressColor={PFRProgressColor}
        cornerRadius={0}
      />
      <View style={StyleSheet.absoluteFill}>
        <ProgressCircle
          startAngle={Math.PI * -0.75}
          endAngle={Math.PI * 0.75}
          strokeWidth={7}
          style={styles.CicleProgressContainer}
          progress={pfr / 100}
          progressColor={VPIPProgressColor}
          backgroundColor={'transparent'}
          cornerRadius={0}
        />
      </View>
      <View style={styles.ProgressDataContainer}>{children}</View>
    </View>
  )
}

export const StackedProgress = (props) => {
  const {
    inactiveProgressColor,
    WTSDProgressColor,
    WSDProgressColor,
    WTSDProgress,
    WSDProgress,
    style
  } = props
  const data = [
    {
      WTSD: WTSDProgress,
      WSD: WSDProgress,
      inactive: 100 - WTSDProgress
    }
  ]

  const colors = [WTSDProgressColor, WSDProgressColor, inactiveProgressColor]
  const keys = ['WTSD', 'WSD', 'inactive']

  return (
    <StackedBarChart
      style={style}
      keys={keys}
      colors={colors}
      data={data}
      horizontal={true}
      showGrid={false}
    />
  )
}

export const HorizontalPropgress = (props) => {
  const {
    inactiveProgressColor,
    progressColor,
    progress,
    style
  } = props
  const data = [
    {
      progress: progress,
      inactive: (100 - progress)
    }
  ]

  const colors = [progressColor, inactiveProgressColor]
  const keys = ['progress', 'inactive']

  return (
    <StackedBarChart
      style={style}
      keys={keys}
      colors={colors}
      data={data}
      horizontal={true}
      showGrid={false}
    />
  )
}
