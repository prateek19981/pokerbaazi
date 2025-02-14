import { CustomFastText } from '@components'
import React, { memo } from 'react'
import { styles } from './tourney-header.styles'

interface ILateRegComponentProps {
  lateRegAvailable: boolean
  lateRegEndTime: number
  isTourneyOnBreak: boolean
}

export const LateRegComponentOGE = memo((props: ILateRegComponentProps) => {
  const { lateRegAvailable, lateRegEndTime } = props

  if (!lateRegAvailable || !lateRegEndTime) {
    return null
  }

  return <CustomFastText style={[styles.Contents, styles.FS11]}>{`Ends in ${lateRegEndTime}m`}</CustomFastText>
})
