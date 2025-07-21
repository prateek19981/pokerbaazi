import React, { Fragment } from 'react'
import { CustomText, CustomTouchableOpacity, CustomView, DeductionLimitModal, Icon, TdsBonus } from '@components'
import { DIALOG_STATE, WithdrawalType } from '@constants'
import { SVGS } from '@assets'
import Collapsible from 'react-native-collapsible'
import { addCommasToNumber, fixedToDecimal } from '@baazi-games/js-common-utils'
import { useTheme } from '@theme'
import { makeStyles } from './breakup.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

const screenId = 'WithdrawTransactionSummary'
export const Breakup = observer(({
  amount,
  requestedAmount,
  modeType,
  taxes,
  isTaxCollapsed,
  breakup,
  withdrawBreakupDetails,
  onTaxBreakupPress,
  tdsBonusWithdrawCheck,
  isWithdrawSuccess
}) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const isNewWithdrawApi = store.AppStaticConfigStore.cashierConfig.isNewWithdrawApi

  const showTdsRefundStrip = isNewWithdrawApi
    ? tdsBonusWithdrawCheck[modeType]?.isApplied
    : tdsBonusWithdrawCheck?.isApplied && !(modeType === WithdrawalType.INSTANT && tdsBonusWithdrawCheck?.amount <= 0)

  const openDeductionInfo = () => {
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.DeductionsInfoHeader',
      style: styles.SupportMailText,
      renderCustomView: DeductionLimitModal
    })
  }

  const isFeeApplicable =
    withdrawBreakupDetails.applicableFeeAmount > withdrawBreakupDetails.finalFeeAmount && withdrawBreakupDetails.applicableFeeAmount > 0
  const isWithdrawlFeeFree = withdrawBreakupDetails?.rateOfDiscountApplicable <= 0 || +withdrawBreakupDetails?.finalFeeAmount <= 0

  const renderWithdrawBreakupFeeRate = () => {
    if (!withdrawBreakupDetails?.applicableFeeRate) return null

    const finalFeeRate = withdrawBreakupDetails.finalFeeRate
    const applicableFeeRate = withdrawBreakupDetails.applicableFeeRate
    return (
      <>
        {(finalFeeRate < applicableFeeRate || isWithdrawlFeeFree) && (
          <CustomText style={styles.StrikeThroughText}>@{applicableFeeRate}%</CustomText>
        )}
        {finalFeeRate > 0 && !isWithdrawlFeeFree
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
    <CustomView style={styles.BreakupContainer}>
      <CustomView style={styles.HorizontalPadding}>
        <CustomView style={styles.TobePaidContainer}>
          <CustomText style={styles.BoldText}>{'Requested Amount '}</CustomText>
          <CustomText style={styles.BoldText}>₹{requestedAmount}</CustomText>
        </CustomView>
        <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
          ------------------------------------------------------------------------------------------------------------------------------
        </CustomText>
        <CustomView style={styles.RowCentered}>
          <CustomText style={styles.BreakupHeaderText}>Deductions </CustomText>
          <CustomTouchableOpacity onPress={openDeductionInfo} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
          </CustomTouchableOpacity>
        </CustomView>

        <CustomView style={styles.BreakupItemContainer}>
          <CustomView>
            <CustomText style={styles.BreakupTexts}>
              {`${modeType === WithdrawalType.INSTANT ? 'Instant' : 'Standard'} withdrawal`}
            </CustomText>
            <CustomText style={styles.BreakupTexts}>
              {withdrawBreakupDetails.finalFeeRate < withdrawBreakupDetails.applicableFeeRate ? 'fee ' : 'fee'}
              {renderWithdrawBreakupFeeRate()}
            </CustomText>
          </CustomView>
          <CustomView style={styles.RowCentered}>
            {isFeeApplicable && (
              <CustomText style={[styles.LineThrough, styles.LightGreySmallText]}>
                -₹{withdrawBreakupDetails.applicableFeeAmount}
              </CustomText>
            )}
            {withdrawBreakupDetails?.finalFeeAmount > 0
              ? (
                <CustomText style={styles.BlackMediumText}>{'-' + '\u20B9' + withdrawBreakupDetails?.finalFeeAmount}</CustomText>
              )
              : (
                <CustomText style={styles.GreenText}>FREE</CustomText>
              )}
          </CustomView>
        </CustomView>

        <CustomView style={[styles.RowCentered, styles.JustifyBetween, styles.TaxContainer]}>
          <CustomText style={styles.BreakupTexts}>TDS Applicable </CustomText>
          <CustomText style={styles.BreakupTexts}>
            {modeType === WithdrawalType.INSTANT || isNewWithdrawApi ? `${Number(taxes) > 0 ? '-' : ''} \u20B9${taxes}` : 'To be calculated'}
          </CustomText>
        </CustomView>

        {modeType === WithdrawalType.INSTANT || isNewWithdrawApi
          ? (<>
            <CustomTouchableOpacity style={[styles.RowCentered, styles.TaxesBreakupButton]} onPress={onTaxBreakupPress}>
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
              {breakup.map(({ info, value, isNegative }, index) => (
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
      </CustomView>

      { showTdsRefundStrip &&  <TdsBonus containerStyle={modeType === WithdrawalType.NORMAL ? {} : styles.TdsBonusInstantStyle} isStandardWithdraw={modeType === WithdrawalType.NORMAL} bonusAmount={isNewWithdrawApi ? tdsBonusWithdrawCheck[modeType]?.amount : tdsBonusWithdrawCheck?.amount } isSuccess={isWithdrawSuccess} primaryTextStyle={styles.TdsPrimaryTextStyle}/>}

      {modeType === WithdrawalType.NORMAL && !isNewWithdrawApi ?
        <CustomView style={styles.TdsApplicable}>
          <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon} color={colors.palette.greyA2}  />
          <CustomText style={styles.TdsText}>
            TDS will be calculated as per your tax ledger at the time of processing your request
          </CustomText>
        </CustomView>
        : null
      }
      <CustomView style={styles.HorizontalPadding}>
        <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
          ------------------------------------------------------------------------------------------------------------------------------
        </CustomText>

        <CustomView style={styles.TobePaidContainer}>
          <CustomText style={styles.BoldText}>{`${modeType !== WithdrawalType.INSTANT || isNewWithdrawApi ? 'Net Payable' : 'Net Paid'}`}</CustomText>
          <CustomText style={styles.BoldText}>{`${modeType === WithdrawalType.INSTANT || isNewWithdrawApi ? '₹' + amount : 'To be calculated'}`} </CustomText>
        </CustomView>
      </CustomView>
    </CustomView>
  )
})
