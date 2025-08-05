import { PSLTournamentStatus, useStores } from '@models'
import { FC, useEffect, useMemo, useRef, useState } from 'react'
import { getRemainingTime } from '../psl-widget/helpers'
import { CustomFastText, CustomView } from '@components'
import { styles } from './psl-time-label.styles'
import { TextStyle } from 'react-native'
import { useIsFocused } from '@react-navigation/core'

interface IPSLTimeLabel {
  startTimeStamp: number
  lateRegEndsTimeStamp: number
  status: PSLTournamentStatus
  color: string
  onTimerFinish?: () => void
  timeTextStyle?: TextStyle
  timeLabelStyle?: TextStyle
  inFocus?: boolean
}

type GetTimestamp = {
  startTime: number
  lateRegEndTime: number
}

const getTimestamp = (startTimeStamp: number, lateRegEndsTimeStamp: number): GetTimestamp => {
  const lateRegEndTime = lateRegEndsTimeStamp > Date.now() ? Math.floor((lateRegEndsTimeStamp - Date.now()) / 1000) : 0
  const startTime = startTimeStamp > Date.now() ? Math.floor((startTimeStamp - Date.now()) / 1000) : 0
  return { startTime, lateRegEndTime }
}

export const PSLTimeLabel: FC<IPSLTimeLabel> = ({
  startTimeStamp,
  lateRegEndsTimeStamp,
  status,
  color,
  onTimerFinish,
  timeTextStyle,
  timeLabelStyle,
  inFocus = true
}) => {
  const { PSLStore } = useStores()
  const isNavScreenFocus = useIsFocused()
  const { startTime, lateRegEndTime } = getTimestamp(startTimeStamp, lateRegEndsTimeStamp)

  const countDownIntervalRef = useRef<Timeout>()
  const secondsCountDownIntervalRef = useRef<Timeout>()
  const [timeDisplayValue, setTimeDisplayValue] = useState<number>(startTime || lateRegEndTime || 0)

  const reduceNextLevelValue = useRef((time: number = 1) => {
    setTimeDisplayValue((prevState: number) => (prevState > 0 ? prevState - time : 0))
  }).current

  const resetSecondsCountdownInterval = useRef(() => {
    if (secondsCountDownIntervalRef.current) {
      clearInterval(secondsCountDownIntervalRef.current)
    }
  }).current

  const resetCountdownInterval = useRef(() => {
    if (countDownIntervalRef.current) {
      clearInterval(countDownIntervalRef.current)
    }
  }).current

  useEffect(() => {
    if (inFocus && isNavScreenFocus) {
      const { startTime, lateRegEndTime } = getTimestamp(startTimeStamp, lateRegEndsTimeStamp)
      setTimeDisplayValue(startTime || lateRegEndTime || 0)
      if (status === 'LATE_REG' && lateRegEndTime > 0) {
        resetSecondsCountdownInterval()
        setTimeDisplayValue(lateRegEndTime)
        secondsCountDownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
      } else if (['REGISTERING', 'ANNOUNCED'].includes(status) && startTime > 0) {
        resetCountdownInterval()
        setTimeDisplayValue(startTime)
        countDownIntervalRef.current = setInterval(() => reduceNextLevelValue(60), 60 * 1000)
      }
    } else {
      resetCountdownInterval()
      resetSecondsCountdownInterval()
    }
    return (): void => {
      resetCountdownInterval()
      resetSecondsCountdownInterval()
    }
  }, [status, lateRegEndsTimeStamp, startTimeStamp, inFocus, isNavScreenFocus])

  const { remainsDays, remainsHours, remainsMinutes, remainsSeconds } = getRemainingTime(status, timeDisplayValue)

  const displayLabels: string[] = remainsSeconds >= 0 ? ['H', 'M', 'S'] : ['D', 'H', 'M']
  const displayValues: number[] =
    remainsSeconds >= 0 ? [remainsHours, remainsMinutes, remainsSeconds] : [remainsDays, remainsHours, remainsMinutes]

  const { PrimaryTextStyle, LabelTextStyle } = useMemo(() => {
    const PrimaryTextStyle = {
      ...styles.TimeText,
      ...timeTextStyle,
      color
    } as TextStyle
    const LabelTextStyle = {
      ...styles.LabelText,
      ...timeLabelStyle,
      color
    } as TextStyle

    return { PrimaryTextStyle, LabelTextStyle }
  }, [color, timeTextStyle, timeLabelStyle])

  const refreshStatus = async (): Promise<void> => {
    onTimerFinish?.()
    resetSecondsCountdownInterval()
    resetCountdownInterval()
    await PSLStore.getPSLData()
  }

  // RE-FETCH TIME DURATION
  useEffect(() => {
    let timerCleanup
    if (remainsDays + remainsHours + remainsMinutes <= 0) {
      if (status === 'LATE_REG' && remainsSeconds <= 0) {
        refreshStatus()
      } else {
        timerCleanup = setTimeout(refreshStatus, 60 * 1000)
      }
    }
    return () => {
      if (timerCleanup) {
        clearTimeout(timerCleanup)
      }
    }
  }, [])

  return (
    <CustomView style={styles.ItemContainer}>
      {displayValues[0] > 0 ? (
        <CustomFastText style={PrimaryTextStyle}>
          {displayValues[0]}
          <CustomFastText style={LabelTextStyle}>{`${displayLabels[0]} `}</CustomFastText>
        </CustomFastText>
      ) : null}
      {displayValues[1] > 0 ? (
        <CustomFastText style={PrimaryTextStyle}>
          {displayValues[1]}
          <CustomFastText style={LabelTextStyle}>{`${displayLabels[1]} `}</CustomFastText>
        </CustomFastText>
      ) : null}
      {!(displayValues[0] && displayValues[1]) ? (
        <CustomFastText style={PrimaryTextStyle}>
          {displayValues[2]}
          <CustomFastText style={LabelTextStyle}>{`${displayLabels[2]} `}</CustomFastText>
        </CustomFastText>
      ) : null}
    </CustomView>
  )
}
