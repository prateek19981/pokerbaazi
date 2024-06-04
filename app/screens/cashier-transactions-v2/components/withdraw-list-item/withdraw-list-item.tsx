import { CashierTransactionListItem, CustomImageBackground, CustomText, CustomView } from '@components'
import { TransactionStatus, TransactionSubType, TransactionType, WithdrawalType, getTransactionDetailIconType, getTransactionStatusConfig, isTdsDeducted, isTransactionFailed, isTransactionInProgress, shouldFetchTransactionStatus } from '@constants'
import { useTheme } from '@theme'
import React, { useCallback, useEffect, useState } from 'react'
import { makeStyles } from './withdraw-list-item.styles'

import { getImage } from '@assets'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { TransactionIconConfig } from '../transaction-list-item'
import { WithdrawListItemFooter } from '../withdraw-list-item-footer'
import { WithdrawRevertedAnimation } from '../withdraw-reverted-animation'
import InstantTimer from '../withdraw-timmer/instant-timmer'

interface WithdrawTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  cashierTransactionListItemData: ObjectType
  refreshTransactionListWithoutLoading: FunctionType
  status: string
  showWithdrawRevertedAnimation: boolean
  setShowWithdrawRevertedAnimationId: FunctionType
  instantWithdrawMessages: ObjectType
  onRevertPress: FunctionType

}

const Mode = {
  instant: "instant",
  normal: "normal"
}

const InstantWithdrawTagAnimation = React.memo(({ showLineThrough }: { showLineThrough: boolean}) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const translateX = useSharedValue(showLineThrough ? 0 : 150)

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }]
    }
  })

  const textAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
      opacity: translateX.value < 10 ? 1 : 0
    }
  })

  const animateAgain = useCallback(() => {
    'worklet'
    translateX.value = 150
    translateX.value = withTiming(0, { duration: 1500 })
  }, [])

  useEffect(() => {
    if (!showLineThrough) {
      animateAgain()
    }
  }, [])

  return (
    <CustomView style={styles.InstantWithdrawTagContainer}>
      <Animated.View style={animatedStyle}>
        <CustomImageBackground
          source={getImage('instant_withdraw_background')}
          style={styles.InstantWithdrawBackground}
          resizeMode={'stretch'}
        >
          <Animated.Text style={[textAnimatedStyle, styles.InstantWithdrawText, showLineThrough && styles.LineThrough]}>
            {'Instant Withdrawal'}
          </Animated.Text>
        </CustomImageBackground>
      </Animated.View>
    </CustomView>
  )

})

export const WithdrawListItem = React.memo((props: WithdrawTransactionListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction, cashierTransactionListItemData, status, refreshTransactionListWithoutLoading, showWithdrawRevertedAnimation, transactionType, setShowWithdrawRevertedAnimationId, onRevertPress, instantWithdrawMessages } = props

  const statusConfig = getTransactionStatusConfig(transactionType, transaction.status, transaction.transType || transaction.creditedAs)
  const isWithdrawReverted = status === TransactionStatus.REVERTED
  const isSubTypeWithdrawFeeRefund = transaction.subTypeKey === TransactionSubType.WITHDRAW_FEE_REFUND
  const isSubTypeWithdraw = transaction.subTypeKey === TransactionSubType.WITHDRAW
  const isInstantWithdraw = transaction.withdrawType === Mode.instant

  const [isStandardTimer, setIsStandardTimer] = useState(false)
  const [showTimer, setShowTimer] = useState(shouldFetchTransactionStatus(transaction))

  useEffect(() => {
    if (transaction.withdrawType === 'normal' && isTransactionInProgress(status)) {
      const txnDate = new Date(transaction.date)
      txnDate.setDate(txnDate.getDate() + 1)
      txnDate.setHours(23, 59, 59, 999)
      const timeRemaining = txnDate.getTime() - Date.now()
      if (timeRemaining > 0) {
        setIsStandardTimer(true)
      }
    }
    return () => setIsStandardTimer(false)
  }, [])

  const getFeeType = transactionType !== TransactionType.WITHDRAWALS ? '' : !isTdsDeducted(transaction.status) && transaction.withdrawType === Mode.normal ? 'Fee Applicable' : 'Fee Deducted'

  return (
    <>
      {isWithdrawReverted ? <WithdrawRevertedAnimation
          showWithdrawRevertedAnimation={showWithdrawRevertedAnimation}
          cashierTransactionListItemData={cashierTransactionListItemData}
          transaction={transaction}
          transactionType={transactionType}
          feeType={getFeeType}
          status={status}
          setShowWithdrawRevertedAnimationId={setShowWithdrawRevertedAnimationId}
        />
        : <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          amountType={cashierTransactionListItemData.amountType}
          isReward={cashierTransactionListItemData.isReward}
          CustomIcon={TransactionIconConfig[transaction.subTypeKey]?.[getTransactionDetailIconType(status)]}
          containerStyle={isWithdrawReverted && styles.WithdrawRevertedGap}
        />
      }
      {isSubTypeWithdraw && statusConfig.showBreakup && (
        <WithdrawListItemFooter
          transaction={transaction}
          feeType={getFeeType}
          showRevert={statusConfig.showRevert && !transaction.isFraud && transaction.withdrawType !== WithdrawalType.INSTANT}
          onRevertPress={onRevertPress}
          status={status}
          isStandardTimer={isStandardTimer}
          setIsStandardTimer={setIsStandardTimer}
          refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading}
        />
      )}

      {isSubTypeWithdraw && transaction.withdrawType === WithdrawalType.INSTANT && isTransactionInProgress(status) && (
        <CustomView style={styles.InstantWithdrawMessageContainer}>
          <CustomText style={styles.WithdrawRefundText}>
            {transaction.feeDeducted > 0 ? (transaction.isRefunded ? instantWithdrawMessages.feeRefunded : instantWithdrawMessages.fee) : instantWithdrawMessages.noFee}
          </CustomText>

          {showTimer && <InstantTimer source={'item'} transaction={transaction} refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading} setIsInstantTimer={setShowTimer} />}
        </CustomView>
      )}

      {isSubTypeWithdraw && isTransactionFailed(status) && <CustomView style={styles.FailedTextContainer}>
        <CustomText style={styles.FailedText}>
          {'Amount has been refunded to your PokerBaazi wallet.'}
        </CustomText>
      </CustomView>}

      {isSubTypeWithdrawFeeRefund && (
        <CustomView style={styles.WithdrawFeeRefundContainer}>
          <CustomText style={styles.WithdrawRefundText}>{'Amount has been refunded to your PokerBaazi wallet.'}</CustomText>
        </CustomView>
      )}

      {isInstantWithdraw && <InstantWithdrawTagAnimation showLineThrough={isTransactionFailed(status) || transaction.isRefunded} />}
    </>
  )
})
