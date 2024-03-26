import { useNavigation } from '@react-navigation/native'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { NudgeV2, TinyCarouselReanimated } from '@components'
import { INSTANT_WITHDRAWAL_TIMEOUT, PaymentNudgeConfig, PaymentStatus, TransactionType, WithdrawalType } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { TRACK_EVENTS, getMillis, trackEventCleverTap } from '@utils'
import { CustomLinearGradient } from '../../components/custom-linear-gradient'

import { makeStyles } from './payment-nudge.styles'
import { TdsDeductionNudge } from '../../screens/tax-ledger-reset/components/tds-deduction-nudge/tds-deduction-nudge'

interface PaymentNudgeProps {
  transactions: any[]
  depositTimeout: number
onCloseNudgePress: any
  isAppMinimized: boolean
  onNudgePress: any
  onRevertPress: FunctionType
}

export const NudgeItem = ({ carousalVisible, pendingTransaction, depositTimeout, currentTimestamp, onCloseNudgePress, onNudgePress, onRevertPress }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const navigation = useNavigation()

  const { time, transactionTimedOut, totalSecondsRemaining } = useMemo(() => {
    const timestamp = Math.max(Date.now(), currentTimestamp - 1000)
    const startedTime = Number(getMillis(pendingTransaction?.createdDate))
    const remainingTime =
      pendingTransaction?.transactionType === TransactionType.DEPOSIT
        ? depositTimeout - (timestamp - startedTime)
        : pendingTransaction?.transactionType === TransactionType.WITHDRAWALS
          ? INSTANT_WITHDRAWAL_TIMEOUT - (timestamp - startedTime)
          : 0
    const totalSecondsRemaining = Math.max(Math.round(remainingTime / 1000), 0)
    const seconds = Math.max(totalSecondsRemaining % 60, 0)
    const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
    const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
    const transactionTimedOut = totalSecondsRemaining <= 0
    return { time, transactionTimedOut, totalSecondsRemaining }
  }, [pendingTransaction, currentTimestamp])

  const paymentStatus = pendingTransaction?.paymentStatus?.toLowerCase()

  const isPending = paymentStatus === PaymentStatus.PENDING || paymentStatus === PaymentStatus.IN_PROCESS

  const transactionType = pendingTransaction?.transactionType
  const withdrawalType = pendingTransaction?.processType

  const nudgePaymentStatus = {
    ...PaymentNudgeConfig[`${paymentStatus}_${transactionType}_${withdrawalType}`],
    // desc: PaymentNudgeConfig[paymentStatus]?.desc?.replace('__AMOUNT__', convertNumberToCommasKLC(pendingTransaction.amount)),
  }

  const onClosePress = () => {
    nudgePaymentStatus?.triggerAction
      ? trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_RETRY_CLOSE_CLICK, store.AuthStore)
      : trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_PROCESSING_CLOSED_CLICK, store.AuthStore)
    store.CashierStore.addClosedTransactionId(pendingTransaction?.txnid)

  }

  useEffect(() => {
    if (transactionTimedOut && transactionType === TransactionType.DEPOSIT && isPending) {
      store.CashierStore.forceFailPayment(pendingTransaction.txnid)
    }
  }, [transactionTimedOut])

  return (
    <NudgeV2
    carousalVisible={carousalVisible}
      title={
        transactionType === TransactionType.WITHDRAWALS && paymentStatus === PaymentStatus.REJECTED && pendingTransaction?.previousStatus === PaymentStatus.PENDING
          ? nudgePaymentStatus.rejectedTitle : nudgePaymentStatus.title}
      pendingTransaction={pendingTransaction}
      actionText={(isPending && totalSecondsRemaining > 0) ? time : ''}
      onClose={onClosePress}
      containerStyle={styles.UpdateNudgeContainer}

      onContainerPress={onNudgePress}
      onRevert={() => {
        onRevertPress() }}
      revertTab={
        pendingTransaction?.transactionType === TransactionType.WITHDRAWALS &&
        pendingTransaction?.processType === WithdrawalType.NORMAL &&
        paymentStatus === PaymentStatus.PENDING
      }
    />
  )
}
export const PaymentNudge: React.FunctionComponent<PaymentNudgeProps> = (props) => {
  const { transactions, depositTimeout, isAppMinimized, onCloseNudgePress, onNudgePress, onRevertPress } = props

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const timer = useRef(null)
  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())
  useEffect(() => {

    timer.current = setInterval(() => {

      setCurrentTimeStamp(Date.now())
    }, 1000)

  }, [])

  const renderItem = useCallback(
    ({ item: pendingTransaction, carousalVisible }) => {
      if (pendingTransaction?.type === 'TDS_DEDUCTION_PRE_NUDGE') {
        return <TdsDeductionNudge carousalVisible={carousalVisible} />
      }
      return (
        <NudgeItem
        carousalVisible={carousalVisible}
        onRevertPress={() => { onRevertPress(pendingTransaction) }}
          pendingTransaction={pendingTransaction}
          onCloseNudgePress={onCloseNudgePress}
          currentTimestamp={currentTimestamp}
          depositTimeout={depositTimeout}
          onNudgePress={() => onNudgePress(pendingTransaction)}
        />
      )
    },
    [currentTimestamp, isAppMinimized],
  )

  if (!transactions?.length) return null

  return (
    <CustomLinearGradient
    start={{ x: 0, y: 0 }}
    end={{ x: 0, y: 1 }}
    colors={[colors.palette.white00, colors.palette.white]}
    style={styles.CarousalContainer}>
      <TinyCarouselReanimated
          items={transactions}
          renderItem={({ item }) => renderItem({ item, carousalVisible: true })}
          autoplay={false}
          showPaginationDots={transactions.length > 1}
          paginationStyle={styles.PaginationDots}
          height={78}
          loop={false}
          paginationDotActiveScale={1.2}
          paginationDotInactiveScale={0.9}
        />
    </CustomLinearGradient>
  )
}
