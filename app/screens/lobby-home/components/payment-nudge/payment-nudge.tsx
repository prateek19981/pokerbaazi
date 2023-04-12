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
  const { paymentStatusInfo, lastTransaction, nudgePolling } = store.PaymentStore
  const { appliedDepositCode, minDepositForAppliedCode } = lastTransaction || {}
  const paymentStatus = paymentStatusInfo.paymentStatus.toLowerCase()

  const onClosePress = (swipe = false) => {
    store.PaymentStore.nudgePollingHandler(false)
    store.PaymentStore.showPaymentNudge(false, true, swipe)
    store.PaymentStore.clearLastTransaction()
  }

  const onShowPrevious = () => {
    store.PaymentStore.nudgePollingHandler(false)
    store.PaymentStore.showPaymentNudge(false, false, true)
    store.PaymentStore.clearLastTransaction()
  }

  useEffect(() => {
    if (nudgePolling) {
      store.PaymentStore.clearPaymentState(false, false)
      store.PaymentStore.clearGetPaymentStatusPolling()
      store.PaymentStore.startPaymentStatusPolling()
    }
  }, [])

  const onRetryPress = () => {
    store.PaymentStore.updateAppliedDepositCode(appliedDepositCode, minDepositForAppliedCode)
    onClosePress()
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

  return (
    <Nudge
      title={nudgePaymentStatus?.title}
      description={nudgePaymentStatus?.desc}
      icon={nudgePaymentStatus?.icon}
      actionText={nudgePaymentStatus?.action}
      onAction={nudgePaymentStatus?.triggerAction && onRetryPress}
      onClose={onClosePress}
      onShowPrevious={onShowPrevious}
      containerStyle={styles?.UpdateNudgeContainer}
      showDismissIcon={nudgePaymentStatus?.showCloseIcon}
      paymentStatus={paymentStatus}
      // actionTextStyle={nudgePaymentStatus.actionTextStyle}
    />
  )

})
