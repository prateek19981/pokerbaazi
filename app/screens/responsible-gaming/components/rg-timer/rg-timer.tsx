import { CustomText } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { makeStyles } from './rg-timer.styles'

interface IRgTimer {
  screenId: string
  cooldownDate: string
  timerEndHandler: FunctionType
}

const RgTimer = observer((props: IRgTimer) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { cooldownDate, timerEndHandler, screenId = 'RgTimer' } = props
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
          time = `${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m`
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

  return <>{!!standardWithdrawTimer && <CustomText style={styles.TimerText}>{standardWithdrawTimer}</CustomText>}</>
})

export default RgTimer
