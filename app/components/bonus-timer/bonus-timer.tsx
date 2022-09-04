import { secondsToDhms } from '@utils'
import React, { useEffect, useState } from 'react'

import { CustomText } from '../custom-native-components'

import { styles } from './bonus-timer.styles'

interface Props {
  timer: number,
}

export const BonusTimer = (props: Props) => {
  const { timer } = props
  const [timerValue, setTimerValue] = useState(0)

  useEffect(() => {
    setTimerValue(timer)
  }, [timer])

  useEffect(() => {
    let timerInterval
    if (timerValue > 0) {
      timerInterval = setTimeout(() => {
        setTimerValue(timerValue - 1)
      }, 1000)
    }
    return () => {
      clearTimeout(timerInterval)
    }
  }, [timerValue])

  return (
    <CustomText style={styles.TimerText}>{secondsToDhms(timerValue)}</CustomText>
  )
}
