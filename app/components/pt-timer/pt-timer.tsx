import { CustomText } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useMemo, useState } from 'react'
import { makeStyles } from './pt-timer.styles'
import { TextStyle } from 'react-native'
import { getDateDiffInMilliseconds } from '@services'

interface IPtTimer {
  screenId: string
  cooldownDate: string
  timerEndHandler: FunctionType
  timerTextStyle?: TextStyle
  fromDate: string
}

export const PtTimer = observer((props: IPtTimer) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { cooldownDate, timerEndHandler, screenId = 'PtTimer', timerTextStyle = {}, fromDate } = props
  const rootStore = useStores()
  const { startTimer, stopTimer, timerValue } = rootStore.TimerStore
  const [ptTimer, setPtTimer] = useState('')
  const [timerStyle, setTimerStyle] = useState({})

  const totalTimeDuration = useMemo(() => getDateDiffInMilliseconds(fromDate, cooldownDate), [fromDate, cooldownDate])

  useEffect(() => {
    startTimer(screenId)
    return (): void => stopTimer(screenId)
  }, [screenId, startTimer, stopTimer])

  useEffect(() => {
    if (cooldownDate) {
      const txnDate = new Date(cooldownDate)
      const curTime = Date.now()
      const timer = txnDate.getTime() - curTime
      const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
      if (totalSecondsRemaining > 0) {
        const days = Math.ceil(totalSecondsRemaining / 86400) // 3600 * 24
        let time = ''

        const remainingTimePercentage = (totalSecondsRemaining * 1000 * 100) / totalTimeDuration
        if (remainingTimePercentage < 25) setTimerStyle(styles.RedText)
        else if (remainingTimePercentage < 50) setTimerStyle(styles.OrangeText)
        else setTimerStyle({})

        if (days > 1) {
          time = `${String(days)} Days`
        } else {
          const hours = Math.floor(totalSecondsRemaining / 3600)
          const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
          const seconds = totalSecondsRemaining < 60 ? totalSecondsRemaining : ''
          time = `${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m${seconds ? ' : ' + String(seconds).padStart(2, '0') + 's' : ''}`
        }

        setPtTimer(time)
      } else {
        setPtTimer('')
        timerEndHandler()
      }
    } else {
      setPtTimer('')
    }
  }, [timerValue])

  return <>{!!ptTimer && <CustomText style={[styles.TimerText, timerStyle, timerTextStyle]}>{ptTimer}</CustomText>}</>
})
