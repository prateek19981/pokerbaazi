import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

import { CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import { getDateDiffInMilliseconds } from '@utils'

import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { makeStyles } from './rewards-reset-timer.styles'

const getFormatedTime = (endTime) => {
  const totalSecondsRemaining = Math.max(getDateDiffInMilliseconds(Date.now(), endTime) / 1000, 0)
  const hours = Math.floor(totalSecondsRemaining / 3600)
  const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
  const seconds = Math.floor(totalSecondsRemaining % 60)
  return {
    totalSecondsRemaining,
    timeStr: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
  }
}

type RewardsResetTimerProps = {
  screenName: string
  rewardEndsAt: string
  timerEndsCallback: FunctionType
}

export const RewardsResetTimer = observer((props: RewardsResetTimerProps) => {
  const { rewardEndsAt, timerEndsCallback, screenName } = props
  const { colors } = useTheme()

  const store = useStores()
  const { startTimer, stopTimer, timerValue } = store.TimerStore
  const [endTimeObj, setEndTimeObj] = useState(getFormatedTime(rewardEndsAt || ''))
  const styles = makeStyles(colors)

  useEffect(() => {
    startTimer(`reward-timer-${screenName}`)
    return () => {
      stopTimer(`reward-timer-${screenName}`)
    }
  }, [])

  useEffect(() => {
    setEndTimeObj(getFormatedTime(rewardEndsAt || ''))
    if (endTimeObj.totalSecondsRemaining < 1) {
      timerEndsCallback()
      stopTimer(`reward-timer-${screenName}`)
    }
  }, [timerValue])
  return (
    <View style={styles.TimerContainer}>
      <CustomView style={styles.Row}>
        <CustomText style={styles.ResetText}>Rewards Reset in </CustomText>
        <CustomText style={styles.TimeText}>{endTimeObj.timeStr}</CustomText>
      </CustomView>
      <CustomText style={styles.LowerText}>Unlocked rewards gets auto redeemed on reset</CustomText>
    </View>
  )
})
