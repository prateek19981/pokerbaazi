import React, { useRef, useState } from 'react'
import Collapsible from 'react-native-collapsible'

import { CustomButton, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView, Icon, ModalType, SwipeModal } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './withdrawal-type.styles'
import { observer } from 'mobx-react-lite'

import { fixedToDecimal, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { WithdrawLimitTable } from '../withdraw-limits-table'
import { SVGS } from '@assets'
import { WithdrawalType } from '@constants'
import { WithdrawTypeModalProps } from './withdrawal-type.props'
import { WithdrawMode } from '../withdraw-mode'
import { Breakup } from '../breakup'

export const WithdrawTypeModal = observer((props: WithdrawTypeModalProps) => {
  const {
    isVisible,
    taxBreakup,
    onConfirm,
    instantWithdraw = {},
    normalWithdraw = {},
    isOpenedFromFTW,
    withdrawalAmount,
    onClose,
    selectedMethod,
    instantMaxCount,
    instantAvailableCount,
    isInstantWithdrawLimitExhausted,
    isInstantWithdrawLimitUnavailable,
    taxes,
    withdrawalCountLimits,
    isInstantUsed,
    isInstantWithdrawDisabled,
    tdsPercentage
  } = props

  const instantLimits = withdrawalCountLimits?.instant
  const standardLimits = withdrawalCountLimits?.standard

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [mode, setMode] = useState(selectedMethod)
  const [isTaxCollapsed, setTaxCollapsed] = useState(true)
  const isTaxesBreakupExpanded = useRef(false)
  const [isWithdrawLimitTableCollapsed, setIsWithdrawLimitTableCollapsed] = useState(true)

  const store = useStores()

  const isNewWithdrawApi =  store.AppStaticConfigStore.cashierConfig.isNewWithdrawApi

  const newApiTaxes = fixedToDecimal( mode === WithdrawalType.INSTANT ? instantWithdraw.tds : normalWithdraw.tds, 2, true, true)
  const newApiTaxBreakup = [
    {
      info: 'TDS Exempted Limit',
      value: Math.max(0, mode === WithdrawalType.INSTANT ? instantWithdraw.nonTaxableAmount : normalWithdraw.nonTaxableAmount)
    },
    {
      info: 'Taxable Amount',
      value: mode === WithdrawalType.INSTANT ? instantWithdraw.taxableAmount : normalWithdraw.taxableAmount
    },
    {
      info: `TDS on Winnings @${tdsPercentage || 30}%`,
      value: mode === WithdrawalType.INSTANT ? instantWithdraw.tds : normalWithdraw.tds,
      isNegative: (mode === WithdrawalType.INSTANT ? instantWithdraw.tds : normalWithdraw.tds) > 0
    }
  ]

  const withdrawTaxes = isNewWithdrawApi ? newApiTaxes : taxes
  const withdrawTaxBreakup = isNewWithdrawApi ? newApiTaxBreakup : taxBreakup

  const withdrawCountLimitThreshold = store.AppStaticConfigStore?.cashierConfig?.withdrawCountLimitsConfig?.withdrawCountLimitThreshold || 3
  const standardWithdrawDesc =
    store.AppStaticConfigStore.cashierConfig?.withdrawFlowMessages?.standard?.desc || 'Processed by the end of next calendar day'
  const { isStandardWithdrawalChargable, normalFreeMonthlyWithdrawCount, normalFreeMonthlyWithdrawConsumedCount, tdsBonusWithdrawCheck, aicWithdrawData } = store.WithDrawStore
  const withdrawModeCommonProps = {
    instantMaxCount,
    instantAvailableCount,
    isInstantWithdrawLimitExhausted,
    isInstantWithdrawLimitUnavailable,
    withdrawalCountLimits,
    normalFreeMonthlyWithdrawCount: normalFreeMonthlyWithdrawCount + aicWithdrawData?.totalWithdrawCount,
    normalFreeMonthlyWithdrawConsumedCount: normalFreeMonthlyWithdrawConsumedCount + aicWithdrawData?.usedWithdrawCount,
    isStandardWithdrawalChargable,
    isInstantUsed,
    isInstantWithdrawDisabled
  }
  const isActiveMember = aicWithdrawData?.aicMember && new Date(aicWithdrawData?.expiryDate).getTime() > Date.now()
  const paymentButtonsDebounce = store.AppStaticConfigStore.cashierConfig?.paymentButtonsDebounce || 1000
  const getInstantWithdrawDetails = () => {
    const applicableFeeRate = instantWithdraw.rateOfFee
    const applicableFeeAmount = instantWithdraw.feeAmount
    let finalFeeRate = instantWithdraw.discountRateApplicableOnFee
    let finalFeeAmount = instantWithdraw.discountAmountApplicableOnFee
    if (instantWithdraw.isFeeWaived || instantWithdraw.isEligibleForDailyFirstFreeWithdrawal) {
      finalFeeRate = 0
      finalFeeAmount = 0
    } else if (instantWithdraw.discountRateApplicableOnFee) {
      finalFeeRate = instantWithdraw.discountRateApplicableOnFee
      finalFeeAmount = instantWithdraw.discountAmountApplicableOnFee
    }
    return { applicableFeeRate, applicableFeeAmount, finalFeeRate, finalFeeAmount, amount: instantWithdraw.amount }
  }

  const getNormalWithdrawDetails = () => {
    const applicableFeeRate = normalWithdraw.rateOfFee
    const applicableFeeAmount = normalWithdraw.feeAmount
    let finalFeeRate = normalWithdraw.discountRateApplicableOnFee
    let finalFeeAmount = normalWithdraw.discountAmountApplicableOnFee
    if (normalWithdraw.isFeeWaived || normalWithdraw.isEligibleForDailyFirstFreeWithdrawal) {
      finalFeeRate = 0
      finalFeeAmount = 0
    }
    return { applicableFeeRate, applicableFeeAmount, finalFeeRate, finalFeeAmount, amount: normalWithdraw.amount }
  }

  const isStandardWithdrawDisable = () => withdrawalCountLimits && standardLimits?.least_available?.available < 1

  const isInstantWithdrawDisable = () => isInstantWithdrawLimitExhausted || instantLimits?.least_available?.available < 1 || isInstantWithdrawDisabled

  const onProceed = () => {
    onConfirm(mode === WithdrawalType.INSTANT, isTaxesBreakupExpanded.current)
  }

  const onPressTaxes = () => {
    isTaxesBreakupExpanded.current = true
    setTaxCollapsed(!isTaxCollapsed)
    trackEventCleverTap(
      TRACK_EVENTS.SEE_HOW_IT_IS_CALCULATED_DEPOSIT,
      store.AuthStore,
      { screenName: store.NavigationState.currentRouteName || '' },
      true,
      true
    )
  }

  const onModalOpen = () => {
    if (isStandardWithdrawDisable()) {
      if (!isInstantWithdrawDisable()) {
        setMode(WithdrawalType.INSTANT)
      } else {
        setMode('')
      }
    } else {
      setMode(WithdrawalType.NORMAL)
    }
  }

  const onModalClose = () => {
    onClose()
    setIsWithdrawLimitTableCollapsed(true)
    setTaxCollapsed(true)
  }

  const renderWithdrawLimits = () => (
    <CustomView style={styles.WithdrawLimitsContainer}>
      <CustomTouchableOpacity
        style={[styles.ViewWithdrawLimits, !isWithdrawLimitTableCollapsed && styles.ViewWithdrawLimitBorderBottom]}
        onPress={() => setIsWithdrawLimitTableCollapsed(!isWithdrawLimitTableCollapsed)}
        activeOpacity={0.9}
      >
        <CustomView style={styles.SettingsIconContainer}>
          <Icon name={'table-drawer-table-settings'} size={18} color={colors.palette.redF27} />
        </CustomView>
        <CustomText style={styles.ViewWithdrawCountText}>{'View your withdrawal count break down'}</CustomText>
        {isDark
          ? (
            <SVGS.CaretDownWhite height={8} width={8} style={!isWithdrawLimitTableCollapsed && styles.CaretUp} />
          )
          : (
            <SVGS.CaretDown height={8} width={8} style={!isWithdrawLimitTableCollapsed && styles.CaretUp} />
          )}
      </CustomTouchableOpacity>
      <Collapsible collapsed={isWithdrawLimitTableCollapsed}>
        <WithdrawLimitTable containerStyle={styles.WithdrawLimitsTable} withdrawCountLimitThreshold={withdrawCountLimitThreshold} />
      </Collapsible>
    </CustomView>
  )

  const instantWithdrawDetails = getInstantWithdrawDetails()
  const normalWithdrawDetails = getNormalWithdrawDetails()
  const withdrawDetails = mode === WithdrawalType.INSTANT ? instantWithdrawDetails : normalWithdrawDetails
  const renderContent = (
    <CustomView style={styles.ContentContainer}>
      <CustomScrollView nestedScrollEnabled>
        <CustomText style={styles.Heading}>Select withdrawal type</CustomText>
        {withdrawalCountLimits && renderWithdrawLimits()}
        <WithdrawMode
          testId={'withdraw-type-standard'}
          title={'Standard Withdrawal'}
          subtitle={standardWithdrawDesc}
          applicableFee={normalWithdrawDetails.applicableFeeAmount}
          fee={normalWithdrawDetails.finalFeeAmount}
          feeText={normalWithdrawDetails.finalFeeAmount > 0 && 'Fee Applicable'}
          recommended={true}
          onPress={() => setMode(WithdrawalType.NORMAL)}
          selected={mode === WithdrawalType.NORMAL}
          type={WithdrawalType.NORMAL}
          disabled={isStandardWithdrawDisable()}
          standardWithdrawRate={normalWithdrawDetails?.applicableFeeRate || 0}
          isAicMember={isActiveMember}
          {...withdrawModeCommonProps}
        />

        <WithdrawMode
          testId={'withdraw-type-instant'}
          title={'Instant Withdrawal'}
          subtitle={'Usually processed within 10 seconds'}
          applicableFee={instantWithdrawDetails.applicableFeeAmount}
          fee={instantWithdrawDetails.finalFeeAmount}
          feeText={instantWithdrawDetails.finalFeeAmount > 0 && 'Fee Applicable'}
          selected={mode === WithdrawalType.INSTANT}
          onPress={() => setMode(WithdrawalType.INSTANT)}
          disabled={isInstantWithdrawDisable()}
          type={WithdrawalType.INSTANT}
          {...withdrawModeCommonProps}
        />

        <Breakup
          onPressTaxes={onPressTaxes}
          mode={mode}
          taxes={withdrawTaxes}
          isTaxCollapsed={isTaxCollapsed}
          taxBreakup={withdrawTaxBreakup}
          withdrawDetails={withdrawDetails}
          withdrawalAmount={withdrawalAmount}
          tdsBonusWithdrawCheck={tdsBonusWithdrawCheck}
          isNewWithdrawApi={isNewWithdrawApi}
        />
      </CustomScrollView>

      <CustomButton
        testID={'withdraw-type-withdraw-button'}
        onPress={onProceed}
        title={`WITHDRAW ${mode === WithdrawalType.INSTANT || isNewWithdrawApi ? '₹' + withdrawDetails.amount : ''}`}
        type="solid"
        style={styles.WithdrawButton}
        titleStyle={styles.WithdrawButtonText}
        disabled={isStandardWithdrawDisable() && isInstantWithdrawDisable()}
        disabledContainerStyle={styles.DisabledProceedButton}
        debounceDelay={paymentButtonsDebounce}
      />
    </CustomView>
  )

  return isOpenedFromFTW
    ? (
      renderContent
    )
    : (
      <SwipeModal
        tag={'CashierWithdrawFundsBreakupModal'}
        onBackdropPress={onModalClose}
        onModalOpening={onModalOpen}
        onModalHide={onModalClose}
        showHeader={false}
        animationOffset={-350}
        isVisible={isVisible}
        containerStyle={styles.ModalContainer}
        enableSwipe={true}
        modalType={ModalType.ANIMATED}
      >
        {renderContent}
      </SwipeModal>
    )
})
