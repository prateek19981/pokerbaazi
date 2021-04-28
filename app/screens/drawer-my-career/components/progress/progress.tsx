import { StyleSheet, View } from 'react-native'
import React from 'react'
import { ProgressCircle, StackedBarChart } from 'react-native-svg-charts'
import { styles } from './progress.styles'
import { colors } from '@theme'
import * as Progress from 'react-native-progress'
import { Device } from '../../../../utils/device'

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

  console.log('WTSDProgress', WTSDProgress)
  console.log('WSDProgress', WSDProgress)

  const progressWidth = Device.horizontalScale(325)
  const wtsd = WTSDProgress / 100
  const wsd = WSDProgress * (WTSDProgress / 100) * progressWidth / 100

  return (
    <View>
      <Progress.Bar
        progress={wtsd}
        color={WTSDProgressColor}
        borderColor={inactiveProgressColor}
        unfilledColor={inactiveProgressColor}
        width={progressWidth}
        height={7}
      />
      <View style={styles.OverlapedProgressView}>
        <Progress.Bar
          progress={1}
          color={WSDProgressColor}
          width={wsd}
          height={5}
        />
      </View>
    </View>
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
