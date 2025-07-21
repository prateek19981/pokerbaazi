import { CashierTransactionListItem, CustomImageBackground, CustomText, CustomView } from '@components'
import { TransactionStatus, TransactionSubType, TransactionType, WITHDRAW_MESSAGES, WithdrawalType, getTransactionDetailIconType, getTransactionStatusConfig, isTatBreached, isTdsDeducted, isTransactionFailed, isTransactionInProgress, shouldFetchTransactionStatus, isInstantWithdrawDelayed, FEE_SAVED_REASON } from '@constants'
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
  isNewWithdrawApi: boolean
}

const Mode = {
  instant: 'instant',
  normal: 'normal'
}

const InstantWithdrawTagAnimation = React.memo(({ showLineThrough }: { showLineThrough: boolean}) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const translateX = useSharedValue(showLineThrough ? 0 : 150, true)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }]
  }))

  const textAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: translateX.value < 10 ? 1 : 0
  }))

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
          source={getImage('instant_withdraw_rounded_background')}
          style={styles.InstantWithdrawBackground}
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

  const { transaction, cashierTransactionListItemData, status, refreshTransactionListWithoutLoading, showWithdrawRevertedAnimation, transactionType, setShowWithdrawRevertedAnimationId, onRevertPress, instantWithdrawMessages, isNewWithdrawApi = false } = props

  const statusConfig = getTransactionStatusConfig(transactionType, transaction.status, transaction.transType || transaction.creditedAs)
  const isWithdrawReverted = status === TransactionStatus.REVERTED
  const isSubTypeWithdrawFeeRefund = transaction.subTypeKey === TransactionSubType.WITHDRAW_FEE_REFUND
  const isSubTypeWithdraw = transaction.subTypeKey === TransactionSubType.WITHDRAW
  const isInstantWithdraw = transaction.withdrawType === Mode.instant
  const isAicWithdraw = transaction.feeSavedReason === FEE_SAVED_REASON.AIC

  const [isStandardTimer, setIsStandardTimer] = useState(false)
  const [showTimer, setShowTimer] = useState(shouldFetchTransactionStatus(transaction))

  const withdrawMessages = WITHDRAW_MESSAGES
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
      {isWithdrawReverted
        ? (
          <WithdrawRevertedAnimation
            showWithdrawRevertedAnimation={showWithdrawRevertedAnimation}
            cashierTransactionListItemData={cashierTransactionListItemData}
            transaction={transaction}
            transactionType={transactionType}
            feeType={getFeeType}
            status={status}
            setShowWithdrawRevertedAnimationId={setShowWithdrawRevertedAnimationId}
            isNewWithdrawApi={isNewWithdrawApi}
          />
        )
        : (
          <CashierTransactionListItem
            title={cashierTransactionListItemData.title}
            transactionTime={cashierTransactionListItemData.time}
            amountText={cashierTransactionListItemData.amountText}
            amountSubText={cashierTransactionListItemData.amountSubText}
            amountType={cashierTransactionListItemData.amountType}
            isReward={cashierTransactionListItemData.isReward}
            CustomIcon={TransactionIconConfig[transaction.subTypeKey]?.[getTransactionDetailIconType(status)]}
            containerStyle={isWithdrawReverted && styles.WithdrawRevertedGap}
          />
        )}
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
          withdrawMessages={withdrawMessages}
          isAicWithdraw={isAicWithdraw}
          isNewWithdrawApi={isNewWithdrawApi}
        />
      )}

      {isSubTypeWithdraw && transaction.withdrawType === WithdrawalType.INSTANT && isTransactionInProgress(status) && (
        <CustomView style={showTimer ? styles.InstantWithdrawTimerMessageContainer : styles.InstantWithdrawMessageContainer}>
          <CustomText style={ styles.WithdrawRefundText}>
            {transaction.isFraud
              ? withdrawMessages.instant.fraudProcessing
              : transaction.feeDeducted > 0
                ? transaction.isRefunded
                  ? isTatBreached(transaction.date) ? withdrawMessages.instant.tatBreached + ' Tap to know more.' : instantWithdrawMessages.feeRefunded + ' Tap to know more.'
                  : instantWithdrawMessages.fee
                : isInstantWithdrawDelayed(transaction.feeRefundTime) ? withdrawMessages.instant.noFeeAfter10min : instantWithdrawMessages.noFee}
          </CustomText>

          {showTimer && (
            <InstantTimer
              source={'item'}
              transaction={transaction}
              refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading}
              setIsInstantTimer={setShowTimer}
            />
          )}
        </CustomView>
      )
      }
      { isSubTypeWithdraw && transaction.withdrawType === WithdrawalType.NORMAL && (status === TransactionStatus.IN_PROCESS || status === TransactionStatus.IN_PROCESS1) && (
        <CustomView style={styles.InstantWithdrawMessageContainer}>
          <CustomText style={styles.WithdrawRefundText}>
            { isTatBreached(transaction?.updatedTime) ? withdrawMessages.standard.initiatedTatBreached + ' Tap to know more.' : withdrawMessages.standard.initiated + ' Tap to know more.'}
          </CustomText>

          {showTimer && (
            <InstantTimer
              source={'item'}
              transaction={transaction}
              refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading}
              setIsInstantTimer={setShowTimer}
            />
          )}
        </CustomView>
      )
      }

      {isSubTypeWithdraw && isTransactionFailed(status) && <CustomView style={styles.FailedTextContainer}>
        <CustomText style={styles.FailedText}>
          { transaction.withdrawType === WithdrawalType.INSTANT ? withdrawMessages.instant.failed : transaction?.previousStatus === 'in-process' ? withdrawMessages.standard.reversedFromBank + ' Tap to know more.' : withdrawMessages.standard.rejected + ' Tap to know more.' }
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
