import { CardView, CashierTransactionListItem, CustomLinearGradient, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView, StatusStepper } from '@components'
import {
  PaymentStatus,
  TransactionStatus,
  TransactionSubType,
  WITHDRAW_FETCH_TIMEOUT,
  WITHDRAW_MESSAGES,
  WithdrawalType,
  getTransactionDetailIconType,
  isInstantWithdrawDelayed,
  isTatBreached,
  isTransactionFailed,
  isTransactionInProgress,
  isTransactionSuccess,
  shouldFetchTransactionStatus,
} from '@constants'
import { useTheme } from '@theme'
import { DATE_FORMAT, TIME_HANDS, formatDate, getDateDiffInMilliseconds } from '@utils'
import moment from 'moment'
import React, { useEffect, useRef, useState } from 'react'
import { TransactionIconConfig } from '../../../cashier-transactions-v2/components/transaction-list-item'
import { AutoTdsDeductionBreakup } from '../../../tax-ledger-reset/components/auto-tds-deduction-breakup/auto-tds-deduction-breakup'
import { makeStyles } from './withdraw-details.styles'
import { TransactionId } from '../transaction-id'
import { TransactionUtr } from '../transaction-utr'
import { SVGS } from '@assets'
import { WithdrawalBreakup } from '../withdrawal-breakup'

function standardTimeout(processedDate, currentDate): boolean {
  return processedDate <= currentDate
}
const getFraudDate = (date) => {
  const fraudDate = new Date(date)
  return formatDate(fraudDate.setDate(fraudDate.getDate() + 1), DATE_FORMAT.DD_MMM_YYYY)
}
export const WithdrawDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transactionDetails, transaction, cashierTransactionListItemData, status, instantWithdrawMessages, statusConfig, onReportIssues, onRevert } = props

  const isSubTypeWithdraw = transactionDetails.subTypeKey === TransactionSubType.WITHDRAW
  const isWithdrawReverted = status === TransactionStatus.REVERTED
  const isAutoTdsDeducted = transaction.subTypeKey === 'Auto_TDS_Deduction'
  const isSubTypeWithdrawFeeRefund = transactionDetails.subTypeKey === TransactionSubType.WITHDRAW_FEE_REFUND

  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())
  const [depositTimer, setDepositTimer] = useState('')
  const timer = useRef(null)
  const [standardWithdrawTimer, setStandardWithdrawTimer] = useState('')
  const standardWithdrawTimerRef = useRef()
  const [standardCurrentTime, setStandardCurrentTime] = useState(Date.now())

  const processedStandardDate = moment(transactionDetails?.createdDate).endOf('day').add(17, 'hours')
  const transactionTimeout = standardTimeout(processedStandardDate, new Date())
  const withdrawMessages = WITHDRAW_MESSAGES
  useEffect(() => {
    if (shouldFetchTransactionStatus(transaction)) {
      startTimer()
    } else {
      stopTimer()
    }
    return stopTimer
  }, [])

  useEffect(() => {
    if (transactionDetails.withdrawType === WithdrawalType.NORMAL && isTransactionInProgress(status)) {
      const txnDate = new Date(transaction.date)
      txnDate.setDate(txnDate.getDate() + 1)
      txnDate.setHours(23, 59, 59, 999)
      const timeRemaining = txnDate.getTime() - Date.now()
      if (timeRemaining > 0) {
        startTimerForStandardWithdraw()
      }
    }
    return stopTimerForStandardWithdraw
  }, [])

  useEffect(() => {
    if (shouldFetchTransactionStatus(transaction)) {
      const timeout = transactionDetails.feeRefundTime
        ? getDateDiffInMilliseconds(transactionDetails.date, transactionDetails.feeRefundTime)
        : WITHDRAW_FETCH_TIMEOUT
      const timer = timeout - getDateDiffInMilliseconds(transaction.date, currentTimestamp)

      const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
      const seconds = Math.max(totalSecondsRemaining % 60, 0)
      const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
      const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
      const transactionTimedOut = totalSecondsRemaining <= 0
      if (transactionTimedOut) {
        setDepositTimer('')
        stopTimer()
      } else {
        setDepositTimer(time)
      }
    } else {
      setDepositTimer('')
    }
  }, [currentTimestamp])

  useEffect(() => {
    if (transactionDetails.withdrawType === WithdrawalType.NORMAL) {
      const txnDate = new Date(transactionDetails.feeRefundTime)
      const curTime = Date.now()
      const timer = txnDate.getTime() - curTime
      const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
      if (totalSecondsRemaining > 0) {
        const hours = Math.floor(totalSecondsRemaining / 3600)
        const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
        const seconds = totalSecondsRemaining % 60
        const time = `${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`

        setStandardWithdrawTimer(time)
      } else {
        setStandardWithdrawTimer('')
        stopTimerForStandardWithdraw()
      }
    } else {
      setStandardWithdrawTimer('')
      stopTimerForStandardWithdraw()
    }
  }, [standardCurrentTime])

  const startTimer = () => {
    if (timer.current) return null
    setCurrentTimeStamp(Date.now())
    timer.current = setInterval(() => {
      setCurrentTimeStamp(Date.now())
    }, 1000)
  }

  const stopTimer = () => {
    clearInterval(timer.current)
    timer.current = null
  }

  const startTimerForStandardWithdraw = () => {
    standardWithdrawTimerRef.current = setInterval(() => {
      setStandardCurrentTime(Date.now())
    }, 1000)
  }

  const stopTimerForStandardWithdraw = () => {
    clearInterval(standardWithdrawTimerRef.current)
    standardWithdrawTimerRef.current = null
  }

  const isStandardWithdrawRejected = status === TransactionStatus.REJECTED

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          CustomIcon={TransactionIconConfig[transactionDetails.subTypeKey]?.[getTransactionDetailIconType(status)]}
          amountType={cashierTransactionListItemData.amountType}
        />

        {isAutoTdsDeducted && <AutoTdsDeductionBreakup data={transactionDetails} />}

        {isSubTypeWithdraw && !isTransactionFailed(status) && !isWithdrawReverted && (
          <>
            <CustomView style={styles.BankDetailsContainer}>
              <CustomText style={styles.BankDetailsSubText}>
                {isTransactionSuccess(status) ? 'Paid To ' : 'Paying To '}
                <CustomText style={styles.FontMedium}>
                  {transactionDetails.bankName || transactionDetails.paidMode}
                  {transactionDetails.paidTo ? ' - ' + transactionDetails.paidTo : ''}
                </CustomText>
              </CustomText>
            </CustomView>
          </>
        )}

        {isSubTypeWithdraw && transactionDetails.withdrawType === WithdrawalType.INSTANT && isTransactionInProgress(status) && (
          <CustomView style={styles.InstantWithdrawMessageContainer}>
            <CustomText style={styles.WithdrawMessageText}>
              {transaction.isFraud ? withdrawMessages.instant.fraudProcessingDetail.replace("hh_mm_A_DD_MMM_YY", "4:59PM, " + getFraudDate(transaction.date))
                : transactionDetails.feeDeducted > 0
                  ? transactionDetails.isRefunded
                    ? isTatBreached(transaction.date) ? withdrawMessages.instant.tatBreachedDetail : withdrawMessages.instant.feeRefundedDetail
                    : instantWithdrawMessages.fee
                  : isInstantWithdrawDelayed(transactionDetails.feeRefundTime) ? withdrawMessages.instant.noFeeAfter10minDetail : instantWithdrawMessages.noFee }
            </CustomText>
            {!!depositTimer && (
              <CustomView style={styles.Timer}>
                <CustomText style={styles.TimerText}>{depositTimer}</CustomText>
              </CustomView>
            )}
          </CustomView>
        )}

        {isSubTypeWithdraw &&
          transactionDetails.withdrawType === WithdrawalType.NORMAL &&
          isTransactionInProgress(status) &&
          standardWithdrawTimer && (
            <CustomView style={styles.InstantWithdrawMessageContainer}>
              <CustomText style={styles.WithdrawMessageText}>{'Estimated resolution time'}</CustomText>
              {!!standardWithdrawTimer && (
                <CustomView style={styles.StandardWithdrawTimer}>
                  <CustomText style={styles.TimerText}>{standardWithdrawTimer}</CustomText>
                </CustomView>
              )}
            </CustomView>
        )}

        {isSubTypeWithdraw && transactionDetails.withdrawType !== WithdrawalType.INSTANT && !isWithdrawReverted ? (
          <StatusStepper
            transactionTimeout={transactionTimeout}
            paymentStatus={status.toLowerCase()}
            previousStatus={transactionDetails?.previousStatus}
            processedDate={transactionDetails?.feeRefundTime}
          />
        ) : null}

        {isSubTypeWithdraw && isTransactionFailed(status) && (
          <CustomView style={styles.FailedTextContainer}>
            <CustomText style={styles.FailedText}>
              {transactionDetails.withdrawType === WithdrawalType.INSTANT
                ? withdrawMessages.instant.failedDetail
                : transactionDetails?.previousStatus === PaymentStatus.PENDING
                  ? withdrawMessages.standard.rejectedDetail
                  : withdrawMessages.standard.reversedFromBankDetail}
            </CustomText>
          </CustomView>
        )}

        {isSubTypeWithdraw &&
          transactionDetails.withdrawType === WithdrawalType.NORMAL
          ? isTransactionInProgress(status) &&
          status === TransactionStatus.PENDING
            ? (
              <CustomView style={styles.InstantWithdrawMessageContainer}>
                <CustomText style={styles.WithdrawMessageText}>
                  {
                    transaction.isFraud ? withdrawMessages.instant.fraudProcessingDetail.replace("hh_mm_A_DD_MMM_YY", "4:59PM, " + getFraudDate(transaction.date))
                      : standardWithdrawTimer ? withdrawMessages.standard.placed.replace('hh_mm_A_DD_MMM_YY', formatDate(transaction?.feeRefundTime, DATE_FORMAT.hh_mm_A_DD_MMM_YY)) : withdrawMessages.standard.placedTatBreachedDetail
                  }
                </CustomText>
              </CustomView>
              )
            : (status === TransactionStatus.IN_PROCESS || status === TransactionStatus.IN_PROCESS1) && (
              <CustomView style={styles.InstantWithdrawMessageContainer}>
                <CustomText style={styles.WithdrawMessageText}>
                  {
                    isTatBreached(transactionDetails.updatedDate) ? withdrawMessages.standard.initiatedTatBreachedDetail : withdrawMessages.standard.initiatedDetail
                  }
                </CustomText>
              </CustomView>
              )
          : null
        }
        {isSubTypeWithdrawFeeRefund && (
          <CustomView style={styles.WithdrawFeeRefundContainer}>
            <CustomText style={styles.WithdrawMessageText}>{'Amount has been refunded to your PokerBaazi wallet.'}</CustomText>
          </CustomView>
        )}

        {isWithdrawReverted && (
          <CustomView style={styles.WithdrawFeeRefundContainer}>
            <CustomText
              style={styles.WithdrawMessageText}
            >{`This withdrawal was reverted by you on ${cashierTransactionListItemData.time}.`}</CustomText>
          </CustomView>
        )}

        {isSubTypeWithdraw && status !== TransactionStatus.FAILED && !isStandardWithdrawRejected && !isWithdrawReverted && <WithdrawalBreakup transaction={transactionDetails} />}
        <CustomView style={styles.UtrIdContainer}>
        {isSubTypeWithdraw && transactionDetails?.utr && <TransactionUtr utr={transactionDetails?.utr} />}
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
        </CustomView>
      </CustomScrollView>
      {isSubTypeWithdraw && statusConfig.showRevert && !transaction.isFraud && transactionDetails.withdrawType === WithdrawalType.NORMAL && (
        <CardView style={[styles.BottomCTAContainer, styles.PaddingReset]}>
          {
            <CustomView style={styles.RevertContainer}>
              <CustomLinearGradient colors={[colors.palette.blueEE, colors.palette.blueF4F]} style= {styles.RevertMessageContainer}>
                  <CustomText style={styles.RevertMsgText}>
                      {'Full amount will be refunded on revert'}
                  </CustomText>
              </CustomLinearGradient>
              <CustomTouchableOpacity style={styles.RepeatButton} onPress={onRevert}>
                <SVGS.RepeatIcon />
                <CustomText style={styles.RepeatText}>{'Revert'}</CustomText>
              </CustomTouchableOpacity>
            </CustomView>
          }
        </CardView>
      )}
    </CustomView>
  )
}
