import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { NudgeV2 } from '@components'
import { DEPOSIT_TIMEOUT, INSTANT_WITHDRAWAL_TIMEOUT, NUDGE_TYPES, PaymentNudgeConfig, PaymentStatus, TransactionType } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import moment from 'moment'

import { DATE_FORMAT, TIME_HANDS, TRACK_EVENTS, addWithDate, getDateDiffInMilliseconds, getMillis, trackEventCleverTap, transformDateTime } from '@utils'

import { TdsDeductionNudge } from '../../screens/tax-ledger-reset/components/tds-deduction-nudge/tds-deduction-nudge'
import { makeStyles } from './payment-nudge.styles'

interface PaymentNudgeProps {
  transaction: any[]
  isAppMinimized: boolean
  onNudgePress: any
  onCloseNudge: FunctionType
}

export const NudgeItem = ({ onCloseNudge, carousalVisible, pendingTransaction, currentTimestamp, onNudgePress }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const depositTimeout = store.AppStaticConfigStore?.cashierConfig?.depositTimeout || DEPOSIT_TIMEOUT
  const { time, transactionTimedOut, totalSecondsRemaining } = useMemo(() => {
    const timestamp = Math.max(Date.now(), currentTimestamp - 1000)
    const startedTime = Number(getMillis(pendingTransaction?.createdDate))
    const remainingTime =
      pendingTransaction?.transactionType === TransactionType.DEPOSIT
        ? depositTimeout - (timestamp - startedTime)
        : pendingTransaction?.transactionType === TransactionType.WITHDRAWALS && +pendingTransaction?.discountAppliedOnFeeAmount
          ? getDateDiffInMilliseconds(timestamp, pendingTransaction?.feeRefundTime)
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
  }

  const date = pendingTransaction?.createdDate
  const transactionDate = transformDateTime(date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.Do_MMM)
  const transactionTime = transformDateTime(date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hh_mm_A)
  const processedDate = addWithDate(date, 1, TIME_HANDS.DAYS, DATE_FORMAT.Do_MMM)
  const transactionDateAndTime = `${transactionDate} ${transactionTime}`

  const processedStandardDate = moment(date).add(1, TIME_HANDS.DAYS).hour(23).minute(59)
  const transactionTimeout = standardTimeout(processedStandardDate, new Date())

  const onClosePress = () => {
    nudgePaymentStatus?.triggerAction
      ? trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_RETRY_CLOSE_CLICK, store.AuthStore)
      : trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_PROCESSING_CLOSED_CLICK, store.AuthStore)
    store.CashierStore.addClosedTransactionId(pendingTransaction?.txnid)
    onCloseNudge({ type: NUDGE_TYPES.TXN_NUDGE, id: pendingTransaction?.txnid })
  }

  useEffect(() => {
    if (transactionTimedOut && transactionType === TransactionType.DEPOSIT && isPending) {
      store.CashierStore.forceFailPayment(pendingTransaction.txnid)
    }
  }, [transactionTimedOut])

  return (
    <NudgeV2
    txnNudge
    showDetailArrow
      carousalVisible={carousalVisible}
      title={
        transactionType === TransactionType.WITHDRAWALS &&
        paymentStatus === PaymentStatus.REJECTED &&
        pendingTransaction?.previousStatus === PaymentStatus.PENDING
          ? nudgePaymentStatus.rejectedTitle
          : nudgePaymentStatus.title
      }
      pendingTransaction={pendingTransaction}
      actionText={isPending && totalSecondsRemaining > 0 ? time : ''}
      onClose={onClosePress}
      containerStyle={styles.UpdateNudgeContainer}
      onContainerPress={onNudgePress}
      transactionTimeout={transactionTimeout}
      processedDate={processedDate}
      description={transactionDateAndTime}
      LeftIconComponent={() => null}
    />
  )
}
export const PaymentNudge: React.FunctionComponent<PaymentNudgeProps> = (props) => {
  const { transaction, isAppMinimized, onNudgePress, onCloseNudge } = props

  const timer = useRef(null)
  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())

  useEffect(() => {
    timer.current = setInterval(() => {
      setCurrentTimeStamp(Date.now())
    }, 1000)
  }, [])

  const renderItem = useCallback(
    ({ item: pendingTransaction, carousalVisible, onCloseNudge }) => {
      if (pendingTransaction?.nudgeType === NUDGE_TYPES.TDS_DEDUCTION_PRE_NUDGE) {
        return <TdsDeductionNudge carousalVisible={carousalVisible} />
      }
      return (
        <NudgeItem
        onCloseNudge={onCloseNudge}
          carousalVisible={carousalVisible}
          pendingTransaction={pendingTransaction}
          currentTimestamp={currentTimestamp}
          onNudgePress={() => onNudgePress(pendingTransaction)}
        />
      )
    },
    [currentTimestamp, isAppMinimized],
  )

  return (
    (
      renderItem({ item: transaction, carousalVisible: true, onCloseNudge })
    )
  )
}
function standardTimeout(processedDate, currentDate): boolean {
  return processedDate <= currentDate
}
