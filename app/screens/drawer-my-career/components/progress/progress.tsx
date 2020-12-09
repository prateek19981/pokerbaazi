import { StyleSheet, View } from 'react-native'
import React from 'react'
import { ProgressCircle, StackedBarChart } from 'react-native-svg-charts'
import { styles } from './progress.styles'
import { colors } from '@theme'

export const CircleProgress = (props) => {
  const { VPIPProgressColor, PFRProgressColor, children } = props
  const pfr = 0.4
  const vpip = 0.20
  const start = -75 + (pfr * 1.5)
  return (
    <View>
      <ProgressCircle
        startAngle={Math.PI * -0.75}
        endAngle={Math.PI * 0.75}
        strokeWidth={7}
        style={styles.CicleProgressContainer}
        progress={pfr}
        progressColor={PFRProgressColor}
        cornerRadius={0}
      >
        {children}
      </ProgressCircle>
      <View style={StyleSheet.absoluteFill}>
        <ProgressCircle
          startAngle={Math.PI * start}
          endAngle={Math.PI * 0.75}
          strokeWidth={7}
          style={styles.CicleProgressContainer}
          progress={vpip}
          progressColor={VPIPProgressColor}
          backgroundColor={'transparent'}
          cornerRadius={0}
        />
      </View>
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
    inactiveProgress,
    style
  } = props
  const data = [
    {
      WTSD: WTSDProgress,
      WSD: WSDProgress,
      total: inactiveProgress
    }
  ]

  const colors = [WTSDProgressColor, WSDProgressColor, inactiveProgressColor]
  const keys = ['WTSD', 'WSD', 'total']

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
    inactiveProgress,
    style
  } = props
  const data = [
    {
      progress: progress,
      total: inactiveProgress
    }
  ]

  const colors = [progressColor, inactiveProgressColor]
  const keys = ['progress', 'total']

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
