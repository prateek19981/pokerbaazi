import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

import { CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import { getDateDiffInMilliseconds } from '@utils'

import { getImage } from '@assets'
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
    timeStr: `${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`,
  }
}

type RewardsResetTimerProps = {
  screenName: string
  rewardEndsAt: string
  titleText?: string
  titleStyle?: any
  timerEndsCallback: FunctionType
}

export const RewardsResetTimer = observer((props: RewardsResetTimerProps) => {
  const { rewardEndsAt, titleText = '', titleStyle, timerEndsCallback, screenName } = props
  const { colors } = useTheme()
  const isFocused = useIsFocused()

  const store = useStores()
  const { startTimer, stopTimer, timerValue } = store.TimerStore
  const [endTimeObj, setEndTimeObj] = useState(getFormatedTime(rewardEndsAt || ''))
  const timerAboutToExpired = endTimeObj.totalSecondsRemaining < 3600
  const styles = makeStyles(colors, timerAboutToExpired)

  useEffect(() => {
    startTimer(`reward-timer-${screenName}`)
    return () => {
      stopTimer(`reward-timer-${screenName}`) }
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
      <CustomView style={styles.RowCenter} testID={'OFC_REWARDS_RESET_TIMER'} >
        {timerAboutToExpired ? <CustomImage source={getImage('red_clock')} style={styles.TimerImage} /> : <CustomImage source={getImage('stopwatch')} style={styles.TimerImage} />}
        <CustomText style={[styles.TimerContent, titleStyle]}>
          {timerAboutToExpired ? 'Rewards expiring in' : titleText || 'Reward resets in' }
        </CustomText>
        <CustomText style={[styles.TimerText, titleStyle]}>{endTimeObj.timeStr}</CustomText>
      </CustomView>
    </View>
  )
})
