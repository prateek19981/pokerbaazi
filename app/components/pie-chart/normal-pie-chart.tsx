import React, { useRef } from 'react'
import { View } from 'react-native'

import { CustomText } from '@components'
import { CustomSvg } from '@utils'
import { colors } from '@theme'

import { PieChartProps } from './pie-chart.props'
import { styles } from './pie-chart.styles'

export const NormalPieChart: React.FunctionComponent<PieChartProps> = (props) => {
  const {
    radius = 70,
    strokeWidth = 10,
    segmentPercents = [],
    segmentColors = [],
    defaultColor = colors.palette.black46,
    fillColor = colors.palette.transparent,
    gaugeText,
    gaugeTextStyle,
    gaugeTextContainerStyle,
    containerStyle,
  } = props

  const height = useRef((radius + strokeWidth) * 2).current
  const width = useRef((radius + strokeWidth) * 2).current
  const pointsToPercentRatio = (radius * Math.PI * 2) / 100

  const offsetArray = [25]
  for (let i = 1; i < segmentPercents.length; i++) {
    offsetArray.push(offsetArray[i - 1] - segmentPercents[i - 1])
  }

  const renderPie = (item, index) => {
    if (item) {
      return (
        <CustomSvg.Circle
          key={`Pie-${index}`}
          cx={height / 2}
          cy={width / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill={fillColor}
          stroke={segmentColors[index]}
          strokeDasharray={`${item * pointsToPercentRatio} ${(100 - item) * pointsToPercentRatio}`}
          strokeDashoffset={offsetArray[index] * pointsToPercentRatio}
        />
      )
    }
    return null
  }
  return (
    <View style={[containerStyle, { height, width }]}>
      <CustomSvg.Svg width={width} height={height} style={containerStyle}>
        <CustomSvg.Circle
          cx={height / 2}
          cy={width / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill={fillColor}
          stroke={defaultColor}
        />
        {segmentPercents && segmentPercents.map(renderPie)}
        <View style={[styles.Gauge, gaugeTextContainerStyle]}>
          <CustomText style={[styles.GaugeText, gaugeTextStyle]}>{gaugeText}</CustomText>
        </View>
      </CustomSvg.Svg>
    </View>
  )
}
