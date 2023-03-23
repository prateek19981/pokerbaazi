import React, { useEffect, useRef, useState, memo, useMemo } from 'react'
import { CustomText } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

// import { convertNumberToCommasKLC, DATE_FORMAT, getDateDifferenceWithInputFormat, TIME_HANDS } from '@utils'
import { makeStyles } from './payment-nudge-timer.styles'
import { useTheme } from '@theme'

interface CashierPaymentStatusTimerProps {
  // paymentStatus: string
  // store: any
  // time: any
  // setTime: any
}
// const PAYMENT_WAITING_TIME = 5 * 60 // in seconds

const PaymentNudgeTimerChild: React.FunctionComponent<CashierPaymentStatusTimerProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { pollingTimeLeft } = store.PaymentStore
  console.log('--pollingTime timer payment nudge---', pollingTimeLeft)
  // const [time, setTime] = useState(PAYMENT_WAITING_TIME - getDateDifferenceWithInputFormat(new Date(), store.PaymentStore.paymentStatusInfo?.createdDate, TIME_HANDS.SECONDS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss))
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     if (time > 0) {
  //       setTime((prevTime) => {
  //         if (prevTime <= 0) {
  //           clearInterval(interval)
  //           return 0
  //         }
  //         return prevTime - 1
  //       })
  //     } else {
  //       clearInterval(interval)
  //     }
  //   }, 1000)

  //   return () => {
  //     interval && clearInterval(interval)
  //   }
  // }, [])

  // console.log('---pollingTimer payment nudge--', pollingTimer)

  const minutes = Math.floor(pollingTimeLeft / 60)
  const seconds = pollingTimeLeft - minutes * 60
  const time = `${("0" + minutes).slice(-2)} : ${("0" + seconds).slice(-2)}`

  return (
    <CustomText style={styles.Timer}>{time}</CustomText>
  )
})

export const PaymentNudgeTimer = memo(PaymentNudgeTimerChild)
