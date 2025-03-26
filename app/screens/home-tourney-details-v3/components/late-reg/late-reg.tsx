import { CustomFastText } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { fonts, useTheme } from '@theme'
import { getTourneyLateRegBlindsTimeFormatted } from '@utils'
import React, { memo, useEffect, useMemo, useRef, useState } from 'react'
import { StyleSheet, TextStyle } from 'react-native'

interface ILateRegComponentProps {
  lateRegAvailable: boolean
  lateRegEndTime: number
  status: TOURNEY_LIST_STATUS
  isTourneyOnBreak: boolean
  tourneyStartTime: number
}

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  TextParagraph: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.semibold
  } as TextStyle

})

export const LateRegComponentNGE = memo((props: ILateRegComponentProps) => {
  const { lateRegAvailable, status, isTourneyOnBreak, tourneyStartTime } = props
  const lateRegEndTime = useMemo(() => {
    if ([TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status)) {
      return props.lateRegEndTime > tourneyStartTime
        ? Math.floor((props.lateRegEndTime - tourneyStartTime) / 1000)
        : 0
    } else {
      return props.lateRegEndTime > Date.now()
        ? Math.floor((props.lateRegEndTime - Date.now()) / 1000)
        : 0
    }
  }, [props.lateRegEndTime, status, tourneyStartTime])

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const countdownIntervalRef = useRef<Timeout>(null)
  const [lateRegDisplayValue, setLateRegDisplayValue] = useState<number>(
    (!lateRegAvailable || lateRegEndTime === null || lateRegEndTime < 0)
      ? -1
      : lateRegEndTime
  )

  const lateRegValue: string = useMemo(() => lateRegDisplayValue <= 0
    ? [TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status) ? 'NA' : 'Closed'
    : getTourneyLateRegBlindsTimeFormatted(lateRegDisplayValue), [lateRegDisplayValue, status])

  const reduceNextLevelValue = useRef(() => {
    setLateRegDisplayValue((prevState: number) => (prevState > 0 ? prevState - 1 : 0))
  }).current

  const resetCountdownInterval = useRef(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current)
    }
  }).current

  useEffect(() => {
    resetCountdownInterval()
    if (lateRegEndTime != null && lateRegEndTime > 0) {
      setLateRegDisplayValue(lateRegEndTime)
      if (![TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status) && !isTourneyOnBreak) {
        countdownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
      }
    } else {
      setLateRegDisplayValue(-1)
    }
  }, [lateRegEndTime, status, isTourneyOnBreak, resetCountdownInterval, reduceNextLevelValue])

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  return <CustomFastText style={styles.TextParagraph}>{lateRegValue}</CustomFastText>
})
