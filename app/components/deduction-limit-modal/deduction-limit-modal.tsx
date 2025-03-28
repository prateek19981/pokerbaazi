import React from 'react'
import { CustomScrollView, CustomText, CustomView } from '@components'
import { makeStyles } from './deduction-limit-modal.style'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { addCommasToNumber, convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

export const DeductionLimitModal = () => {
  const { colors, isDark } = useTheme()
  const store = useStores()
  const {
    tdsPercentage,
    withdrawLimits,
    tdsDetails,
    isCohortUser,
    isStandardWithdrawalChargable,
    normalFreeMonthlyWithdrawCount,
    rateOfNormalWithdrawFee
  } = store.WithDrawStore

  const { instant, normal } = tdsDetails

  const styles = makeStyles(colors, isDark)
  const withdrawDeductionDialogContent = store.AppStaticConfigStore?.cashierConfig?.withdrawDeductionDialogContent || {
    subHeading: 'Deductions include a withdrawal fee and TDS:',
    withdrawalFee:
      'A small fee helps us facilitate safe & secure transactions where you can enjoy seamless, on-demand withdrawals any time.',
    instant: '__INSTANT_WITHDRAW_FEE__% of withdrawal amount. You can check your instant withdrawal limit in the table below-',
    standard: 'Currently, fee is not applicable on standard withdrawals.',
    tds: 'As per law, it is calculated @__TDS_PERCENTAGE__% of net winnings.',
    standardWithdrawalCountText: 'First __STANDARD_WITHDRAW_COUNT__ standard withdrawals free every month, after that __STANDARD_WITHDRAW_FEE__% of withdrawal amount.'
  }

  const renderLimitItem = (item, index) => {
    const min = item.coinsGeneratedMin > 0 ? convertNumberToCommasKLC(item.coinsGeneratedMin) : ''
    const max = index !== withdrawLimits.length - 1 ? addCommasToNumber(item.coinsGeneratedMax) : ''
    const separator = item.coinsGeneratedMin === 0 ? 'Upto ' : index === withdrawLimits.length - 1 ? ' & Above' : ' - '
    return (
      <CustomView key={index} style={styles.PopUpRowView}>
        <CustomView style={styles.PopUpFirstColumnBoxView}>
          <CustomText style={styles.PopUpFirstColumnText}>
            {min}
            {separator}
            {max}
          </CustomText>
        </CustomView>
        <CustomView style={styles.PopUpSecondColumn}>
          <CustomText style={styles.PopUpSecondColumnText}>{item.limit}</CustomText>
        </CustomView>
      </CustomView>
    )
  }
  return (
    <CustomView style={styles.PopUpContent}>
      <CustomScrollView showsVerticalScrollIndicator={false} style={styles.DeductionScrollView}>
        <CustomView>
          <CustomText style={styles.LeftTextStatus}>
            {`${withdrawDeductionDialogContent.subHeading}\n\n`}
            <CustomText style={styles.BoldText}>{''}</CustomText>
            <CustomText style={styles.BoldText}>{'Withdrawal fee: '}</CustomText>
            {`${withdrawDeductionDialogContent.withdrawalFee}\n\n`}
            <CustomText style={styles.BoldText}>{'Fee structure:\n'}</CustomText>
            <CustomText style={styles.DeductionSubtitle}>{'1. Instant: '}</CustomText>
            {`${withdrawDeductionDialogContent.instant?.replace(
              '__INSTANT_WITHDRAW_FEE__',
              instant?.rateOfFee ? String(instant?.rateOfFee) : '2.25'
            )}`}
          </CustomText>
        </CustomView>
        <CustomView style={styles.DetailsView}>
          <CustomView style={styles.PopUpRightContent}>
            <CustomView style={styles.TableView}>
              <CustomView style={styles.PopUpRowView}>
                <CustomView style={styles.PopUpFirstColumnHeader}>
                  <CustomText style={styles.PopUpHeaderText}>Coins Generated</CustomText>
                </CustomView>
                <CustomView style={styles.PopUpSecondColumnHeader}>
                  <CustomText style={styles.PopUpHeaderText}>Withdrawal Limit</CustomText>
                </CustomView>
              </CustomView>
              {withdrawLimits && withdrawLimits.map(renderLimitItem)}
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomText style={styles.LeftTextStatus}>
          <CustomText style={styles.DeductionSubtitle}>{'2. Standard: '}</CustomText>
          {!isCohortUser && isStandardWithdrawalChargable
            ? `${withdrawDeductionDialogContent?.standardWithdrawalCountText?.replace('__STANDARD_WITHDRAW_COUNT__', normalFreeMonthlyWithdrawCount?.toString())?.replace('__STANDARD_WITHDRAW_FEE__', rateOfNormalWithdrawFee?.toString())}\n\n`
            : `${normal?.rateOfFee ? `${normal?.rateOfFee}% of withdrawal amount` : withdrawDeductionDialogContent.standard}\n\n`}
          {}
          <CustomText style={styles.BoldText}>{'TDS:'}</CustomText>
          {` ${withdrawDeductionDialogContent.tds?.replace('__TDS_PERCENTAGE__', tdsPercentage ? String(tdsPercentage) : '30')}\n`}
        </CustomText>
      </CustomScrollView>
    </CustomView>
  )
}
