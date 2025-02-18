import { CustomFastText } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import React, { memo, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { getInFormat, getRemainingTime } from '../../utils/helper'

import { makeStyles } from './details.styles'

interface IStartsInComponentProps {
  tourneyStartTime: string | number
  tourneyEndTime: string | number
  regStartTime: string | number
  lateRegEndTime: number
  status: TOURNEY_LIST_STATUS
  isTourneyOnBreak: boolean
}

export const StartsInComponentNGE = memo((props: IStartsInComponentProps) => {
  const { tourneyStartTime, tourneyEndTime, regStartTime, status, isTourneyOnBreak } = props

  const lateRegEndTime = props.lateRegEndTime > Date.now()
    ? Math.floor((props.lateRegEndTime - Date.now()) / 1000)
    : 0

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [lateRegDisplayValue, setLateRegDisplayValue] = useState<number>(lateRegEndTime || 0)
  const countdownIntervalRef = useRef<Timeout>(null)

  const reduceNextLevelValue = useRef(() => {
    setLateRegDisplayValue((prevState: number) => (prevState > 0 ? prevState - 1 : 0))
  }).current

  const resetCountdownInterval = useRef(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current)
    }
  }).current

  useEffect(() => {
    if (![TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status) && lateRegEndTime > 0 && !isTourneyOnBreak) {
      resetCountdownInterval()
      setLateRegDisplayValue(lateRegEndTime)
      countdownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
    }
  }, [lateRegEndTime, reduceNextLevelValue, resetCountdownInterval, status])

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  const { remainsDays, remainsHours, remainsMinutes, remainsSeconds } = getRemainingTime(
    status,
    lateRegDisplayValue,
    tourneyStartTime,
    tourneyEndTime,
    regStartTime
  )
  const displayLabels: string[] = remainsSeconds >= 0
    ? ['HOURS', 'MINUTES', 'SECONDS']
    : ['DAYS', 'HOURS', 'MINUTES']

  const displayValues: number[] = remainsSeconds >= 0
    ? [remainsHours, remainsMinutes, remainsSeconds]
    : [remainsDays, remainsHours, remainsMinutes]

  return (
    <View testID={'games-lobby-tournaments-details-time-starts-in'} style={styles.RowContainer}>
      <View style={styles.TimeItem}>
        <CustomFastText style={styles.TimeDaysText}>{getInFormat(displayValues[0])}</CustomFastText>
        <CustomFastText style={styles.TimeName}>{displayLabels[0]}</CustomFastText>
      </View>
      <View style={styles.TimeItem}>
        <CustomFastText style={styles.TimeHourText}>{getInFormat(displayValues[1])}</CustomFastText>
        <CustomFastText style={styles.TimeName}>{displayLabels[1]}</CustomFastText>
      </View>
      <View style={styles.TimeItem}>
        <CustomFastText style={styles.TimeMinutesText}>{getInFormat(displayValues[2])}</CustomFastText>
        <CustomFastText style={styles.TimeName}>{displayLabels[2]}</CustomFastText>
      </View>
    </View>
  )
})
