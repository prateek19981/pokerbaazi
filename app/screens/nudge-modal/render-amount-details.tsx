import React from 'react'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { View } from 'react-native'

import {
  CustomText,
  CustomView
} from '@components'
import {
  TransactionType,
  WithdrawalType
} from '@constants'
import VerifiedIcon from './assets/verified-icon.svg'

import { InstantWithdrawTagAnimation } from '../../components/instant-withdrawal/instant-withdrawal'
import { makeStyles } from './render-amount-details.styles'

const truncateAccountName = (str) => {
  const match = str?.split('_')
  const result = match.length > 1 ? match[1] : match[0]
  return result
}
const truncateUpiName = (str) => {
  const match = str?.split('@')
  const result = match[0].slice(0, 2) + 'XX@' + match[1]
  return result
}

export const RenderAmountDetails = ({ transaction, isReverted, isFailed, isSuccess, isPending }) => {
  const store = useStores()
  const { colors, isDark } = useTheme()

  const styles = makeStyles(colors, isDark)

  const { account: bankDetails } = store.UserStore

  let bankTitle = ''
  let bankDescription = ''
  if (transaction?.transactionType === TransactionType.DEPOSIT) {
    bankTitle = transaction?.paymentMethod
    bankDescription = transaction?.paymentAccountDetails?.accountName !== transaction.paymentMethod && transaction?.paymentAccountDetails?.accountName !== 'NA' && transaction?.paymentAccountDetails?.accountName !== 'razorpay' ? truncateAccountName(transaction?.paymentAccountDetails?.accountName) : ''
  }
  else if (transaction?.transactionType === TransactionType.WITHDRAWALS) {
    bankTitle = transaction?.paymentAccountDetails?.accountName !== '' ? transaction?.paymentAccountDetails?.accountName : transaction?.paymentReceivingMode === 'BANK' || transaction?.paymentReceivingMode === ''
      ? bankDetails?.bankName
      : truncateUpiName(bankDetails?.upi)
    bankDescription =
          transaction?.paymentAccountDetails?.accountNo !== '' && transaction?.paymentReceivingMode === 'BANK'
            ? transaction?.paymentAccountDetails?.accountNo
            : transaction?.paymentReceivingMode === 'BANK' || transaction?.paymentReceivingMode === ''
              ? bankDetails?.accountNumber.slice(-4)
              : ''
  }
  const actualFeeAmountValue = ((transaction?.withdrawalFeeAmount !== transaction?.discountAppliedOnFeeAmount) || transaction?.isRefunded) && transaction?.withdrawalFeeAmount > '0.00' ? '\u20B9' + Number(transaction?.withdrawalFeeAmount) : ''
  const FreeOrRefundedTextValue = (transaction?.discountAppliedOnFeeAmount === '' || transaction?.discountAppliedOnFeeAmount === '0.00') && (transaction?.withdrawalFeeAmount > '0.00' || transaction?.discountAppliedOnFeeAmount === '0.00')
    ? 'Free'
    : transaction?.isRefunded && transaction?.discountAppliedOnFeeAmount > '0.00'
      ? 'Refunded'
      : ''
  const discountedFeeValue = transaction?.discountAppliedOnFeeAmount > '0.00' && !transaction?.isRefunded
    ? '\u20B9' + Number(transaction?.discountAppliedOnFeeAmount) : ''
  return (
      <CustomView
        style={[
          styles.AmountDetailsContainer,
          isFailed || isReverted
            ? styles.Padding14
            : transaction?.transactionType === TransactionType.WITHDRAWALS && transaction?.processType === WithdrawalType.INSTANT
              ? styles.Padding34
              : {},
        ]}
      >
        {transaction?.transactionType === TransactionType.WITHDRAWALS && transaction?.processType === WithdrawalType.INSTANT && !isFailed && (
          <InstantWithdrawTagAnimation showLineThrough={transaction?.isRefunded} />
        )}

        <CustomView style={styles.FlexDirectionRow}>
          <CustomView style={isFailed || isReverted ? styles.AmountContainer : {}}>
            <CustomText style={styles.AmountTitle}>
              {transaction?.transactionType === TransactionType.DEPOSIT
                ? isPending
                  ? 'To Be Deposited'
                  : isSuccess
                    ? 'Paid Amount'
                    : 'Requested amount'
                : isSuccess
                  ? 'Paid Amount'
                  : isPending
                    ? 'To be paid'
                    : 'Requested Amount'}
            </CustomText>
            <CustomText
              style={[
                styles.Amount,
                transaction?.transactionType === TransactionType.DEPOSIT ? styles.GreenAmount : {},
              ]}
            >
              ₹{`${Number(transaction?.amount)}`}
            </CustomText>
            {isSuccess && (
              <View style={styles.closingBalanceContainer}>
                <CustomText style={styles.closingBalanceText}>Closing Balance </CustomText>
                <CustomText style={styles.closingBalanceAmount}>₹{`${Number(transaction?.closingBalance)}`}</CustomText>
              </View>
            )}
          </CustomView>
          {!isFailed && !isReverted && !!bankTitle && (
            <CustomView style={styles.AccountContainer}>

                <CustomText style={styles.AmountTitle}>
                  {transaction?.transactionType === TransactionType.WITHDRAWALS && isPending
                    ? 'Paying to'
                    : transaction?.transactionType === TransactionType.WITHDRAWALS && isSuccess
                      ? 'Paid to'
                      : transaction?.transactionType === TransactionType.DEPOSIT && isPending
                        ? 'Paying from'
                        : transaction?.transactionType === TransactionType.DEPOSIT && isSuccess
                          ? 'Paid from'
                          : ''}
                </CustomText>

               <CustomText style={styles.BankName}>{bankTitle}</CustomText>
              <CustomView style={styles.AccountNoContainer}>
                <CustomText style={styles.AccountNo}>
                {(transaction?.paymentReceivingMode === 'BANK' || transaction.paymentMethod === 'Debit Card' || transaction.paymentMethod === 'Credit Card' ? 'XXXX XXXX ' : '') + bankDescription}
                </CustomText>
                {bankDescription && (transaction?.paymentReceivingMode === 'BANK' || transaction.paymentMethod === 'Debit Card' || transaction.paymentMethod === 'Credit Card') && <VerifiedIcon />}
              </CustomView>
            </CustomView>
          )}
        </CustomView>

        {!isFailed && !isReverted && transaction?.transactionType === TransactionType.WITHDRAWALS ? (
          <View>
            <View style={styles.DashContainer}>
              {Array(50)
                .fill(0)
                .map((_, i) => (
                  <View key={`dash-${i}`} style={styles.Dash} />
                ))}
            </View>
            <CustomView style={styles.FlexDirectionRowBottom}>
              <CustomView>
                <CustomView style={styles.rowContainer}>
                  {actualFeeAmountValue && <CustomText
                    style={[
                      styles.feeAmountText,
                      actualFeeAmountValue ? styles.strikeText : {},
                    ]}
                  >

                    {actualFeeAmountValue}
                  </CustomText>}
                {FreeOrRefundedTextValue && <CustomText style={styles.freeText}>
                    {FreeOrRefundedTextValue}
                  </CustomText>}
                 {discountedFeeValue && <CustomText style={styles.feeAmountText}>
                   {discountedFeeValue }
                  </CustomText>}
                </CustomView>
                <CustomText style={styles.feeApplicableText}>{isSuccess ? 'Fee Deducted' : 'Fee Applicable'}</CustomText>
              </CustomView>

              <CustomView>
                <CustomText style={styles.feeAmountText}>
                  {'\u20B9'}
                  {transaction?.tdsAmount}
                </CustomText>
                <CustomText style={styles.feeApplicableText}>{isSuccess ? 'TDS Deducted' : 'TDS Applicable'}</CustomText>
              </CustomView>

              <CustomView>
                <CustomText style={styles.feeAmountText}>
                  {'\u20B9'}
                  {transaction?.paidAmount}
                </CustomText>
                <CustomText style={styles.feeApplicableText}>Net Payable</CustomText>
              </CustomView>
            </CustomView>
          </View>
        ) : null}
      </CustomView>
  )
}
