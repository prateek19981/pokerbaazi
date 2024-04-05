import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { NudgeV2, TinyCarouselReanimated } from '@components'
import { PaymentNudgeConfig, PaymentStatus, TransactionType, WithdrawalType } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { TRACK_EVENTS, getDateDiffInMilliseconds, getMillis, trackEventCleverTap } from '@utils'
import { CustomLinearGradient } from '../../components/custom-linear-gradient'

import { TdsDeductionNudge } from '../../screens/tax-ledger-reset/components/tds-deduction-nudge/tds-deduction-nudge'
import { makeStyles } from './payment-nudge.styles'

interface PaymentNudgeProps {
  transactions: any[]
  depositTimeout: number
  isAppMinimized: boolean
  onNudgePress: any
  onRevertPress: FunctionType
}

export const NudgeItem = ({ onCloseNudge, carousalVisible, pendingTransaction, depositTimeout, currentTimestamp, onNudgePress, onRevertPress }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()

  const { time, transactionTimedOut, totalSecondsRemaining } = useMemo(() => {
    const timestamp = Math.max(Date.now(), currentTimestamp - 1000)
    const startedTime = Number(getMillis(pendingTransaction?.createdDate))
    const remainingTime =
      pendingTransaction?.transactionType === TransactionType.DEPOSIT
        ? depositTimeout - (timestamp - startedTime)
        : pendingTransaction?.transactionType === TransactionType.WITHDRAWALS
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
    // desc: PaymentNudgeConfig[paymentStatus]?.desc?.replace('__AMOUNT__', convertNumberToCommasKLC(pendingTransaction.amount)),
  }

  const onClosePress = () => {
    nudgePaymentStatus?.triggerAction
      ? trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_RETRY_CLOSE_CLICK, store.AuthStore)
      : trackEventCleverTap(TRACK_EVENTS.HOME_PAYMENT_PROCESSING_CLOSED_CLICK, store.AuthStore)
    store.CashierStore.addClosedTransactionId(pendingTransaction?.txnid)
    onCloseNudge(pendingTransaction?.txnid)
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
      onRevert={() => {
        onRevertPress()
      }}
      revertTab={
        pendingTransaction?.transactionType === TransactionType.WITHDRAWALS &&
        pendingTransaction?.processType === WithdrawalType.NORMAL &&
        paymentStatus === PaymentStatus.PENDING
      }
    />
  )
}
export const PaymentNudge: React.FunctionComponent<PaymentNudgeProps> = (props) => {
  const { transactions, depositTimeout, isAppMinimized, onNudgePress, onRevertPress } = props

  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const carouselRef = useRef(null)
  const timer = useRef(null)
  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    timer.current = setInterval(() => {
      setCurrentTimeStamp(Date.now())
    }, 1000)
  }, [])

  const renderItem = useCallback(
    ({ item: pendingTransaction, carousalVisible, onCloseNudge }) => {
      if (pendingTransaction?.type === 'TDS_DEDUCTION_PRE_NUDGE') {
        return <TdsDeductionNudge carousalVisible={carousalVisible} />
      }
      return (
        <NudgeItem
        onCloseNudge={onCloseNudge}
          carousalVisible={carousalVisible}
          onRevertPress={() => {
            onRevertPress(pendingTransaction)
          }}
          pendingTransaction={pendingTransaction}
          currentTimestamp={currentTimestamp}
          depositTimeout={depositTimeout}
          onNudgePress={() => onNudgePress(pendingTransaction)}
        />
      )
    },
    [currentTimestamp, isAppMinimized],
  )

  useEffect(() => {
    setActiveIndex(carouselRef.current?.getCurrentIndex())
  }, [carouselRef.current?.getCurrentIndex()])

  const onCloseNudge = (id) => {
    const filterArr = transactions.filter(item => item.txnid === id && transactions[transactions.length - 1].txnid === id)
    if (filterArr.length > 0) {
      carouselRef.current?.prev()
    }
  }
  if (!transactions?.length) return null

  return (
    <CustomLinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      colors={[colors.palette.white00, colors.palette.white]}
      style={styles.CarousalContainer}
    >
      <TinyCarouselReanimated
        carouselRef={carouselRef}
        items={transactions}
        renderItem={({ item }) => renderItem({ item, carousalVisible: transactions.length > 1, onCloseNudge })}
        autoplay={false}
        showPaginationDots={transactions.length > 1}
        paginationStyle={styles.PaginationDots}
        height={78}
        loop={false}
        paginationDotActiveScale={1.2}
        paginationDotInactiveScale={0.9}
        activeIndex={activeIndex}
      />
    </CustomLinearGradient>
  )
}
