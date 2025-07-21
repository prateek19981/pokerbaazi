import { SVGS } from '@assets'
import { CustomText, CustomTouchableOpacity, CustomView, Icon, TdsBonus } from '@components'
import { TransactionStatus, isTdsDeducted, isTransactionSuccess } from '@constants'
import { useTheme } from '@theme'
import { addCommasToNumber } from '@utils'
import React from 'react'
import StandardTimer from '../withdraw-timmer/standard-timmer'
import { makeStyles } from './withdraw-list-item-footer.styles'
import { AicSavingStrip } from '../aic-saving-strip'

interface TransactionItemFooterProps {
  transaction
  isStandardTimer?: boolean
  setIsStandardTimer: FunctionType
  refreshTransactionListWithoutLoading: FunctionType
  showRevert?: boolean
  status: string
  feeType: string
  withdrawMessages: ObjectType
  onRevertPress?: FunctionType
  isAicWithdraw: boolean
  isNewWithdrawApi: boolean
}
const Mode = {
  instant: 'instant',
  normal: 'normal'
}

export const WithdrawListItemFooter = React.memo(({ transaction, isStandardTimer = false, setIsStandardTimer, refreshTransactionListWithoutLoading, showRevert = false, status, feeType, onRevertPress = () => {}, withdrawMessages, isAicWithdraw, isNewWithdrawApi }: TransactionItemFooterProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const isWithdrawReverted = status === TransactionStatus.REVERTED

  return (
    <CustomView>
      <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
        ------------------------------------------------------------------------------------------------------------------------------
      </CustomText>
      <CustomView style={styles.FooterContainer}>
        <CustomView style={styles.ColumnContainer}>
          <CustomText style={styles.DeductionValue}>
            {transaction.feeAmount > transaction.feeDeducted && !transaction.isRefunded && (
              <CustomText style={styles.FeeRefunded}>{`-₹${addCommasToNumber(transaction.feeAmount)} `}</CustomText>
            )}
            {!(Number(transaction.feeDeducted) > 0) && <CustomText style={styles.FreeText}>{'Free'}</CustomText>}
            {Number(transaction.feeDeducted) > 0 && (
              <CustomText style={!!transaction.isRefunded && styles.LineThrough}>{`-₹${addCommasToNumber(
                transaction.feeDeducted
              )}`}</CustomText>
            )}
            {!!transaction.isRefunded && Number(transaction.feeDeducted) > 0 && (
              <CustomText style={styles.FreeText}>{' Refunded'}</CustomText>
            )}
          </CustomText>
          <CustomText style={styles.DeductionTitle}>{feeType || 'Fee Deducted'}</CustomText>
        </CustomView>
        <CustomView style={styles.ColumnContainer}>
          {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction.status) && !isNewWithdrawApi
            ? (
              <CustomText style={styles.DeductionValue}>To be calculated</CustomText>
            )
            : (
              <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.tdsDeducted) || 0}</CustomText>
            )}
          <CustomText style={styles.DeductionTitle}>
            {isTdsDeducted(transaction.status) || transaction.withdrawType === Mode.instant || isNewWithdrawApi ? 'TDS Deducted' : 'TDS Applicable'}
          </CustomText>
        </CustomView>
        {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction.status) && !isNewWithdrawApi
          ? (
            ''
          )
          : (
            <CustomView style={styles.AmountCreditContainer}>
              <CustomView>
                <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.creditedAmount) || 0}</CustomText>
                <CustomText style={styles.DeductionTitle}>
                  {isTdsDeducted(transaction?.status) || transaction.withdrawType === Mode.instant || isNewWithdrawApi ? 'Net Paid' : 'Net Payable'}
                </CustomText>
              </CustomView>
            </CustomView>
          )}
      </CustomView>
      {isAicWithdraw && <AicSavingStrip primartText={'ALL-IN CLUB Benefit'} secondaryText={'You Saved:'} amount={transaction.feeSavedAmount} showNotch={true} containerStyle={styles.AicStrip} />}
      {transaction?.tdsBonus?.isApplied ? <TdsBonus isStandardWithdraw={transaction.withdrawType === Mode.normal} containerStyle={styles.TdsBonusStyle} amountStyle={styles.TdsAmount} bonusAmount={transaction?.tdsBonus?.amount} isSuccess={isTransactionSuccess(status)} isTdsCalculated={isTdsDeducted(transaction.status)}/> : null}
      {transaction.withdrawType === Mode.normal && !isTdsDeducted(transaction.status) && !isWithdrawReverted && !isNewWithdrawApi && (
        <CustomView style={[styles.TdsApplicable, isAicWithdraw && styles.YellowBackground]}>
          <Icon name={'info-icon-cashier'} size={18} color={colors.palette.grey} style={styles.TdsApplicableIcon} />
          <CustomText style={styles.TdsText}>
            TDS will be calculated as per your tax ledger at the time of processing your request
          </CustomText>
        </CustomView>
      )}
      <CustomView style={[styles.WithdrawBankDetailsContainer, isAicWithdraw && styles.YellowBackground]}>
        <CustomText style={styles.BankDetailsSubText}>
          {isTransactionSuccess(status) ? 'Paid To ' : 'Paying To '}
          <CustomText style={styles.FontMedium}>
            {transaction.bankName || transaction.paidMode}
            {transaction.paidTo ? ' - ' + transaction.paidTo : ''}
          </CustomText>
        </CustomText>
      </CustomView>
      {status === TransactionStatus.PENDING &&
        transaction.withdrawType === Mode.normal &&
        (isStandardTimer && transaction.isFraud === false
          ? null
          : (
            <CustomView style={styles.WithdrawMessageContainer}>
              <CustomText style={styles.WithdrawRefundText}>
                {
                  transaction.isFraud
                    ? withdrawMessages.standard.fraudProcessing
                    : withdrawMessages.standard.placedTatBreached + ' Tap to know more.'}
              </CustomText>
            </CustomView>
          ))}
      {showRevert && (
        <CustomView>
          {isStandardTimer && (
            <StandardTimer
              transaction={transaction}
              source="listItem"
              isStandardTimer={isStandardTimer}
              setIsStandardTimer={setIsStandardTimer}
              refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading}
            />
          )}
          <CustomView style={[styles.RevertButtonContainer, !isStandardTimer && styles.RevertContainerWithNoTimer]}>
            <CustomTouchableOpacity style={styles.RevertButton} onPress={onRevertPress}>
              <SVGS.RepeatIcon1 />
              <CustomText style={styles.RevertText}>{'Revert'}</CustomText>
            </CustomTouchableOpacity>
          </CustomView>
        </CustomView>
      )}
    </CustomView>
  )
})
