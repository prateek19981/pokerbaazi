import React, { useEffect, useState } from 'react'
import { PaymentNudgeProps } from './payment-nudge.props'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { makeStyles } from './payment-nudge.styles'
import { CustomHorizontalList, Nudge } from '@components'
import { observer } from 'mobx-react-lite'
import { convertNumberToCommasKLC, Device } from '@utils'
import { useStores } from '@models'
import { PaymentNudgeConstants } from './assets/payment-nudge.constants'
import { DIALOG_STATE } from '@constants'
import { translate } from '@translate'

enum PAYMENT_STATUS {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed'
}

const SCREEN_WIDTH = Device.screenWidth
const MAX_POLLING_TIMER = 300

export const PaymentNudge: React.FunctionComponent<PaymentNudgeProps> = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { lastTransaction, pendingPaymentsData, removedTransactionIds, pollingTimeLeft } = store.PaymentStore
  const { appliedDepositCode, minDepositForAppliedCode } = lastTransaction || {}
  const [activeIndex, setActiveIndex] = useState<number | string>(0)

  useEffect(() => {
    if (pendingPaymentsData.length > 0) {
      const payStatus = pendingPaymentsData?.[activeIndex]?.paymentStatus || pendingPaymentsData?.[activeIndex]?.status
      if (['Success', 'Failed'].includes(payStatus)) {
        store.PaymentStore.clearGetPaymentStatusPolling()
        return
      }

      const remainingSeconds = MAX_POLLING_TIMER - parseInt(`${(new Date().getTime() - new Date(pendingPaymentsData?.[activeIndex]?.createdDate).getTime()) / 1000}`)
      store.PaymentStore.startPaymentStatusPolling(remainingSeconds > 0 ? remainingSeconds : 0, activeIndex)
    }
  }, [activeIndex, pendingPaymentsData])

  const renderItem = ({ item: pay, index }) => {
    const paymentStatus = pay.paymentStatus?.toLowerCase() || PAYMENT_STATUS.PENDING
    let nudgePaymentStatus = PaymentNudgeConstants[paymentStatus]
    nudgePaymentStatus = {
      ...nudgePaymentStatus,
      desc: nudgePaymentStatus?.desc?.replace("__AMOUNT__", convertNumberToCommasKLC(pay.amount))
    }

    const onClosePress = () => {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.NONE,
        header: 'Are you sure you want to close?',
        message: translate('cashier.statusMyTransactions'),
        note: null,
        buttons: [
          {
            actionText: 'CANCEL',
            action: () => {},
            style: { button: styles.CancelButton, text: styles.CancelButtonText }
          },
          {
            actionText: 'OKAY',
            action: () => {
              store.PaymentStore.removeTransaction(pay.txnid)
            },
          },
        ]
      }, {
        translate: false
      })
    }

    const onRetryPress = () => {
      store.PaymentStore.updateAppliedDepositCode(appliedDepositCode, minDepositForAppliedCode)
      navigation.navigate('CashierAddCash', { amount: pay.amount || '' })
      store.PaymentStore.removeTransaction(pay.txnid)
    }

    const showTimer = activeIndex === index && !((paymentStatus === '' || paymentStatus === 'pending') && pollingTimeLeft <= 0)
    return <Nudge
      key={pay.txnid}
      title={nudgePaymentStatus?.title}
      description={nudgePaymentStatus?.desc}
      icon={nudgePaymentStatus?.icon}
      actionText={nudgePaymentStatus?.action}
      onAction={nudgePaymentStatus?.triggerAction && onRetryPress}
      onClose={onClosePress}
      containerStyle={styles?.UpdateNudgeContainer}
      showDismissIcon={nudgePaymentStatus?.showCloseIcon}
      paymentStatus={paymentStatus}
      showActionText={false}
      showTimer={showTimer}
    />
  }

  const onScroll = ({ nativeEvent }) => {
    if (nativeEvent.contentOffset?.x / SCREEN_WIDTH < 0) return

    const newIndex = Math.round(nativeEvent.contentOffset?.x / SCREEN_WIDTH)
    if (newIndex <= pendingPaymentsData.length - 1 && newIndex >= 0)
      setActiveIndex(newIndex)
  }

  const actualTransactions = pendingPaymentsData.filter(p => !removedTransactionIds.includes(p.txnid))
  return <CustomHorizontalList
    onScroll={onScroll}
    keyExtractor={item => item.txnid}
    style={styles.CustomHorizontalStyle}
    pagingEnabled={true}
    scrollEnabled={!(actualTransactions.length === 1)}
    data={actualTransactions}
    renderItem={renderItem}
    showsHorizontalScrollIndicator={!(actualTransactions.length === 1)}
  />
})
