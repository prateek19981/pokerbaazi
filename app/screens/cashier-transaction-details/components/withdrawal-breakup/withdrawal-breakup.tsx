import { CustomImageBackground, CustomText, CustomView, Icon, DeductionLimitModal, TdsBonus } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import React, { Fragment } from 'react'
import { makeStyles } from './withdrawal-breakup.styles'
import { DIALOG_STATE, FEE_SAVED_REASON, WithdrawalType, isTdsDeducted, isTransactionSuccess } from '@constants'
import { addCommasToNumber, fixedToDecimal } from '@baazi-games/js-common-utils'
import { getImage } from '@assets'
import { AicSavingStrip } from '../../../cashier-transactions-v2/components/aic-saving-strip'

const screenId = 'WithdrawalBreakup'

export const WithdrawalBreakup = ({ transaction }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { cashierConfig } = store.AppStaticConfigStore
  const { withdrawLimits } = store.WithDrawStore
  const isAicWithdraw = transaction.feeSavedReason === FEE_SAVED_REASON.AIC
  const isWithdrawlFeeFree = transaction?.discountedFeeRate <= 0 || +transaction?.feeAmount <= 0

  const isNewWithdrawApi = cashierConfig.isNewWithdrawApi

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
  const taxBreakup = [
    {
      info: 'TDS Exempted Limit',
      value: Math.max(0, transaction.tdsExemptionLimit)
    },
    {
      info: 'Taxable Amount',
      value: transaction.taxableAmount
    },
    {
      info: `TDS on Winnings @${30}%`,
      value: transaction.tdsDeducted,
      isNegative: transaction.tdsDeducted > 0
    }
  ]
  const renderFeeRate = () => {
    if (!transaction?.feeRate || transaction.isRefunded) return null
    const discountedFeeRate = transaction.discountedFeeRate
    const feeRate = transaction.feeRate

    return (
      <>
        {(discountedFeeRate < feeRate || isWithdrawlFeeFree) && (
          <CustomText style={styles.StrikeThroughText}>@{feeRate}%</CustomText>
        )}
        {discountedFeeRate > 0 && !isWithdrawlFeeFree
          ? (
            <CustomText> @{discountedFeeRate}%</CustomText>
          )
          : (
            <CustomText style={styles.GreenText}>{' FREE'}</CustomText>
          )}
      </>
    )
  }

  return (
    <CustomView style={styles.WithdrawBreakupContainer}>
      <CustomView style={styles.WithdrawRequestedContainer}>
        <CustomText style={styles.WithdrawBreakupKey}>{'Withdrawal Requested'}</CustomText>
        <CustomText style={styles.WithdrawBreakupValue}>₹{addCommasToNumber(transaction.amount)}</CustomText>
      </CustomView>
      <CustomView style={styles.WithdrawBreakupDetailsContainer}>
        <CustomView style={styles.DeductionContainer}>
          <CustomText style={styles.DeductionText}>Deductions</CustomText>
          <Icon
            name={'info-icon-cashier'}
            onPress={openDeductionInfo}
            size={18}
            style={styles.TdsApplicableIcon}
            color={colors.palette.greyA6A}
          />
        </CustomView>
        <CustomView style={styles.WithdrawFeeContainerWrapper}>
          <CustomView style={styles.WithdrawFeeContainer}>
            <CustomView style={styles.WithdrawBreakupKey}>
              <CustomText
                style={styles.WithdrawBreakupKey}
              >{`${transaction.withdrawType === WithdrawalType.INSTANT ? 'Instant' : 'Standard'} withdrawal`}</CustomText>
              <CustomText style={styles.WithdrawBreakupKey}>
                {transaction.discountedFeeRate < transaction.feeRate ? 'fee ' : 'fee'}
                {renderFeeRate()}
              </CustomText>
            </CustomView>
            <CustomText style={styles.WithdrawBreakupValue}>
              {transaction.feeAmount > transaction.feeDeducted && !transaction.isRefunded && (
                <CustomText style={styles.FeeRefunded}>{`-₹${transaction.feeAmount}`}</CustomText>
              )}
              {!(Number(transaction.feeDeducted) > 0) && <CustomText style={styles.FreeText}>{' FREE'}</CustomText>}
              {Number(transaction.feeDeducted) > 0 &&
                (transaction.isRefunded
                  ? (
                    <CustomText style={styles.FeeRefunded}>{`-₹${transaction.feeDeducted}`}</CustomText>
                  )
                  : (
                    <CustomText>{`-₹${addCommasToNumber(transaction.feeDeducted)}`}</CustomText>
                  ))}
              {!!transaction.isRefunded && Number(transaction.feeDeducted) > 0 && (
                <CustomText style={styles.FreeText}>{' Refunded'}</CustomText>
              )}
            </CustomText>
          </CustomView>
          {isAicWithdraw && (
            <AicSavingStrip
              primartText={'ALL-IN CLUB Benefit'}
              secondaryText={'Fee Saved:'}
              amount={transaction.feeSavedAmount}
              showNotch={true}
              containerStyle={styles.AicSavingStrip}
            />
          )}
        </CustomView>

        <CustomView style={styles.TaxesContainer}>
          <CustomText style={styles.WithdrawBreakupKey}>
            {transaction.withdrawType === WithdrawalType.NORMAL && !isTdsDeducted(transaction?.paymentStatus) && !isNewWithdrawApi
              ? 'TDS Applicable'
              : 'TDS Deducted'}
          </CustomText>
          <CustomText style={styles.WithdrawBreakupValue}>
            {transaction.withdrawType === WithdrawalType.NORMAL && !isTdsDeducted(transaction?.paymentStatus) && !isNewWithdrawApi
              ? 'To be calculated'
              : transaction.tdsDeducted > 0
                ? '- ₹' + addCommasToNumber(transaction.tdsDeducted)
                : ' ₹' + addCommasToNumber(transaction.tdsDeducted)}
          </CustomText>
        </CustomView>
        {transaction.withdrawType === WithdrawalType.NORMAL && !isTdsDeducted(transaction?.paymentStatus) && !isNewWithdrawApi
          ? (
            <CustomView style={styles.TdsApplicable}>
              <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon} color={colors.palette.greyA2}  />
              <CustomText style={styles.TdsText}>
                TDS will be calculated as per your tax ledger at the time of processing your request
              </CustomText>
            </CustomView>
          )
          : (
            <>
              <CustomView style={styles.TaxesBreakupContainer}>
                {taxBreakup.map(({ info, value, isNegative }, index) => (
                  <Fragment key={`info-${index}`}>
                    <CustomView style={styles.TaxesItemContainer}>
                      <CustomText style={styles.BreakupDetailTexts}>{info}</CustomText>
                      <CustomText style={styles.BreakupDetailValues}>
                        {isNegative ? '-' : ''}
                        {'\u20B9'}
                        {addCommasToNumber(fixedToDecimal(value, 2, true, true))}
                      </CustomText>
                    </CustomView>
                  </Fragment>
                ))}
              </CustomView>
              {transaction?.tdsBonus?.isApplied
                ? (
                  <TdsBonus
                    isStandardWithdraw={transaction.withdrawType === WithdrawalType.NORMAL}
                    containerStyle={styles.TdsBonusInstantStyle}
                    bonusAmount={transaction?.tdsBonus?.amount}
                    isTdsCalculated={isTdsDeducted(transaction?.paymentStatus)}
                    isSuccess={isTransactionSuccess(transaction?.paymentStatus?.toUpperCase())}
                  />
                )
                : null}
            </>
          )}
      </CustomView>
      <CustomView style={styles.TotalAmountContainer}>
        <CustomText style={styles.TotalAmountPaidText}>
          {isTdsDeducted(transaction?.paymentStatus) || transaction.withdrawType === WithdrawalType.INSTANT || isNewWithdrawApi ? 'Net Paid' : 'Net Payable'}
        </CustomText>
        {transaction.withdrawType === WithdrawalType.NORMAL && !isTdsDeducted(transaction?.paymentStatus) && !isNewWithdrawApi
          ? (
            <CustomText style={styles.ToBeCalculatedText}>To be calculated </CustomText>
          )
          : (
            <CustomText style={styles.TotalAmountPaidValueText}>₹{addCommasToNumber(transaction.creditedAmount)}</CustomText>
          )}
      </CustomView>

      {transaction.withdrawType === WithdrawalType.INSTANT && (
        <CustomImageBackground
          source={getImage('instant_withdraw_background')}
          style={styles.InstantWithdrawBackground}
          resizeMode={'stretch'}
        >
          <CustomText style={[styles.InstantWithdrawText, transaction.isRefunded && styles.LineThrough]}>{'Instant Withdrawal'}</CustomText>
        </CustomImageBackground>
      )}
    </CustomView>
  )
}
