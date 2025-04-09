import { CustomFastText, CustomImage } from '@components'
import { getTourneyLateRegBlindsTimeFormatted } from '@utils'
import React, { memo, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { styles } from './tourney-header.styles'
import { getImage } from '@assets'

interface ILateRegComponentProps {
  lateRegAvailable: boolean
  lateRegEndTime: number
  isTourneyOnBreak: boolean
}

export const LateRegComponentNGE = memo((props: ILateRegComponentProps) => {
  const { lateRegAvailable, isTourneyOnBreak } = props
  const lateRegEndTime = useMemo(() => props.lateRegEndTime > Date.now()
    ? Math.floor((props.lateRegEndTime - Date.now()) / 1000)
    : 0, [props.lateRegEndTime])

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
    resetCountdownInterval()
    if (lateRegEndTime > 0) {
      setLateRegDisplayValue(lateRegEndTime)
      if (!isTourneyOnBreak) {
        countdownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
      }
    } else {
      setLateRegDisplayValue(0)
    }
  }, [lateRegEndTime, isTourneyOnBreak])

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  if (!lateRegAvailable || !lateRegDisplayValue) {
    return null
  }

  return (
    <View style={styles.LateRegEndsInContainer}>
      <CustomImage source={getImage('image_clock_icon')} style={styles.ClockImage} />
      <CustomFastText style={styles.LateRegEndsInText}>
        {'Ends in '}
        <CustomFastText style={[styles.LateRegEndsInText, styles.LateRegEndsInValueText]}>{getTourneyLateRegBlindsTimeFormatted(lateRegDisplayValue)}</CustomFastText>
      </CustomFastText>
    </View>
  )
})
