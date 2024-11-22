import { CustomImage, CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { makeStyles } from './re-kyc-timer.style'
import { getImage } from '@assets'
import { RE_KYC_STATUS } from '@constants'

interface IReKycTimer {
  screenId?: string
  expiryDate: string
  textStyle: ObjectType
  clockStyle?: ObjectType
  backgroundStyle?: ObjectType
  isKycScreen?: boolean
}

export const ReKycTimer = observer((props: IReKycTimer) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { expiryDate, screenId = 'RgTimer', textStyle, clockStyle = {}, backgroundStyle = {}, isKycScreen = false} = props
  const rootStore = useStores()
  const { startTimer, stopTimer, timerValue } = rootStore.TimerStore
  const { updateReKycStatus, reKycStatus } = rootStore.UserStore
  const [Timer, setTimer] = useState('')
  const [isClockVisible, setIsClockVisible] = useState(false)

  useEffect(() => {
    startTimer(screenId)
    return (): void => {
      stopTimer(screenId)
    }
  }, [screenId, startTimer, stopTimer])

  useEffect(() => {
    if (expiryDate) {
      const txnDate = new Date(expiryDate)
      txnDate.setHours(0, 0, 0, 0)
      txnDate.setDate(txnDate.getDate() + 1)
      const curTime = Date.now()
      const timer = txnDate.getTime() - curTime
      const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
      if (totalSecondsRemaining > 0) {
        const days = Math.ceil(totalSecondsRemaining / 86400) // 3600 * 24
        if (days <= 10 && reKycStatus === RE_KYC_STATUS.GRACE) updateReKycStatus()
        let time = ''
        if (days > 1) {
          time = `${String(days)} ${isKycScreen ? 'days' : 'Days'}`
        } else {
          setIsClockVisible(true)
          if (reKycStatus != RE_KYC_STATUS.URGENT) updateReKycStatus()
          const hours = Math.floor(totalSecondsRemaining / 3600)
          const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
          time = `${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m`
        }

        setTimer(time)
      } else {
        setTimer('')
        updateReKycStatus()
      }
    } else {
      setTimer('')
    }
  }, [timerValue])

  return (
    <>
      {!!Timer && (
        <CustomView style={[styles.Row, isClockVisible && backgroundStyle]}>
          {isClockVisible && <CustomImage source={getImage('image_red_clock')} style={[styles.DefaultClock, clockStyle]} />}
          <CustomText style={[styles.TimerText, textStyle]}>{Timer}</CustomText>
        </CustomView>
      )}
    </>
  )
})
