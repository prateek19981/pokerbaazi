import React, { useEffect, useMemo, useRef, useState } from 'react'
import { PaymentNudgeProps } from './payment-nudge.props'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { makeStyles } from './payment-nudge.styles'
import { Nudge } from '@components'
import { observer } from 'mobx-react-lite'
import { convertNumberToCommasKLC, DATE_FORMAT, getDateDifferenceWithInputFormat, TIME_HANDS } from '@utils'
import { useStores } from '@models'
import { PaymentNudgeConstants } from './assets/payment-nudge.constants'

const PAYMENT_WAITING_TIME = 5 * 60 // in seconds

enum PAYMENT_STATUS {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed'
}

export const PaymentNudge: React.FunctionComponent<PaymentNudgeProps> = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { paymentStatusInfo, lastTransaction, pollingCount, clearGetPaymentStatusPolling, hidePaymentNudge } = store.PaymentStore
  const paymentStatus = paymentStatusInfo.paymentStatus.toLowerCase()

  // const { showPendingDeposit, pendingDeposits, } = store.CashierStore
  // const [waitingTime, setWaitingTime] = useState(PAYMENT_WAITING_TIME - getDateDifferenceWithInputFormat(new Date(), paymentStatusInfo?.createdDate, TIME_HANDS.SECONDS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss))

  const onClosePress = useRef(() => {
    store.CashierStore.setShowPendingDeposit(false)
    store.PaymentStore.clearGetPaymentStatusPolling()
    store.PaymentStore.hidePaymentNudge(false)
  }).current

  // useEffect(() => {
  //   store.PaymentStore.getPaymentStatus()
  // }, [])

  // useEffect (() => {
  //   let timer
  //   if (paymentStatus && paymentStatus === PAYMENT_STATUS.PENDING && pollingCount <= 5) {
  //     timer = setTimeout(async () => {
  //       await store.PaymentStore.getPaymentStatus()
  //     }, 5000)
  //   } else if ((paymentStatus === PAYMENT_STATUS.FAILED || pollingCount > 5) && !(paymentStatus === PAYMENT_STATUS.SUCCESS)) {
  //     store.PaymentStore.clearPaymentState(false, false)
  //   }
  //   return () => {
  //     timer && clearTimeout(timer)
  //   }
  // }, [paymentStatus])

  useEffect(() => {
    store.PaymentStore.startPaymentStatusPolling()
  }, [paymentStatus])

  // useEffect(() => {
  //   store.PaymentStore.startPaymentStatusPolling()
  // }, [paymentStatus])

  // useEffect(() => {
  //   store.PaymentStore.startPaymentStatusPolling()
  // }, [])

  const onRetryPress = () => {
    navigation.navigate('CashierAddCash')
  }

  const nudgePaymentStatus = useMemo(() => {
    const status = paymentStatus
    const amount = paymentStatusInfo?.amount
    let response = PaymentNudgeConstants[status]
    response = {
      ...response,
      desc: response?.desc?.replace("__AMOUNT__", convertNumberToCommasKLC(amount))
    }

    return response
  }, [lastTransaction])
  console.log('--lastTransaction--', lastTransaction)

  return (
    <Nudge
      title={nudgePaymentStatus?.title}
      description={nudgePaymentStatus?.desc}
      icon={nudgePaymentStatus?.icon}
      actionText={nudgePaymentStatus?.action}
      onAction={nudgePaymentStatus?.triggerAction && onRetryPress}
      onClose={onClosePress}
      containerStyle={styles?.UpdateNudgeContainer}
      showDismissIcon={nudgePaymentStatus?.showCloseIcon}
      paymentStatus={paymentStatus}
      // actionTextStyle={nudgePaymentStatus.actionTextStyle}
    />
  )
})
