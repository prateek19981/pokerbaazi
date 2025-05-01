import React from 'react'
import { CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { SVGS } from '@assets'
import { useTheme } from '@theme'
import { makeStyles } from './withdraw-mode.styles'
import { WithdrawalType } from '@constants'
import moment from 'moment'
import { useStores } from '@models'

export type WithdrawModeProps = {
  testId: string
  selected: boolean
  title: string
  subtitle: string
  applicableFee: number
  fee: number
  feeText: string
  recommended?: boolean
  onPress: FunctionType
  disabled: boolean
  type: string
  instantMaxCount: number
  instantAvailableCount: number
  isInstantWithdrawLimitExhausted: boolean
  isInstantWithdrawLimitUnavailable: boolean
  withdrawalCountLimits: any
  normalFreeMonthlyWithdrawCount: number
  normalFreeMonthlyWithdrawConsumedCount: number
  isStandardWithdrawalChargable: boolean
  isInstantUsed: boolean
  isInstantWithdrawDisabled: boolean
  standardWithdrawRate?: number
  isAicMember?: boolean
}
export const WithdrawMode = (props: WithdrawModeProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    testId,
    selected,
    title,
    subtitle,
    applicableFee,
    fee,
    feeText,
    recommended = false,
    onPress,
    disabled = false,
    type,
    instantMaxCount,
    instantAvailableCount,
    isInstantWithdrawLimitExhausted,
    isInstantWithdrawLimitUnavailable,
    withdrawalCountLimits,
    normalFreeMonthlyWithdrawCount,
    normalFreeMonthlyWithdrawConsumedCount,
    isStandardWithdrawalChargable,
    isInstantUsed,
    isInstantWithdrawDisabled,
    standardWithdrawRate = 0,
    isAicMember = false
  } = props

  const unSelectedBorder = isDark
    ? [colors.palette.grey373, colors.palette.grey373]
    : [colors.palette.black212 + '10', colors.palette.black212 + '10']
  const borderColors = selected ? ['#208EF7', '#208EF7'] : unSelectedBorder
  const opacity = disabled ? 0.4 : 1
  const store = useStores()
  const withdrawCountLimitThreshold = store.AppStaticConfigStore?.cashierConfig?.withdrawCountLimitsConfig?.withdrawCountLimitThreshold || 3
  const withdrawflowStandardNoFreeText = store.AppStaticConfigStore?.cashierConfig?.withdrawflowStandardNoFreeText || 'Fee Applicable at __STANDARD_WITHDRAW_FEE__%'
  const withdrawFlowStandardCountExhaustedText = store.AppStaticConfigStore?.cashierConfig?.withdrawFlowStandardCountExhaustedText || 'Free withdrawal next available from 1st __NEXT_MONTH__'

  const instantLimits = withdrawalCountLimits?.instant
  const standardLimits = withdrawalCountLimits?.standard

  const renderFooter = (availableCount: number, maxCount: number, isInstantWithdraw) => {
    const withdrawCountLimits = isInstantWithdraw ? instantLimits : standardLimits
    const isLowWithdrawCounts = withdrawCountLimits && withdrawCountLimits?.least_available?.available < withdrawCountLimitThreshold
    const renderOldFlow =
      (isInstantWithdrawLimitExhausted || isInstantWithdrawDisabled) && isInstantWithdraw
        ? (
          <CustomText style={withdrawCountLimits ? styles.SelectedModeSubTextError : styles.InstantWithdrawLimitExhaustedMessage}>
            {(isInstantWithdrawLimitUnavailable || isInstantWithdrawDisabled)
              ? 'Instant Withdrawals unavailable at the moment'
              : isInstantUsed
                ? 'The amount requested is not eligible for instant withdrawals'
                : 'You have reached your instant withdrawal limit for today'}
          </CustomText>
        )
        : withdrawCountLimits
          ? (
            `${withdrawCountLimits?.least_available?.available}/${withdrawCountLimits?.least_available?.total} ${withdrawCountLimits?.least_available?.type} withdrawals left`
          )
          : (
            `${availableCount}/${maxCount} Withdrawal left today`
          )

    const normalWithdrawalAvailableCount = normalFreeMonthlyWithdrawCount - normalFreeMonthlyWithdrawConsumedCount
    const isNormalWithdrawCountExhausted = normalWithdrawalAvailableCount <= 0

    const nextMonth = moment().add(1, 'months').format('MMM')
    const renderNewStandardFlow = normalFreeMonthlyWithdrawCount > 0
      ? isNormalWithdrawCountExhausted
        ? (isAicMember ?
          <CustomView style={styles.WithdrawModeFooterText}>
            <CustomText style={styles.FooterMessage}>{withdrawflowStandardNoFreeText?.replace('__STANDARD_WITHDRAW_FEE__', standardWithdrawRate?.toString())}</CustomText>
          </CustomView> :
          <CustomView style={styles.WithdrawModeFooterText}>
            <CustomText
              style={[styles.FooterMessage, styles.FooterMessageValue, styles.FooterRedMessage]}
            >{`${normalFreeMonthlyWithdrawCount}/${normalFreeMonthlyWithdrawCount} Used`}</CustomText>
            <CustomText style={styles.FooterMessage}>{withdrawFlowStandardCountExhaustedText?.replace('__NEXT_MONTH__', nextMonth)?.replace('__STANDARD_WITHDRAW_FEE__', standardWithdrawRate?.toString())}</CustomText>
          </CustomView>
        )
        : (
          <CustomView style={styles.WithdrawModeFooterText}>
            <CustomText
              style={[styles.FooterMessage, styles.FooterMessageValue, styles.FooterGreenMessage]}
            >{`${normalWithdrawalAvailableCount}/${normalFreeMonthlyWithdrawCount} Free`}</CustomText>
            <CustomText style={styles.FooterMessage}>withdrawals left this month</CustomText>
          </CustomView>
        )
      : <CustomView style={styles.WithdrawModeFooterText}>
        <CustomText style={styles.FooterMessage}>{withdrawflowStandardNoFreeText?.replace('__STANDARD_WITHDRAW_FEE__', standardWithdrawRate?.toString())}</CustomText>
      </CustomView>
    return (
      <CustomView style={styles.WithdrawModeFooter}>
        <CustomText style={[styles.SelectedModeSubText, isLowWithdrawCounts && styles.SelectedModeSubTextError]}>
          {isStandardWithdrawalChargable && !withdrawalCountLimits && !isInstantWithdraw ? renderNewStandardFlow : renderOldFlow}
        </CustomText>
      </CustomView>
    )
  }

  return (
    <CustomView style={[styles.WithdrawMode, { opacity }]} testID={testId}>
      {recommended && !disabled && (
        <CustomLinearGradient colors={['#208EF7', '#1D3481']} useAngle={true} angle={90} style={styles.RecommendedContainer}>
          <CustomText style={styles.RecommendedText}>Recommended</CustomText>
        </CustomLinearGradient>
      )}
      <CustomLinearGradient colors={borderColors} style={styles.WithdrawModeContainer} useAngle={true} angle={90}>
        <CustomTouchableOpacity disabled={disabled} onPress={onPress} activeOpacity={1} style={styles.UpiContainer}>
          <CustomView style={styles.UpiMainRow}>
            {selected
              ? (
                <Icon name={'radio-checked'} style={styles.CheckedIcon} />
              )
              : (
                <Icon name={'radio-unchecked'} style={styles.UncheckedIcon} />
              )}
            <CustomView style={styles.ModeTitleContainer}>
              <CustomView style={styles.RowCentered}>
                <CustomText style={styles.ModeTitle}>{title}</CustomText>
                {type === WithdrawalType.INSTANT && <SVGS.ThunderBoltIcon style={styles.LottieView} />}
              </CustomView>
              <CustomView style={styles.RowCentered}>
                <CustomText style={styles.ModeSubtitle}>{subtitle + ' '}</CustomText>
              </CustomView>
            </CustomView>
            <CustomView>
              <CustomView style={[styles.RowCentered, styles.WithdrawModeFeeContainer]}>
                {applicableFee > fee && (
                  <CustomText style={[styles.LightGreySmallText, styles.LineThrough]}>
                    {'\u20B9'}
                    {applicableFee}{' '}
                  </CustomText>
                )}
                {fee > 0
                  ? (
                    <CustomText style={styles.BlackMediumText}>{'\u20B9' + fee}</CustomText>
                  )
                  : (
                    <CustomText style={styles.GreenText}>{'FREE'}</CustomText>
                  )}
              </CustomView>
              {feeText && <CustomText style={[styles.LightGreySmallText, styles.FeeText]}>{feeText}</CustomText>}
            </CustomView>
          </CustomView>
        </CustomTouchableOpacity>
      </CustomLinearGradient>
      {renderFooter(instantAvailableCount, instantMaxCount, type === WithdrawalType.INSTANT)}
    </CustomView>
  )
}
