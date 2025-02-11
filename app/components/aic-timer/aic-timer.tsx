import { CustomText } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { TextStyle } from 'react-native'
import { makeStyles } from './aic-timer.styles'

interface IAicTimer {
  screenId: string
  cooldownDate: string
  timerEndHandler: FunctionType
  timerTextStyle?: TextStyle
}

export const AicTimer = observer((props: IAicTimer) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { cooldownDate, timerEndHandler, screenId = 'AicTimer', timerTextStyle } = props
  const rootStore = useStores()
  const { startTimer, stopTimer, timerValue } = rootStore.TimerStore
  const [standardWithdrawTimer, setStandardWithdrawTimer] = useState('')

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
        if (days > 1) {
          time = `${String(days)} days`
        } else {
          const hours = Math.floor(totalSecondsRemaining / 3600)
          const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
          const seconds = hours < 1 ? Math.max(totalSecondsRemaining % 60, 0) : ''
          time = `${hours ? String(hours).padStart(2, '0') + 'h : ' : ''}${String(minutes).padStart(2, '0')}m${seconds ? ' : ' + String(seconds).padStart(2, '0') + 's' : ''}`
        }

        setStandardWithdrawTimer(time)
      } else {
        setStandardWithdrawTimer('')
        timerEndHandler()
      }
    } else {
      setStandardWithdrawTimer('')
    }
  }, [timerValue])

  return <>{!!standardWithdrawTimer && <CustomText style={[styles.TimerText, timerTextStyle]}>{standardWithdrawTimer}</CustomText>}</>
})
