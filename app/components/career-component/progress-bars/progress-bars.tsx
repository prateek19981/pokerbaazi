import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { makeStyles } from './progress-bars.styles'
import { Device } from '@utils'
import { CustomSvgCharts } from '../../custom-svg-charts'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { RNProgress } from '../../rn-progress'
import { Icon, useTheme } from '@theme'
import {
  CareerProgressBarProps,
  CircleProgressLabelValueProps,
  CircleProgressProps,
  HorizontalProgressProps,
  InfoIconTextWrapperProps,
  StackedProgressProps,
} from './progress-bars.props'

export const CircleProgress: React.FunctionComponent<CircleProgressProps> = (
  props,
) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { VPIPProgressColor, PFRProgressColor, vpip, pfr, children } = props
  return (
    <View>
      <CustomSvgCharts.ProgressCircle
        startAngle={Math.PI * -0.5}
        endAngle={Math.PI * 0.5}
        strokeWidth={10}
        style={styles.CircleProgressContainer}
        progress={vpip / 100}
        progressColor={PFRProgressColor}
        cornerRadius={0}
        backgroundColor={isDark ? colors.palette.black08 : colors.palette.whiteEA}
      />
      <View style={StyleSheet.absoluteFill}>
        <CustomSvgCharts.ProgressCircle
          startAngle={Math.PI * -0.5}
          endAngle={Math.PI * 0.5}
          strokeWidth={10}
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

export const InfoIconTextWrapper: React.FunctionComponent<InfoIconTextWrapperProps> = (
  props,
) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { text, textStyle, onPress, infoIconColor = colors.palette.blue67, align = 'right', infoIconSize = 9 } = props

  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.CenteredRow}>
      {align === 'left' && <Icon name={'info-icon-big'} color={infoIconColor} size={infoIconSize} />}
      <Text numberOfLines={1} style={textStyle}>{text}</Text>
      {align === 'right' && <Icon name={'info-icon-big'} color={infoIconColor} size={infoIconSize} />}
    </CustomTouchableOpacity>
  )
}

export const CircleProgressLabelValue: React.FunctionComponent<CircleProgressLabelValueProps> = (
  props,
) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onPress, value, label, infoIconColor, color } = props
  return (
    <View style={styles.CircleProgressInfoContainer}>
      <View style={styles.CircleProgressLabelContainer}>
        <View style={[styles.CircleProgressIndicator, { backgroundColor: color }]}/>
        <InfoIconTextWrapper
          text={label}
          textStyle={styles.CircleProgressUpperTitle}
          onPress={onPress}
          infoIconColor={infoIconColor}
          infoIconSize={12}
        />
      </View>
      <Text style={styles.CircleProgressUpperText}>{value}%</Text>
    </View>
  )
}

export const StackedProgress: React.FunctionComponent<StackedProgressProps> = (
  props,
) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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

export const HorizontalProgress: React.FunctionComponent<HorizontalProgressProps> = (
  props,
) => {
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

export const CareerProgressBar: React.FunctionComponent<CareerProgressBarProps> = (
  props,
) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    progress = 0,
    barWidth = 87,
    containerStyle
  } = props

  return (
    <View style={containerStyle || {}}>
      <View style={[
        styles.EmptyProgress,
        { width: barWidth }
      ]} />
      <View style={[
        styles.ProgressContainer,
        { width: progress ? (progress * 100) / barWidth : 0 }
      ]} />
    </View>
  )
}
