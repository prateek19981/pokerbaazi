import React from 'react'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { DIALOG_STATE, TransactionType, WithdrawalType, isTdsDeducted } from '@constants'
import VerifiedIcon from './assets/verified-icon.svg'

import { InstantWithdrawTagAnimation } from '../../components/instant-withdrawal/instant-withdrawal'
import { makeStyles } from './render-amount-details.styles'
import DeductionModalSummary from './deduction-modal'

const screenId = 'Home'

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

export const RenderAmountDetails = ({ transaction, isReverted, isFailed, isSuccess, isPending, status }) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { account: bankDetails } = store.UserStore
  const { withdrawLimits } = store.WithDrawStore

  const openDeductionInfo = async () => {
    if (!withdrawLimits.length) await store.WithDrawStore.getWithdrawLimits()
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.DeductionsInfoHeader',
      style: styles.SupportMailText,
      renderCustomView: DeductionModalSummary,
    })
  }
  let bankTitle = ''
  let bankDescription = ''
  if (transaction?.transactionType === TransactionType.DEPOSIT) {
    bankTitle = transaction?.paymentMethod
    bankDescription =
      transaction?.paymentAccountDetails?.accountName !== transaction.paymentMethod &&
      transaction?.paymentAccountDetails?.accountName !== 'NA' &&
      transaction?.paymentAccountDetails?.accountName !== 'razorpay'
        ? truncateAccountName(transaction?.paymentAccountDetails?.accountName)
        : ''
  } else if (transaction?.transactionType === TransactionType.WITHDRAWALS) {
    bankTitle =
      transaction?.paymentAccountDetails?.accountName !== ''
        ? transaction?.paymentAccountDetails?.accountName
        : transaction?.paymentReceivingMode === 'BANK' || transaction?.paymentReceivingMode === ''
          ? bankDetails?.bankName
          : truncateUpiName(bankDetails?.upi)
    bankDescription =
      transaction?.paymentAccountDetails?.accountNo !== '' && transaction?.paymentReceivingMode === 'BANK'
        ? transaction?.paymentAccountDetails?.accountNo
        : transaction?.paymentReceivingMode === 'BANK' || transaction?.paymentReceivingMode === ''
          ? bankDetails?.accountNumber.slice(-4)
          : ''
  }
  const actualFeeAmountValue =
    (transaction?.withdrawalFeeAmount !== transaction?.discountAppliedOnFeeAmount || transaction?.isRefunded) &&
    transaction?.withdrawalFeeAmount > '0.00'
      ? '\u20B9' + Number(transaction?.withdrawalFeeAmount)
      : ''
  const FreeOrRefundedTextValue =
    (transaction?.discountAppliedOnFeeAmount === '' || transaction?.discountAppliedOnFeeAmount === '0.00') &&
    (transaction?.withdrawalFeeAmount > '0.00' || transaction?.discountAppliedOnFeeAmount === '0.00')
      ? 'Free'
      : transaction?.isRefunded && transaction?.discountAppliedOnFeeAmount > '0.00'
        ? 'Refunded'
        : ''
  const discountedFeeValue =
    transaction?.discountAppliedOnFeeAmount > '0.00' && !transaction?.isRefunded
      ? '\u20B9' + Number(transaction?.discountAppliedOnFeeAmount)
      : ''
  const strikeOffValue = transaction?.isRefunded ? transaction.discountAppliedOnFeeAmount : actualFeeAmountValue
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

      <CustomView style={[styles.FlexDirectionRow, transaction?.processType === WithdrawalType.NORMAL ? styles.marginTop20 : {}]}>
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
                  ? 'Withdrawal Requested'
                  : 'Requested Amount'}
          </CustomText>
          <CustomText style={[styles.Amount, transaction?.transactionType === TransactionType.DEPOSIT ? styles.GreenAmount : {}]}>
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
                {(transaction?.paymentReceivingMode === 'BANK' ||
                transaction.paymentMethod === 'Debit Card' ||
                transaction.paymentMethod === 'Credit Card'
                  ? 'XXXX XXXX '
                  : '') + bankDescription}
              </CustomText>
              {bankDescription &&
                (transaction?.paymentReceivingMode === 'BANK' ||
                  transaction.paymentMethod === 'Debit Card' ||
                  transaction.paymentMethod === 'Credit Card') && <VerifiedIcon />}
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
          <CustomView style={styles.RowCentered}>
            <CustomText style={styles.BreakupHeaderText}>Deductions </CustomText>
            <CustomTouchableOpacity onPress={openDeductionInfo} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
            </CustomTouchableOpacity>
          </CustomView>
          <CustomView style={styles.FlexDirectionRowBottom}>
            <CustomView style={[styles.TextContainer, styles.FeeBorderBottom]}>
              <CustomView>
                <CustomText style={[styles.feeApplicableText, styles.FeeApplicableColor]}>
                  {transaction?.processType === WithdrawalType.INSTANT ? 'Instant' : 'Standard'}
                  {` withdrawal`}
                </CustomText>
                <CustomText style={[styles.feeApplicableText, styles.FeeApplicableColor]}>
                  {` fee ${transaction?.rateOfFeeApplicable ? '@' + transaction?.rateOfFeeApplicable + '%' : ''}`}
                </CustomText>
              </CustomView>
              <CustomView style={styles.RowContainer}>
                {strikeOffValue && (
                  <CustomText style={[styles.feeAmountText, strikeOffValue ? styles.strikeText : {}]}>{strikeOffValue}</CustomText>
                )}
                {FreeOrRefundedTextValue && <CustomText style={styles.freeText}>{FreeOrRefundedTextValue}</CustomText>}
                {discountedFeeValue && <CustomText style={styles.feeAmountText}>{`-${discountedFeeValue}`}</CustomText>}
              </CustomView>
            </CustomView>

            <CustomView style={styles.TextContainer}>
              <CustomText style={[styles.feeApplicableText, styles.FeeApplicableColor]}>
                {isTdsDeducted(transaction?.paymentStatus) ? 'TDS Deducted' : 'TDS Applicable'}
              </CustomText>
              <CustomText style={[styles.feeAmountText, styles.MarginTop4]}>
                {transaction?.processType === WithdrawalType.NORMAL && !isTdsDeducted(transaction?.paymentStatus)
                  ? 'To be calculated'
                  : '\u20B9' + transaction?.tdsAmount}
              </CustomText>
            </CustomView>
            {transaction?.processType === WithdrawalType.INSTANT || isSuccess || isTdsDeducted(transaction?.paymentStatus) ? (
              <CustomView style={styles.TDSDetails}>
                <CustomView style={[styles.TDSDetailsWrapper, styles.MarginBottom10]}>
                  <CustomText style={styles.TDSDetailsText}>TDS exemption limit</CustomText>
                  <CustomText style={styles.TDSDetailsText}>{`\u20B9${+(
                    +transaction.amount - +(transaction.tdsAmount / 0.3).toFixed(2)
                  ).toFixed(2)}`}</CustomText>
                </CustomView>
                <CustomView style={[styles.TDSDetailsWrapper, styles.MarginBottom10]}>
                  <CustomText style={styles.TDSDetailsText}>Taxable amount</CustomText>
                  <CustomText style={styles.TDSDetailsText}>{`\u20B9${+(transaction.tdsAmount / 0.3).toFixed(2)}`}</CustomText>
                </CustomView>
                <CustomView style={styles.TDSDetailsWrapper}>
                  <CustomText style={styles.TDSDetailsText}>TDS on winnings @30%</CustomText>
                  <CustomText style={styles.TDSDetailsText}>{`\u20B9${transaction.tdsAmount}`}</CustomText>
                </CustomView>
              </CustomView>
            ) : null}
          </CustomView>
          {transaction?.processType === WithdrawalType.NORMAL && !isTdsDeducted(transaction?.paymentStatus) ? (
            <CustomView style={styles.TdsApplicable}>
              <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon} />
              <CustomText style={styles.TdsText}>
                TDS will be calculated as per your tax ledger at the time of processing your request
              </CustomText>
            </CustomView>
          ) : null}

          {isTdsDeducted(transaction?.paymentStatus) || transaction?.processType === WithdrawalType.INSTANT ? (
            <CustomView style={[styles.TextContainer, styles.TotalAmountContainer]}>
              <CustomText style={[styles.feeApplicableText, styles.TotalAmountPaid]}>
                {!isTdsDeducted(transaction?.paymentStatus) && transaction?.processType === WithdrawalType.NORMAL
                  ? 'Net Payable'
                  : 'Net Paid'}
              </CustomText>
              <CustomText style={[styles.feeAmountText, styles.MarginTop4]}>
                {'\u20B9'}
                {transaction?.paidAmount}
              </CustomText>
            </CustomView>
          ) : null}
        </View>
      ) : null}
    </CustomView>
  )
}
