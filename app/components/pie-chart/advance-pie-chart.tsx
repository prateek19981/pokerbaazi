import React, { useRef } from 'react'
import { View } from 'react-native'
import { VictoryPie } from 'victory-native'

import { PieChartProps } from './pie-chart.props'
import { styles } from './pie-chart.styles'

export const AdvancePieChart: React.FunctionComponent<PieChartProps> = (props) => {
  const {
    radius = 70,
    strokeWidth = 10,
    zoomFactor = 20,
    segmentPercents = [],
    segmentColors = [],
    containerStyle,
  } = props

  const height = useRef((radius + strokeWidth) * 2).current
  const width = useRef((radius + strokeWidth) * 2).current

  let total = 0

  const chartData = segmentPercents.map(item => {
    total += Number(item)
    return { label: ' ', y: Number(item) }
  })
  console.log(total, segmentPercents)
  return (
    <View style={[styles.Container, containerStyle, { height, width }]}>
      <VictoryPie
        data={chartData}
        radius={({ datum }) => radius + (zoomFactor * (datum.y / total)) }
        innerRadius={radius - strokeWidth}
        colorScale={segmentColors}
      />
    </View>
  )
}
