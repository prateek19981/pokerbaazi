import { CustomFastText } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import React, { memo, useEffect, useMemo, useRef, useState } from 'react'
import { TextStyle, View } from 'react-native'
import { getRemainingTime } from '../../utils/helper'

import { makeStyles } from './starts-in.styles'

interface IStartsInComponentProps {
  tourneyStartTime: string | number
  tourneyEndTime: string | number
  regStartTime: string | number
  lateRegEndTime: number
  status: TOURNEY_LIST_STATUS
  isTourneyOnBreak: boolean
  color: string
  resumeTimestamp?: number
}

export const StartsInComponentNGE = memo((props: IStartsInComponentProps) => {
  const { tourneyStartTime, tourneyEndTime, regStartTime, status, isTourneyOnBreak, color, resumeTimestamp = 0 } = props

  const lateRegEndTime = props.lateRegEndTime > Date.now() ? Math.floor((props.lateRegEndTime - Date.now()) / 1000) : 0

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

  useEffect(
    () => (): void => {
      resetCountdownInterval()
    },
    []
  )

  const { remainsDays, remainsHours, remainsMinutes, remainsSeconds } = getRemainingTime(
    status,
    lateRegDisplayValue,
    tourneyStartTime,
    tourneyEndTime,
    regStartTime,
    resumeTimestamp
  )
  const displayLabels: string[] = remainsSeconds >= 0 ? ['H', 'M', 'S'] : ['D', 'H', 'M']

  const displayValues: number[] =
    remainsSeconds >= 0 ? [remainsHours, remainsMinutes, remainsSeconds] : [remainsDays, remainsHours, remainsMinutes]

  const NumberText: TextStyle = useMemo(() => ({
    ...styles.NumberText,
    color
  } as TextStyle), [color])

  return (
    <View testID={'games-lobby-tournaments-details-time-starts-in'} style={styles.Container}>
      {displayValues[0] > 0
        ? (
          <CustomFastText style={NumberText}>
            {displayValues[0]}
            <CustomFastText style={[NumberText, styles.LabelText]}>{`${displayLabels[0]} `}</CustomFastText>
          </CustomFastText>
        )
        : null}
      {displayValues[1] > 0
        ? (
          <CustomFastText style={NumberText}>
            {displayValues[1]}
            <CustomFastText style={[NumberText, styles.LabelText]}>{`${displayLabels[1]} `}</CustomFastText>
          </CustomFastText>
        )
        : null}
      <CustomFastText style={NumberText}>
        {displayValues[2]}
        <CustomFastText style={[NumberText, styles.LabelText]}>{`${displayLabels[2]} `}</CustomFastText>
      </CustomFastText>
    </View>
  )
})
