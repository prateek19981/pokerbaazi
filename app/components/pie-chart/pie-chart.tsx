import React, { memo } from 'react'

import { Logger } from '@services'

import { AdvancePieChart } from './advance-pie-chart'
import { NormalPieChart } from './normal-pie-chart'

import { PieChartProps } from './pie-chart.props'

const PieChartWrapper = (props: PieChartProps) => {
  const { type = 'normal', segmentColors, segmentPercents } = props

  if (segmentColors.length !== segmentPercents.length) {
    Logger.warn(`Length of segmentColors(${segmentColors.length}) segmentPercents(${segmentPercents.length}) should be equal.`)
  }

  if (type === 'advance') {
    return <AdvancePieChart {...props} />
  } else {
    return <NormalPieChart {...props} />
  }
}

export const PieChart = memo(PieChartWrapper)
