import { CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { makeStyles } from './pre-timer.styles.ts'

interface IRgTimer {
  screenId: string
  cooldownDate: string
  timerEndHandler: FunctionType
}

const defaultState = {
  days: '00',
  hours: '00',
  minutes: '00',
  seconds: '00'
}

const dateUnitsMap = {
  days: 'D',
  hours: 'H',
  minutes: 'M',
  seconds: 'S'
}

export const PreTimer = observer((props: IRgTimer) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { cooldownDate, screenId = 'PreTimer', timerEndHandler } = props
  const rootStore = useStores()
  const { startTimer, stopTimer, timerValue } = rootStore.TimerStore

  const [preTimerState, setPreTimerState] = useState(defaultState)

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
        const days = Math.floor(totalSecondsRemaining / 86400) // 3600 * 24
        const hours = Math.floor((totalSecondsRemaining / 3600) % 24)
        const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
        const seconds = Math.floor(totalSecondsRemaining % 60)
        setPreTimerState({
          days: String(days).padStart(2, '0'),
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0'),
          seconds: String(seconds).padStart(2, '0')
        })
      } else {
        setPreTimerState(defaultState)
        timerEndHandler()
      }
    } else {
      setPreTimerState(defaultState)
    }
  }, [timerValue])

  const dateKeys = Object.keys(preTimerState)
  const renderContent = (): React.JSX.Element[] =>
    dateKeys.map((key, index) => (
      <CustomView style={styles.StartsInValueBox} key={index}>
        <CustomText style={styles.StartsInValueText}>{preTimerState[key]}</CustomText>
        <CustomText style={styles.StartsInUnitText}>{dateUnitsMap[key]}</CustomText>
      </CustomView>
    ))

  return <>{renderContent()}</>
})
