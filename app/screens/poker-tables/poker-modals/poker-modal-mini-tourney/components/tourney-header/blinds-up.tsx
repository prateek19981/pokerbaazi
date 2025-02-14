import { CustomFastText } from '@components'
import React, { memo } from 'react'
import { styles } from './tourney-header.styles'

interface IBlindsUpComponentProps {
  nextLevelIn: number
  isFinished: boolean
  isTourneyOnBreak: boolean
}

export const BlindsUpComponentOGE = memo((props: IBlindsUpComponentProps) => {
  const { nextLevelIn, isFinished } = props

  const nextLevelInValue = !isFinished && nextLevelIn > 0 ? `${nextLevelIn}m` : '-'

  return <CustomFastText style={[styles.Contents, styles.BlindsUpText]}>{nextLevelInValue}</CustomFastText>
})
