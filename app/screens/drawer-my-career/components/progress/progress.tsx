import { StyleSheet, View } from 'react-native'
import React from 'react'
import { styles } from './progress.styles'
import { Device } from '@utils'
import { CustomSvgCharts, RNProgress } from '@components'

export const CircleProgress = (props) => {
  const { VPIPProgressColor, PFRProgressColor, vpip, pfr, children } = props
  return (
    <View>
      <CustomSvgCharts.ProgressCircle
        startAngle={Math.PI * -0.75}
        endAngle={Math.PI * 0.75}
        strokeWidth={7}
        style={styles.CircleProgressContainer}
        progress={vpip / 100}
        progressColor={PFRProgressColor}
        cornerRadius={0}
      />
      <View style={StyleSheet.absoluteFill}>
        <CustomSvgCharts.ProgressCircle
          startAngle={Math.PI * -0.75}
          endAngle={Math.PI * 0.75}
          strokeWidth={7}
          style={styles.CircleProgressContainer}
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
  const { inactiveProgressColor, WTSDProgressColor, WSDProgressColor, WTSDProgress, WSDProgress } = props

  const progressWidth = Device.horizontalScale(325)
  const wtsd = WTSDProgress / 100
  const wsd = WSDProgress * (WTSDProgress / 100) * progressWidth / 100

  return (
    <View>
      <RNProgress.Bar
        progress={wtsd}
        color={WTSDProgressColor}
        borderColor={inactiveProgressColor}
        unfilledColor={inactiveProgressColor}
        width={progressWidth}
        height={7}
      />
      <View style={styles.OverlappedProgressView}>
        <RNProgress.Bar
          progress={1}
          color={WSDProgressColor}
          width={wsd}
          height={5}
        />
      </View>
    </View>
  )
}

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
      inactive: (100 - progress)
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
    />
  )
}

const BAR_WIDTH  = 87

export   const ProgressBar = ({ progress = 0, barWidth = BAR_WIDTH , containerStyle }) => (
  <View style={containerStyle ? containerStyle : {}}>
    <View style={[
      styles.EmptyProgress,
      { width: BAR_WIDTH}
    ]} />
    <View style={[
      styles.ProgressContainer,
      { width: progress ? (progress * 100) / BAR_WIDTH : 0 }
    ]} />
  </View>
)
