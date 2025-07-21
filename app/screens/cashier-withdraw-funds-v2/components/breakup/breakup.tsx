import React, { Fragment } from 'react'
import { CustomText, CustomTouchableOpacity, CustomView, DeductionLimitModal, Icon, TdsBonus } from '@components'
import { DIALOG_STATE, WithdrawalType } from '@constants'
import { SVGS } from '@assets'
import Collapsible from 'react-native-collapsible'
import { addCommasToNumber, fixedToDecimal } from '@baazi-games/js-common-utils'
import { useTheme } from '@theme'
import { makeStyles } from './breakup.styles'
import { useStores } from '@models'

const screenId = 'Withdraw.main'
export const Breakup = ({ withdrawalAmount, mode, taxes, onPressTaxes, isTaxCollapsed, taxBreakup, withdrawDetails, tdsBonusWithdrawCheck, isNewWithdrawApi = false }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const showTdsRefundStrip = isNewWithdrawApi
    ? tdsBonusWithdrawCheck[mode]?.isApplied
    : tdsBonusWithdrawCheck?.isApplied && !(mode === WithdrawalType.INSTANT && tdsBonusWithdrawCheck?.amount <= 0)

  const openDeductionInfo = () => {
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.DeductionsInfoHeader',
      style: styles.SupportMailText,
      renderCustomView: DeductionLimitModal
    })
  }
  const renderApplicableFeeRate = () => {
    if (!withdrawDetails?.applicableFeeRate) return null
    const finalFeeRate = withdrawDetails.finalFeeRate
    const applicableFeeRate = withdrawDetails.applicableFeeRate
    return (
      <>
        {finalFeeRate < applicableFeeRate && (
          <CustomText style={styles.StrikeThroughText}>@{applicableFeeRate}%</CustomText>
        )}
        {finalFeeRate > 0
          ? (
            <CustomText> @{finalFeeRate}%</CustomText>
          )
          : (
            <CustomText style={styles.GreenText}>{' FREE'}</CustomText>
          )}
      </>
    )
  }
  return (
    <CustomView style={styles.BreakupContainer} testID="withdraw-type-deductions">
      <CustomView style={styles.HorizontalPadding}>
        <CustomView style={[styles.RowCentered, styles.JustifyBetween, styles.TaxContainer]}>
          <CustomText style={styles.BreakupTexts}>Requested Amount</CustomText>
          <CustomText style={styles.BlackMediumText}>₹{withdrawalAmount}</CustomText>
        </CustomView>

        <CustomView style={styles.RowCentered}>
          <CustomText style={styles.BreakupHeaderText}>Deductions </CustomText>
          <CustomTouchableOpacity onPress={openDeductionInfo} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
          </CustomTouchableOpacity>
        </CustomView>
        <CustomView style={styles.BreakupItemContainer}>
          <CustomView>
            <CustomText style={styles.BreakupTexts}>{`${mode === WithdrawalType.INSTANT ? 'Instant' : 'Standard'} withdrawal`}</CustomText>
            <CustomText style={styles.BreakupTexts}>
              {withdrawDetails.finalFeeRate < withdrawDetails.applicableFeeRate ? 'fee ' : 'fee'}
              {renderApplicableFeeRate()}
            </CustomText>
          </CustomView>
          <CustomView style={styles.RowCentered}>
            {withdrawDetails.applicableFeeAmount > withdrawDetails.finalFeeAmount && withdrawDetails.applicableFeeAmount > 0 && (
              <CustomText style={[styles.LineThroughBreakupDetail, styles.LightGreySmallText]}>
                -₹{withdrawDetails.applicableFeeAmount}
              </CustomText>
            )}
            {withdrawDetails.finalFeeAmount > 0
              ? (
                <CustomText style={styles.BlackMediumText}>{'-' + '\u20B9' + withdrawDetails.finalFeeAmount}</CustomText>
              )
              : (
                <CustomText style={styles.GreenText}>{'FREE'}</CustomText>
              )}
          </CustomView>
        </CustomView>
        <CustomView style={[styles.RowCentered, styles.JustifyBetween, styles.TaxContainer]}>
          <CustomText style={styles.BreakupTexts}>TDS Applicable </CustomText>
          {mode === WithdrawalType.NORMAL && !isNewWithdrawApi
            ? (
              <CustomText style={styles.BlackMediumText}>To be calculated</CustomText>
            )
            : (
              <CustomText style={styles.BreakupTexts}>
                {(Number(taxes) > 0 ? '-' : '') + '\u20B9'}
                {taxes}
              </CustomText>
            )}
        </CustomView>

        {(mode === WithdrawalType.INSTANT || isNewWithdrawApi)
          ? (<>
            <CustomTouchableOpacity style={[styles.RowCentered, styles.TaxesBreakupButton]} onPress={onPressTaxes}>
              <CustomText style={styles.TaxesBreakupButtonText}>{'See how this is calculated  '}</CustomText>
              {isDark
                ? (
                  <SVGS.ArrowDownWhite style={!isTaxCollapsed && styles.Rotate180} />
                )
                : (
                  <SVGS.ArrowDown style={!isTaxCollapsed && styles.Rotate180} />
                )}
            </CustomTouchableOpacity>
            <Collapsible collapsed={isTaxCollapsed} style={styles.TaxesContainer}>
              {taxBreakup.map(({ info, value, isNegative }, index) => (
                <Fragment key={`info-${index}`}>
                  <CustomView style={styles.TaxesItemContainer}>
                    <CustomText style={styles.BreakupDetailTexts}>{info}</CustomText>
                    <CustomText style={styles.BreakupDetailTexts}>
                      {isNegative ? '-' : ''}
                      {'\u20B9'}
                      {addCommasToNumber(fixedToDecimal(value, 2, true, true))}
                    </CustomText>
                  </CustomView>
                </Fragment>
              ))}
            </Collapsible>
          </>
          )
          : null}
        {showTdsRefundStrip && <TdsBonus containerStyle={mode === WithdrawalType.NORMAL ? styles.TdsBonusNormalStyle : styles.TdsBonusInstantStyle} isStandardWithdraw={mode === WithdrawalType.NORMAL} bonusAmount={isNewWithdrawApi ? tdsBonusWithdrawCheck[mode]?.amount : tdsBonusWithdrawCheck?.amount } primaryTextStyle={styles.TdsPrimaryTextStyle}/>}
        {mode === WithdrawalType.NORMAL && !isNewWithdrawApi
          ? (
            <CustomView style={styles.TdsApplicable}>
              <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon} color={colors.palette.greyA2}  />
              <CustomText style={styles.TdsText}>
                TDS will be calculated as per your tax ledger at the time of processing your request
              </CustomText>
            </CustomView>
          )
          : (
            null
          )}
      </CustomView>

      <CustomView style={styles.HorizontalPadding}>
        <CustomText ellipsizeMode={'clip'} numberOfLines={1} style={styles.DottedLine}>
          ------------------------------------------------------------------------------------------------------------------------------
        </CustomText>

        <CustomView style={styles.TobePaidContainer}>
          <CustomText style={styles.BoldText}>{'Net Payable'}</CustomText>
          <CustomText style={styles.BoldText}>{`${mode === WithdrawalType.INSTANT || isNewWithdrawApi ? '₹' + withdrawDetails.amount : 'To be calculated'}`}</CustomText>
        </CustomView>
      </CustomView>
    </CustomView>
  )
}
