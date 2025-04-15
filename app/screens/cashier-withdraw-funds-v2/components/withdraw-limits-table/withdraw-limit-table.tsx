import React from 'react'
import { CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './withdraw-limit-table.styles'
import { observer } from 'mobx-react-lite'
import { ViewStyle } from 'react-native'
import { useStores } from '@models'
import { getImage } from '@assets'
import { DATE_FORMAT, getFormattedDate } from '@services'
import { getDifferenceInDays } from '@utils'

export type WithdrawLimitTableProps = {
  containerStyle: ViewStyle
  withdrawCountLimitThreshold: number
}
export const WithdrawLimitTable = observer((props: WithdrawLimitTableProps) => {
  const { containerStyle, withdrawCountLimitThreshold } = props
  const store = useStores()
  const {
    withdrawalCountLimits,
    isStandardWithdrawalChargable,
    normalFreeMonthlyWithdrawCount,
    normalFreeMonthlyWithdrawConsumedCount,
    rateOfNormalWithdrawFee,
    rateOfInstantWithdrawalFee,
    instantWithdrawalAvailableCount,
    instantWithdrawalMaxCount,
    aicWithdrawData
  } = store.WithDrawStore

  const { withdrawSettingIconContent } = store.AppStaticConfigStore?.cashierConfig || {}
  const { standardNoWithdrawalText, standardFreeWithdrawalInitialText, standardFreeWithdrawalLaterText } = withdrawSettingIconContent
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const aicMonthlyCount = aicWithdrawData?.totalWithdrawCount
  const aicAvailableCount = aicMonthlyCount - aicWithdrawData?.usedWithdrawCount
  const instantLimits = withdrawalCountLimits?.instant
  const standardLimits = withdrawalCountLimits?.standard

  const isActiveMember = aicWithdrawData?.aicMember && new Date(aicWithdrawData?.expiryDate).getTime() > Date.now()
  const isLastMonth = getDifferenceInDays(aicWithdrawData?.expiryDate, aicWithdrawData?.validThrough) < 1

  const isAicWithdrawCountExhausted = aicAvailableCount <= 0

  const dateToShow = (isAicWithdrawCountExhausted && !!aicWithdrawData?.monthlyRenewDate) ?  aicWithdrawData?.monthlyRenewDate : aicWithdrawData?.validThrough

  const AicInfoBlock: React.FC = () => (
    <CustomView style={styles.AicLimitRows}>
      <CustomView style={styles.Flex1}>
        <CustomView style={styles.AicPrimaryContainer}>
          <CustomImage source={getImage('image_aic_logo')} style={styles.AicIcon} />
          <CustomText style={styles.LimitTypeText}>ALL-IN CLUB Withdrawals</CustomText>
        </CustomView>
        <CustomView style={styles.AicFeeRowStyle}>
          <CustomText style={styles.LimitFeeText}>
            {aicAvailableCount > 0
              ? 'Valid untill'
              : isLastMonth
                ? `You’ve used all ${aicMonthlyCount} AIC FREE standard withdrawals`
                : 'Renews on'}{' '}
            {(!isLastMonth || aicAvailableCount > 0) && (
              <CustomText style={styles.LimitMonthlyText}>
                {getFormattedDate(dateToShow, DATE_FORMAT.DD_MM_YYYY)}
              </CustomText>
            )}
          </CustomText>
        </CustomView>
      </CustomView>
      <CustomView>
        {!isAicWithdrawCountExhausted
          ? (
            <CustomText style={styles.LimitLeftText}>{`${aicAvailableCount}/${aicMonthlyCount} left`}</CustomText>
          )
          : (
            <CustomText style={[styles.LimitLeftText, styles.LimitLeftRedText]}>{`${aicMonthlyCount}/${aicMonthlyCount} Used`}</CustomText>
          )}
      </CustomView>
    </CustomView>
  )

  if (isStandardWithdrawalChargable && !withdrawalCountLimits) {
    const normalWithdrawalAvailableCount = normalFreeMonthlyWithdrawCount - normalFreeMonthlyWithdrawConsumedCount
    const isNormalWithdrawCountExhausted = normalWithdrawalAvailableCount <= 0
    const isInstantWithdrawCountExhausted = instantWithdrawalAvailableCount <= 0

    return (
      <CustomView style={styles.LimitRowsContainer}>
        <CustomView style={styles.LimitRows}>
          <CustomView style={styles.LimitTextRows}>
            <CustomText style={styles.LimitTypeText}>Instant Withdrawals</CustomText>
            <CustomText style={styles.LimitCountText}>{`${instantWithdrawalMaxCount} per day`}</CustomText>
          </CustomView>
          <CustomView style={styles.LimitTextRows}>
            <CustomText style={styles.LimitFeeText}>{`fee @${rateOfInstantWithdrawalFee}% applicable`}</CustomText>
            {!isInstantWithdrawCountExhausted
              ? (
                <CustomText style={styles.LimitLeftText}>{`${instantWithdrawalAvailableCount}/${instantWithdrawalMaxCount} left`}</CustomText>
              )
              : (
                <CustomText
                  style={[styles.LimitLeftText, styles.LimitLeftRedText]}
                >{`${instantWithdrawalMaxCount}/${instantWithdrawalMaxCount} Used`}</CustomText>
              )}
          </CustomView>
        </CustomView>
        <CustomView style={styles.LimitRows}>
          <CustomView style={styles.LimitTextRows}>
            <CustomText style={styles.LimitTypeText}>Standard Withdrawals</CustomText>
            <CustomText style={styles.LimitCountText}>Unlimited*</CustomText>
          </CustomView>
          <CustomView style={styles.LimitTextRows}>
            {normalFreeMonthlyWithdrawCount > 0
              ? <CustomView style={styles.FeeRowStyle}>
                <CustomText style={styles.LimitMonthlyText}>{standardFreeWithdrawalInitialText.replace('__STANDARD_WITHDRAW_COUNT__', normalFreeMonthlyWithdrawCount?.toString())}</CustomText>
                <CustomText style={styles.LimitFeeText}>{standardFreeWithdrawalLaterText.replace('__STANDARD_WITHDRAW_FEE__', rateOfNormalWithdrawFee?.toString())}</CustomText>
              </CustomView> :
              <CustomView style={styles.FeeRowStyle}>
                <CustomText style={styles.LimitFeeText}>{standardNoWithdrawalText?.replace('__STANDARD_WITHDRAW_FEE__', rateOfNormalWithdrawFee?.toString())}</CustomText>
              </CustomView>
            }

            {normalFreeMonthlyWithdrawCount > 0
              ? !isNormalWithdrawCountExhausted
                ? (
                  <CustomText
                    style={styles.LimitLeftText}
                  >{`${normalWithdrawalAvailableCount}/${normalFreeMonthlyWithdrawCount} Free left`}</CustomText>
                )
                : (
                  <CustomText
                    style={[styles.LimitLeftText, styles.LimitLeftRedText]}
                  >{`${normalFreeMonthlyWithdrawCount}/${normalFreeMonthlyWithdrawCount} Used`}</CustomText>
                )
              : null}
          </CustomView>
        </CustomView>
        {isActiveMember && <CustomView style={styles.MarginBottom}><AicInfoBlock/></CustomView>}
      </CustomView>
    )
  }
  const renderLimitCell = (available, total, style = {}): React.JSX.Element => (
    <CustomView
      style={[styles.ColumnFlex, styles.RowItemContainer, style, available < withdrawCountLimitThreshold && styles.ErrorContainer]}
    >
      <CustomText style={[styles.SubHeading, available < withdrawCountLimitThreshold && styles.ErrorText]}>
        {available}/{total}
      </CustomText>
    </CustomView>
  )

  return (
    <CustomView style={containerStyle}>
      <CustomView style={styles.RowCenter}>
        <CustomView style={[styles.HeadingColumnFlex, styles.HeadingItemContainer, styles.BorderTopLeftRadius]}>
          <CustomText style={styles.Heading}>{'Withdrawal Type'}</CustomText>
        </CustomView>
        <CustomView style={[styles.ColumnFlex, styles.HeadingItemContainer]}>
          <CustomText style={styles.Heading}>{'Daily'}</CustomText>
        </CustomView>
        <CustomView style={[styles.ColumnFlex, styles.HeadingItemContainer]}>
          <CustomText style={styles.Heading}>{'Weekly'}</CustomText>
        </CustomView>
        <CustomView style={[styles.ColumnFlex, styles.HeadingItemContainer, styles.BorderTopRightRadius]}>
          <CustomText style={styles.Heading}>{'Monthly'}</CustomText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.RowCenter}>
        <CustomView style={[styles.HeadingColumnFlex, styles.RowItemContainer]}>
          <CustomText style={styles.SubHeading}>{'Instant'}</CustomText>
        </CustomView>
        {renderLimitCell(instantLimits?.daily.available, instantLimits?.daily.total)}
        {renderLimitCell(instantLimits?.weekly.available, instantLimits?.weekly.total)}
        {renderLimitCell(instantLimits?.monthly.available, instantLimits?.monthly.total)}
      </CustomView>
      <CustomView style={styles.RowCenter}>
        <CustomView style={[styles.HeadingColumnFlex, styles.RowItemContainer, styles.BorderBottomLeftRadius]}>
          <CustomText style={styles.SubHeading}>{'Standard'}</CustomText>
        </CustomView>
        {renderLimitCell(standardLimits?.daily.available, standardLimits?.daily.total)}
        {renderLimitCell(standardLimits?.weekly.available, standardLimits?.weekly.total)}
        {renderLimitCell(standardLimits?.monthly.available, standardLimits?.monthly.total, styles.BorderBottomRightRadius)}
      </CustomView>
      {isActiveMember && <CustomView style={styles.MarginTop}><AicInfoBlock/></CustomView>}
    </CustomView>
  )
})
