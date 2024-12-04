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
}

export const StartsInComponentOGE = memo((props: IStartsInComponentProps) => {
  const { tourneyStartTime, tourneyEndTime, regStartTime, lateRegEndTime, status } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { remainsDays, remainsHours, remainsMinutes } = getRemainingTime(
    status,
    lateRegEndTime * 60,
    tourneyStartTime,
    tourneyEndTime,
    regStartTime,
    false
  )

  return (
    <View testID={'games-lobby-tournaments-details-time-starts-in'} style={styles.RowContainer}>
      <View style={styles.TimeItem}>
        <CustomFastText style={styles.TimeDaysText}>{getInFormat(remainsDays)}</CustomFastText>
        <CustomFastText style={styles.TimeName}>DAYS</CustomFastText>
      </View>
      <View style={styles.TimeItem}>
        <CustomFastText style={styles.TimeHourText}>{getInFormat(remainsHours)}</CustomFastText>
        <CustomFastText style={styles.TimeName}>HOURS</CustomFastText>
      </View>
      <View style={styles.TimeItem}>
        <CustomFastText style={styles.TimeMinutesText}>{getInFormat(remainsMinutes)}</CustomFastText>
        <CustomFastText style={styles.TimeName}>MINUTES</CustomFastText>
      </View>
    </View>
  )
})

export const StartsInComponentNGE = memo((props: IStartsInComponentProps) => {
  const { tourneyStartTime, tourneyEndTime, regStartTime, status } = props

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
    if (![TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status) && lateRegEndTime > 0) {
      resetCountdownInterval()
      setLateRegDisplayValue(lateRegEndTime)
      countdownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
    }
  }, [lateRegEndTime, status])

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  const { remainsDays, remainsHours, remainsMinutes, remainsSeconds } = getRemainingTime(
    status,
    lateRegDisplayValue,
    tourneyStartTime,
    tourneyEndTime,
    regStartTime,
    true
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
