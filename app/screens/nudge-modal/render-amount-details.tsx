import React from 'react'

import { useStores } from '@models'
import { useTheme } from '@theme'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, CustomView, Icon, DeductionLimitModal, TdsBonus } from '@components'
import { DIALOG_STATE, TransactionType, WithdrawalType, isTdsDeducted } from '@constants'

import { InstantWithdrawTagAnimation } from '../../components/instant-withdrawal/instant-withdrawal'
import { makeStyles } from './render-amount-details.styles'
import { SVGS } from '@assets'

const screenId = 'Home'

const truncateAccountName = (str) => {
  const match = str?.split('_')
  const result = match.length > 1 ? match[1] : match[0]
  return result
}
const truncateUpiName = (str) => {
  const match = str?.split('@')
  const result = match?.length == 2 ? match[0]?.slice(0, 2) + 'XX@' + match[1] : str
  return result
}

export const RenderAmountDetails = ({ transaction, isReverted, isFailed, isSuccess, isPending }) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isNewWithdrawApi = store.AppStaticConfigStore.cashierConfig.isNewWithdrawApi

  const { account: bankDetails } = store.UserStore
  const { withdrawLimits } = store.WithDrawStore

  const openDeductionInfo = async () => {
    if (!withdrawLimits.length) await store.WithDrawStore.getWithdrawLimits()
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.DeductionsInfoHeader',
      style: styles.SupportMailText,
      renderCustomView: DeductionLimitModal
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
    const accountTitle =
      transaction?.paymentReceivingMode === 'BANK' || transaction?.paymentReceivingMode === ''
        ? bankDetails?.bankName
        : truncateUpiName(bankDetails?.upi)
    bankTitle = transaction?.paymentAccountDetails?.accountName !== '' ? transaction?.paymentAccountDetails?.accountName : accountTitle
    const accountDescription =
      transaction?.paymentReceivingMode === 'BANK' || transaction?.paymentReceivingMode === '' ? bankDetails?.accountNumber?.slice(-4) : ''
    bankDescription =
      transaction?.paymentAccountDetails?.accountNo !== '' && transaction?.paymentReceivingMode === 'BANK'
        ? transaction?.paymentAccountDetails?.accountNo
        : accountDescription
  }
  const actualFeeAmountValue =
    (transaction?.withdrawalFeeAmount !== transaction?.discountAppliedOnFeeAmount || transaction?.isRefunded) &&
      transaction?.withdrawalFeeAmount > '0.00'
      ? '\u20B9' + Number(transaction?.withdrawalFeeAmount)
      : ''

  const feeRefundedText = transaction?.isRefunded && transaction?.discountAppliedOnFeeAmount > '0.00' ? 'Refunded' : ''
  const isWithdrawlFeeFree = transaction?.rateOfDiscountApplicable <= 0 || +transaction?.withdrawalFeeAmount <= 0
  const FreeOrRefundedTextValue =
    (transaction?.discountAppliedOnFeeAmount === '' || transaction?.discountAppliedOnFeeAmount === '0.00') &&
      (transaction?.withdrawalFeeAmount > '0.00' || transaction?.discountAppliedOnFeeAmount === '0.00')
      ? 'FREE'
      : feeRefundedText
  const discountedFeeValue =
    transaction?.discountAppliedOnFeeAmount > '0.00' && !transaction?.isRefunded
      ? '\u20B9' + Number(transaction?.discountAppliedOnFeeAmount)
      : ''
  const strikeOffValue = transaction?.isRefunded ? transaction.discountAppliedOnFeeAmount : actualFeeAmountValue
  const getPayViaText = () => {
    let viaText = ''
    if (transaction?.transactionType === TransactionType.WITHDRAWALS && isPending) {
      viaText = 'Paying to'
    } else if (transaction?.transactionType === TransactionType.WITHDRAWALS && isSuccess) {
      viaText = 'Paid to'
    } else if (transaction?.transactionType === TransactionType.DEPOSIT && isPending) {
      viaText = 'Paying from'
    } else if (transaction?.transactionType === TransactionType.DEPOSIT && isSuccess) {
      viaText = 'Paid from'
    }
    return viaText
  }
  const tdsExemptionLimit = transaction?.tdsExemptionLimit !== undefined
    ? transaction?.tdsExemptionLimit
    : transaction?.tdsWasDeductedAfterFee
      ? +(+transaction.amount - +(transaction.tdsAmount / 0.3).toFixed(2) - +transaction?.discountAppliedOnFeeAmount).toFixed(2)
      : +(+transaction.amount - +(transaction.tdsAmount / 0.3).toFixed(2)).toFixed(2)
  const getAmountText = () => {
    let amountText = 'Requested amount'
    if (transaction?.transactionType === TransactionType.DEPOSIT) {
      if (isPending) {
        amountText = 'To Be Deposited'
      } else {
        amountText = isSuccess ? 'Paid Amount' : 'Requested amount'
      }
    } else {
      amountText = isPending ? 'Withdrawal Requested' : 'Requested Amount'
    }
    return amountText
  }
  const withdrawalInstantStyle =
    transaction?.transactionType === TransactionType.WITHDRAWALS && transaction?.processType === WithdrawalType.INSTANT
      ? styles.Padding34
      : {}
  const depositPendingStyle = transaction?.transactionType === TransactionType.DEPOSIT && isPending ? styles.PaddingVertical16 : {}
  const withdrawalNormalStyle = transaction?.processType === WithdrawalType.NORMAL ? styles.marginTop20 : {}

  const renderDiscountedFeeRate = () => {
    if (!transaction?.rateOfFeeApplicable || transaction?.isRefunded) return null

    const rateOfDiscountApplicable = transaction.rateOfDiscountApplicable
    const rateOfFeeApplicable = transaction.rateOfFeeApplicable
    return (
      <>
        {(rateOfDiscountApplicable < rateOfFeeApplicable || isWithdrawlFeeFree) && (
          <CustomText style={styles.StrikeThroughText}>@{rateOfFeeApplicable}%</CustomText>
        )}
        {rateOfDiscountApplicable > 0 && !isWithdrawlFeeFree
          ? (
            <CustomText> @{rateOfDiscountApplicable}%</CustomText>
          )
          : (
            <CustomText style={styles.GreenText}>{' FREE'}</CustomText>
          )}
      </>
    )
  }

  return (
    <CustomView style={[styles.AmountDetailsContainer, isFailed || isReverted ? styles.Padding14 : withdrawalInstantStyle]}>
      {transaction?.transactionType === TransactionType.WITHDRAWALS && transaction?.processType === WithdrawalType.INSTANT && !isFailed && (
        <InstantWithdrawTagAnimation showLineThrough={transaction?.isRefunded} />
      )}

      <CustomView style={[styles.FlexDirectionRow, withdrawalNormalStyle, depositPendingStyle]}>
        <CustomView style={isFailed || isReverted ? styles.AmountContainer : {}}>
          <CustomText style={styles.AmountTitle}>{getAmountText()}</CustomText>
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
            <CustomText style={styles.AmountTitle}>{getPayViaText()}</CustomText>
            <CustomText style={styles.BankName} numberOfLines={1}>
              {bankTitle}
            </CustomText>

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
                  transaction.paymentMethod === 'Credit Card') && <SVGS.VerifiedIcon />}
            </CustomView>
          </CustomView>
        )}
      </CustomView>

      {!isFailed && !isReverted && transaction?.transactionType === TransactionType.WITHDRAWALS
        ? (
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
                    {' withdrawal'}
                  </CustomText>
                  <CustomText style={[styles.feeApplicableText, styles.FeeApplicableColor]}>
                    {transaction.rateOfDiscountApplicable < transaction.rateOfFeeApplicable ? 'fee ' : 'fee'}
                    {renderDiscountedFeeRate()}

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

              <CustomView style={[styles.TextContainer, styles.AlignCenter]}>
                <CustomText style={[styles.feeApplicableText, styles.FeeApplicableColor]}>
                  {isTdsDeducted(transaction?.paymentStatus) || isNewWithdrawApi ? 'TDS Deducted' : 'TDS Applicable'}
                </CustomText>
                <CustomText style={styles.feeAmountText}>
                  {transaction?.processType === WithdrawalType.NORMAL && !isTdsDeducted(transaction?.paymentStatus) && !isNewWithdrawApi
                    ? 'To be calculated'
                    : '\u20B9' + transaction?.tdsAmount}
                </CustomText>
              </CustomView>
              {transaction?.processType === WithdrawalType.INSTANT || isSuccess || isTdsDeducted(transaction?.paymentStatus) || isNewWithdrawApi
                ? (
                  <CustomView style={styles.TDSDetails}>
                    <CustomView style={[styles.TDSDetailsWrapper, styles.MarginBottom10]}>
                      <CustomText style={styles.TDSDetailsText}>TDS exemption limit</CustomText>
                      <CustomText style={styles.TDSDetailsText}>{`\u20B9${Math.max(0, tdsExemptionLimit)}`}</CustomText>
                    </CustomView>
                    <CustomView style={[styles.TDSDetailsWrapper, styles.MarginBottom10]}>
                      <CustomText style={styles.TDSDetailsText}>Taxable amount</CustomText>
                      <CustomText style={styles.TDSDetailsText}>{`\u20B9${transaction?.taxableAmount}`}</CustomText>
                    </CustomView>
                    <CustomView style={styles.TDSDetailsWrapper}>
                      <CustomText style={styles.TDSDetailsText}>TDS on winnings @30%</CustomText>
                      <CustomText style={styles.TDSDetailsText}>{`\u20B9${transaction.tdsAmount}`}</CustomText>
                    </CustomView>
                  </CustomView>
                )
                : null}
            </CustomView>
            {transaction?.tdsBonus?.isApplied && <TdsBonus isStandardWithdraw={transaction?.processType === WithdrawalType.NORMAL} containerStyle={styles.TdsBonusInstantStyle} bonusAmount={transaction?.tdsBonus?.amount} isSuccess={isSuccess} isTdsCalculated={isTdsDeducted(transaction?.paymentStatus)}/>}
            {transaction?.processType === WithdrawalType.NORMAL && !isTdsDeducted(transaction?.paymentStatus) && !isNewWithdrawApi
              ? (
                <CustomView style={[styles.TdsApplicable, transaction?.tdsBonus?.isApplied && styles.MarginTopNone]}>
                  <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon} color={colors.palette.greyA2} />
                  <CustomText style={styles.TdsText}>
                    TDS will be calculated as per your tax ledger at the time of processing your request
                  </CustomText>
                </CustomView>
              )
              : null}

            {isTdsDeducted(transaction?.paymentStatus) || transaction?.processType === WithdrawalType.INSTANT || isNewWithdrawApi
              ? (
                <CustomView style={[styles.TextContainer, styles.TotalAmountContainer, transaction?.tdsBonus?.isApplied && styles.MarginTopNone]}>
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
              )
              : null}
          </View>
        )
        : null}
    </CustomView>
  )
}
