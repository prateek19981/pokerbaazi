import React, { memo } from 'react'
import { RunMeterProps, RunMeterType } from './run-meter.props'
import { RunMeterCircular } from './run-meter-circular'

const RunMeterComponent = (props: RunMeterProps) => {
  const { type = RunMeterType.Circular } = props

  if (type === RunMeterType.Circular) {
    return <RunMeterCircular {...props} />
  } else {
    return null
  }
}

export const RunMeter = memo(RunMeterComponent)
