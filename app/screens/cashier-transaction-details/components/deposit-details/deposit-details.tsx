import { SVGS } from '@assets'
import {
  CardView,
  CashierTransactionListItem,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  DepositBreakupGst,
  Icon,
} from '@components'
import {
  DEPOSIT_FETCH_TIMEOUT,
  getTransactionDetailIconType,
  isTransactionFailed,
  isTransactionInProgress,
  isTransactionSuccess,
  shouldFetchTransactionStatus,
} from '@constants'
import Clipboard from '@react-native-clipboard/clipboard'
import { useTheme } from '@theme'
import { getDateDiffInMilliseconds } from '@utils'
import React, { useEffect, useRef, useState } from 'react'
import { DepositCodeDetails } from '../../../cashier-payment-status/cashier-payment-status'
import { TransactionIconConfig } from '../../../cashier-transactions-v2/components/transaction-list-item'
import { makeStyles } from './deposit-details.styles'
import { TransactionId } from '../transaction-id'
import { ActivityIndicator } from 'react-native'

export const DepositDetails = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transactionDetails, transaction, cashierTransactionListItemData, status, ticketRedirection, onReportIssues, downloadingInvoice, downloadInvoice, onRepeatDeposit, repeatDepositLoading } = props

  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())
  const [depositTimer, setDepositTimer] = useState('')
  const [isCopied, setCopied] = useState(false)
  const copiedTimer = useRef()
  const timer = useRef(null)

  useEffect(() => {
    if (shouldFetchTransactionStatus(transaction)) {
      startTimer()
    } else {
      stopTimer()
    }
    return stopTimer
  }, [])

  useEffect(() => {
    if (shouldFetchTransactionStatus(transaction)) {
      const timeout = DEPOSIT_FETCH_TIMEOUT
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

  const onCopyTransactionIdPress = () => {
    if (timer.current) {
      clearTimeout(timer.current)
    }
    Clipboard.setString(String(transactionDetails.paymentGatewayTxnId))
    setCopied(true)
    copiedTimer.current = setTimeout(() => {
      setCopied(false)
    }, 3000)
  }

  return (
    <CustomView style={styles.Container}>
      <CustomScrollView>
        {isTransactionInProgress(status) && !!depositTimer && (
          <CustomView style={styles.DepositTimerContainer}>
            <Icon name={'edit-time'} color={colors.palette.redF27} />
            <CustomText style={styles.DepositTimerText}>{depositTimer}</CustomText>
          </CustomView>
        )}
        <CashierTransactionListItem
          title={cashierTransactionListItemData.title}
          transactionTime={cashierTransactionListItemData.time}
          amountText={cashierTransactionListItemData.amountText}
          amountSubText={cashierTransactionListItemData.amountSubText}
          amountType={cashierTransactionListItemData.amountType}
          CustomIcon={TransactionIconConfig['Deposit']?.[getTransactionDetailIconType(status)]}
        />
        {!isTransactionFailed(status) && (
          <>
            {transactionDetails.paymentMethod !== 'NA' && (
              <CustomView style={styles.BankDetailsContainer}>
                <CustomText style={styles.BankDetailsSubText}>
                  {isTransactionSuccess(status) ? 'Paid via ' : 'Paying via '}
                  <CustomText style={styles.FontMedium}>
                    {transactionDetails.paymentMethod}
                    {transactionDetails.paidVia !== transactionDetails.paymentMethod &&
                    transactionDetails.paidVia !== 'NA' &&
                    transactionDetails.paidVia !== 'razorpay'
                      ? ' - ' + transactionDetails.paidVia
                      : ''}
                  </CustomText>
                </CustomText>
              </CustomView>
            )}

            {!!transactionDetails.amountToBeCredited && (
              <DepositBreakupGst data={transactionDetails} containerStyle={styles.BreakupContainer} />
            )}

            <DepositCodeDetails data={transactionDetails} ticketRedirection={ticketRedirection} />
          </>
        )}
        {isTransactionFailed(status) && (
          <CustomView style={styles.FailedTextContainer}>
            {!!transactionDetails.paymentGatewayTxnId && (
              <CustomView>
                <CustomView style={styles.RowCenter}>
                  <CustomText numberOfLines={1} style={styles.TransactionId}>
                    Transaction ID: {transactionDetails.paymentGatewayTxnId}
                  </CustomText>
                  <CustomTouchableOpacity activeOpacity={1} onPress={onCopyTransactionIdPress} style={styles.RowCenter}>
                    <SVGS.CopyIcon color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
                    {isCopied && <CustomText style={styles.CopiedText}>{'COPIED '}</CustomText>}
                  </CustomTouchableOpacity>
                </CustomView>
                <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
                  ------------------------------------------------------------------------------------------------------------------------------
                </CustomText>
              </CustomView>
            )}
            <CustomText style={styles.FailedText}>
              {`If money was deducted from your bank account, kindly contact your bank ${
                transactionDetails.paymentGatewayTxnId ? ' with the Transaction ID' : ''
              }.`}
            </CustomText>
          </CustomView>
        )}
        <TransactionId transactionId={transaction.transId} onReportIssues={onReportIssues} transaction={transaction} />
      </CustomScrollView>
      {!isTransactionInProgress(status) && (
        <CardView style={styles.BottomCTAContainer}>
          {isTransactionSuccess(status) && getDateDiffInMilliseconds('2023-10-01 00:00:00', transaction.date) > 0 && (
            <CustomTouchableOpacity style={styles.InvoiceButton} onPress={downloadInvoice}>
              {downloadingInvoice ? (
                <ActivityIndicator size={'small'} color={colors.inverseLoaderColor} />
              ) : (
                <>
                  <SVGS.DownloadIcon1 />
                  <CustomText style={styles.InvoiceText}>{'Invoice'}</CustomText>
                </>
              )}
            </CustomTouchableOpacity>
          )}
          {(isTransactionFailed(status) || (isTransactionSuccess(status) && transactionDetails?.subTypeKey !== "affiliate_deposit")) && (
            <CustomTouchableOpacity onPress={onRepeatDeposit} style={styles.RepeatButton}>
              {repeatDepositLoading ? (
                <ActivityIndicator size={'small'} color={colors.palette.white} />
              ) : (
                <>
                  <SVGS.RepeatIcon />
                  <CustomText style={styles.RepeatText}>{isTransactionFailed(status) ? 'Retry' : 'Repeat'}</CustomText>
                </>
              )}
            </CustomTouchableOpacity>
          )}
        </CardView>
      )}
    </CustomView>
  )
}
