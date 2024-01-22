import React, { useCallback, useEffect, useMemo } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { useTheme } from '@theme'
import { CustomLottieView, Nudge, TinyCarouselReanimated } from '@components'
import { convertNumberToCommasKLC, getMillis, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { DIALOG_STATE, PaymentNudgeConfig, PaymentStatus } from '@constants'
import { translate } from '@translate'

import paymentPending from '../../screens/cashier-payment-status/assets/payment-pending.json'

import { makeStyles } from './payment-nudge.styles'

interface PaymentNudgeProps {
  transactions: any[]
  currentTimestamp: number,
  depositTimeout: number,
  onCloseNudgePress: any,
  isAppMinimized: boolean,
}

export const NudgeItem = ({ pendingDeposit, currentTimestamp, depositTimeout, isAppMinimized, onCloseNudgePress }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { time, transactionTimedOut, totalSecondsRemaining } = useMemo(() => {

    const timestamp = Math.max(Date.now(), currentTimestamp - 1000)
    const startedTime = Number(getMillis(pendingDeposit?.createdDate))
    const remainingTime = depositTimeout - (timestamp - startedTime)
    const totalSecondsRemaining = Math.max(Math.round(remainingTime / 1000), 0)
    const seconds = Math.max(totalSecondsRemaining % 60, 0)
    const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
    const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
    const transactionTimedOut = totalSecondsRemaining <= 0
    return { time, transactionTimedOut, totalSecondsRemaining }

  }, [pendingDeposit, currentTimestamp])

  const paymentStatus = pendingDeposit.paymentStatus?.toLowerCase()

  const isPending = paymentStatus === PaymentStatus.PENDING

  const nudgePaymentStatus = {
    ...PaymentNudgeConfig[paymentStatus],
    desc: PaymentNudgeConfig[paymentStatus]?.desc?.replace("__AMOUNT__", convertNumberToCommasKLC(pendingDeposit.amount))
  }

  const onClosePress = () => {
    nudgePaymentStatus?.triggerAction
      ? trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_RETRY_CLOSE_CLICK, store.AuthStore)
      : trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_PROCESSING_CLOSED_CLICK, store.AuthStore)
    if (store.CashierStore.neverShowCloseNudgeDialog) {
      onCloseNudgePress(pendingDeposit.txnId)
    } else {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.NONE,
        message: translate('cashier.statusMyTransactions'),
        note: null,
        buttons: [
          {
            actionText: 'CANCEL',
            action: () => null,
            style: { button: styles.CancelButton, text: styles.CancelButtonText },
          },
          {
            actionText: 'OKAY',
            action: () => {
              store.CashierStore.setNeverShowCloseNudgeDialog(true)
              onCloseNudgePress(pendingDeposit.txnId)
            },
          },
        ],
      }, {
        translate: false,
      })
    }
  }

  const onRetryPress = () => {
    const params = {
      amount: pendingDeposit.amount || '',
      couponApplied: pendingDeposit.depositCode,
      couponMinDeposit: pendingDeposit.minDepositForAppliedCode
    }
    trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_RETRY_CLICK, store.AuthStore)
    navigation.navigate('CashierAddCash', params)
    onCloseNudgePress(pendingDeposit.txnId)
  }

  const onNudgePress = () => {
    navigation.navigate('CashierTransactions')
  }

  useEffect(() => {
    if (transactionTimedOut && isPending) {
      store.CashierStore.forceFailPayment(pendingDeposit.txnId)
    }
  }, [transactionTimedOut])

  const LeftIconComponent = useCallback(() => {
    if (isAppMinimized) {
      return <View style={styles.LottieView}/>
    } else {
      return <CustomLottieView style={styles.LottieView} source={paymentPending} loop={true} autoPlay={true} />
    }
  }, [isAppMinimized])

  return (
    <Nudge
      title={nudgePaymentStatus?.title}
      description={nudgePaymentStatus?.desc}
      icon={nudgePaymentStatus?.icon}
      actionText={(isPending && totalSecondsRemaining > 0) ? time : nudgePaymentStatus?.action}
      onActionItemPress={nudgePaymentStatus?.triggerAction && onRetryPress}
      onClose={onClosePress}
      containerStyle={styles.UpdateNudgeContainer}
      showDismissIcon={nudgePaymentStatus?.showCloseIcon}
      actionTextStyle={isPending && styles.Timer}
      showShadow={false}
      LeftIconComponent={isPending ? LeftIconComponent : null}
      onContainerPress={onNudgePress}
    />
  )
}
export const PaymentNudge: React.FunctionComponent<PaymentNudgeProps> = (props) => {

  const { transactions, currentTimestamp, depositTimeout, isAppMinimized, onCloseNudgePress } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const renderItem = useCallback(({ item: pendingDeposit }) => {
    return <NudgeItem pendingDeposit={pendingDeposit} onCloseNudgePress={onCloseNudgePress} currentTimestamp={currentTimestamp} depositTimeout={depositTimeout} isAppMinimized={isAppMinimized}/>
  }, [currentTimestamp, isAppMinimized])

  if (!transactions?.length) return null

  return (
    <View style={styles.CarousalContainer}>
      {
        transactions.length > 1 ? (
          <TinyCarouselReanimated
            items={transactions}
            renderItem={renderItem}
            autoplay={false}
            showPaginationDots={true}
            paginationStyle={styles.PaginationDots}
            height={40}
            loop={false}
          />
        ) : (
          renderItem({ item: transactions[0] })
        )
      }
    </View>
  )
}
