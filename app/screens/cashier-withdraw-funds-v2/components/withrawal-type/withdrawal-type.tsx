import React, { Fragment, useRef, useState } from 'react'
import Collapsible from 'react-native-collapsible'

import {
  CustomButton,
  CustomLinearGradient,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  ModalType,
  SwipeModal,
} from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './withdrawal-type.styles'
import { observer } from 'mobx-react-lite'

import ArrowDownIcon from '../../assets/arrow-down.svg'
import ArrowDownWhiteIcon from '../../assets/arrow-down-white.svg'
import ThunderboltIcon from '../../assets/thurnder-bolt-icon.svg'
import { addCommasToNumber, fixedToDecimal } from '@baazi-games/js-common-utils'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { CaretDown, CaretDownWhite } from '../../../../components/deposit-breakup-gst/assets'
import { WithdrawLimitTable } from '../withdraw-limits-table'
import { WithdrawalType } from '@constants'
import moment from 'moment/moment'

export type WithdrawTypeModalProps = {
  isVisible: boolean
  taxBreakup: Array<{ [info: string]: string | number | boolean }>
  onConfirm: FunctionType
  onClose: FunctionType
  selectedMethod: string
  instantAvailableCount: number
  instantMaxCount: number
  isInstantWithdrawLimitExhausted: boolean
  normalWithdraw: ObjectType
  instantWithdraw: ObjectType
  taxes: number
  openDeductionInfo: FunctionType
  isInstantWithdrawLimitUnavailable: boolean
  withdrawalCountLimits: any
  isOpenedFromFTW?: boolean,
  withdrawalAmount?:string
}

const Mode = {
  instant: 'instant',
  normal: 'normal'
}

export const WithdrawTypeModal = observer((props: WithdrawTypeModalProps) => {
  const {
    isVisible,
    taxBreakup,
    onConfirm,
    instantWithdraw = {},
    normalWithdraw = {},
    isOpenedFromFTW,
    withdrawalAmount,
  } = props
  // const isInstantWithdrawLimitExhausted = false
  const {
    onClose,
    selectedMethod,
    instantMaxCount,
    instantAvailableCount,
    isInstantWithdrawLimitExhausted,
    isInstantWithdrawLimitUnavailable,
    taxes,
    openDeductionInfo,
    withdrawalCountLimits,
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
  const withdrawCountLimitThreshold = store.AppStaticConfigStore?.cashierConfig?.withdrawCountLimitsConfig?.withdrawCountLimitThreshold || 3
  const standardWithdrawDesc = store.AppStaticConfigStore.cashierConfig?.withdrawFlowMessages?.standard?.desc || 'Processed by the end of next calendar day'
  const { isStandardWithdrawalChargable, normalFreeMonthlyWithdrawCount, normalFreeMonthlyWithdrawConsumedCount } = store.WithDrawStore
  const getInstantWithdrawDetails = () => {
    const applicableFeeRate = instantWithdraw.rateOfFee
    const applicableFeeAmount = instantWithdraw.feeAmount
    let finalFeeRate = instantWithdraw.discountRateApplicableOnFee
    let finalFeeAmount = instantWithdraw.discountAmountApplicableOnFee
    if (instantWithdraw.isFeeWaived || instantWithdraw.isEligibleForFtw) {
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
    if (normalWithdraw.isFeeWaived || normalWithdraw.isEligibleForFtw) {
      finalFeeRate = 0
      finalFeeAmount = 0
    }
    return { applicableFeeRate, applicableFeeAmount, finalFeeRate, finalFeeAmount, amount: normalWithdraw.amount }
  }

  const isStandardWithdrawDisable = () => {
    return withdrawalCountLimits && standardLimits?.least_available?.available < 1
  }

  const isInstantWithdrawDisable = () => {
    return (isInstantWithdrawLimitExhausted || instantLimits?.least_available?.available < 1)
  }

  const onProceed = () => {
    onConfirm(mode === Mode.instant, isTaxesBreakupExpanded.current)
  }

  const onPressTaxes = () => {
    isTaxesBreakupExpanded.current = true
    setTaxCollapsed(!isTaxCollapsed)
    trackEventCleverTap(TRACK_EVENTS.SEE_HOW_IT_IS_CALCULATED_DEPOSIT, store.AuthStore, { screenName: store.NavigationState.currentRouteName || "" }, true, true)
  }

  const onModalOpen = () => {
    isStandardWithdrawDisable() ? (!isInstantWithdrawDisable() ? setMode(Mode.instant) : setMode('')) : setMode(Mode.normal)
  }

  const onModalClose = () => {
    onClose()
    setIsWithdrawLimitTableCollapsed(true)
    setTaxCollapsed(true)
  }

  const WithdrawMode = ({
    testId,
    selected,
    title,
    subtitle,
    applicableFee,
    fee,
    feeText,
    renderFooter = null,
    recommended = false,
    onPress,
    disabled = false,
    type
  }) => {
    const borderColors = selected
      ? ['#208EF7', '#208EF7']
      : isDark
        ? [colors.palette.grey373, colors.palette.grey373]
        : [colors.palette.black212 + '10', colors.palette.black212 + '10']
    const opacity = disabled ? 0.4 : 1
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
              {selected ? (
                <Icon name={'radio-checked'} style={styles.CheckedIcon} />
              ) : (
                <Icon name={'radio-unchecked'} style={styles.UncheckedIcon} />
              )}
                <CustomView style={styles.ModeTitleContainer}>
                  <CustomView style={styles.RowCentered}>
                    <CustomText style={styles.ModeTitle}>
                      {title}
                    </CustomText>
                    {type === Mode.instant && <ThunderboltIcon style={styles.LottieView}/> }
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
                  {fee > 0 ? (
                    <CustomText style={styles.BlackMediumText}>{'\u20B9' + fee}</CustomText>
                  ) : (
                    <CustomText style={styles.GreenText}>{'FREE'}</CustomText>
                  )}
                </CustomView>
                {feeText && <CustomText style={[styles.LightGreySmallText, styles.FeeText]}>{feeText}</CustomText>}
              </CustomView>
            </CustomView>
          </CustomTouchableOpacity>
        </CustomLinearGradient>
        {renderFooter && renderFooter(instantAvailableCount, instantMaxCount, type === Mode.instant)}
      </CustomView>
    )
  }

  const renderFooter = (availableCount: number, maxCount: number, isInstantWithdraw) => {
    const withdrawCountLimits = isInstantWithdraw ? instantLimits : standardLimits
    const isLowWithdrawCounts = withdrawCountLimits && withdrawCountLimits?.least_available?.available < withdrawCountLimitThreshold
    const renderOldFlow =
      isInstantWithdrawLimitExhausted && isInstantWithdraw ? (
        <CustomText style={withdrawCountLimits ? styles.SelectedModeSubTextError : styles.InstantWithdrawLimitExhaustedMessage}>
          {isInstantWithdrawLimitUnavailable
            ? 'Instant Withdrawals unavailable at the moment'
            : 'The amount requested is not eligible for instant withdrawal'}
        </CustomText>
      ) : withdrawCountLimits ? (
        `${withdrawCountLimits?.least_available?.available}/${withdrawCountLimits?.least_available?.total} ${withdrawCountLimits?.least_available?.type} withdrawals left`
      ) : (
        `${availableCount}/${maxCount} Withdrawal left today`
      )

    const normalWithdrawalAvailableCount = normalFreeMonthlyWithdrawCount - normalFreeMonthlyWithdrawConsumedCount
    const isNormalWithdrawCountExhausted = normalWithdrawalAvailableCount <= 0

    const nextMonth = moment().add(1, 'months').format('MMM')
    const renderNewStandardFlow = isNormalWithdrawCountExhausted ? (
      <CustomView style={styles.WithdrawModeFooterText}>
        <CustomText style={[styles.FooterMessage, styles.FooterMessageValue, styles.FooterRedMessage]}>{`${normalFreeMonthlyWithdrawCount}/${normalFreeMonthlyWithdrawCount} Used`}</CustomText>
        <CustomText style={styles.FooterMessage}>{`Free withdrawal next available from 1st ${nextMonth}`}</CustomText>
      </CustomView>
    ) : (
      <CustomView style={styles.WithdrawModeFooterText}>
        <CustomText style={[styles.FooterMessage, styles.FooterMessageValue, styles.FooterGreenMessage]}>{`${normalWithdrawalAvailableCount}/${normalFreeMonthlyWithdrawCount} Free`}</CustomText>
        <CustomText style={styles.FooterMessage}>withdrawals left this month</CustomText>
      </CustomView>
    )
    return (
      <CustomView style={styles.WithdrawModeFooter}>
        <CustomText style={[styles.SelectedModeSubText, isLowWithdrawCounts && styles.SelectedModeSubTextError]}>
          {isStandardWithdrawalChargable && !withdrawalCountLimits && !isInstantWithdraw ? renderNewStandardFlow : renderOldFlow}
        </CustomText>
      </CustomView>
    )
  }

  const renderWithdrawLimits = () => {
    return (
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
            ? <CaretDownWhite height={8} width={8} style={!isWithdrawLimitTableCollapsed && styles.CaretUp}/>
            : <CaretDown height={8} width={8} style={!isWithdrawLimitTableCollapsed && styles.CaretUp}/>}
        </CustomTouchableOpacity>
        <Collapsible collapsed={isWithdrawLimitTableCollapsed}>
          <WithdrawLimitTable containerStyle={styles.WithdrawLimitsTable} withdrawCountLimitThreshold={withdrawCountLimitThreshold} />
        </Collapsible>
      </CustomView>
    )
  }

  const instantWithdrawDetails = getInstantWithdrawDetails()
  const normalWithdrawDetails = getNormalWithdrawDetails()
  const withdrawDetails = mode === Mode.instant ? instantWithdrawDetails : normalWithdrawDetails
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
            onPress={() => setMode(Mode.normal)}
            selected={mode === Mode.normal}
            type={Mode.normal}
            renderFooter={(isStandardWithdrawalChargable || !!withdrawalCountLimits) && renderFooter}
            disabled={isStandardWithdrawDisable()}
          />

          <WithdrawMode
            testId={'withdraw-type-instant'}
            title={'Instant Withdrawal'}
            subtitle={'Usually processed within 10 seconds'}
            applicableFee={instantWithdrawDetails.applicableFeeAmount}
            fee={instantWithdrawDetails.finalFeeAmount}
            feeText={instantWithdrawDetails.finalFeeAmount > 0 && 'Fee Applicable'}
            renderFooter={renderFooter}
            selected={mode === Mode.instant}
            onPress={() => setMode(Mode.instant)}
            disabled={isInstantWithdrawDisable()}
            type={Mode.instant}
          />

          <CustomView style={styles.BreakupContainer} testID="withdraw-type-deductions">
            <CustomView style={styles.HorizontalPadding}>

            <CustomView style={[styles.RowCentered, styles.JustifyBetween, styles.TaxContainer]}>
                <CustomText style={styles.BreakupTexts}>Requested Amount</CustomText>
               <CustomText style={ styles.BlackMediumText}>₹{withdrawalAmount}</CustomText>
              </CustomView>

              <CustomView style={styles.RowCentered}>
                <CustomText style={styles.BreakupHeaderText}>Deductions </CustomText>
                <CustomTouchableOpacity onPress={openDeductionInfo} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
                </CustomTouchableOpacity>
              </CustomView>
              <CustomView style={[styles.RowCentered, styles.JustifyBetween, styles.TaxContainer]}>
                <CustomText style={styles.BreakupTexts}>TDS Applicable </CustomText>
                {mode === Mode.normal ? <CustomText style={ styles.BlackMediumText}>To be calculated</CustomText>
                  : <CustomText style={styles.BreakupTexts}>
                {(Number(taxes) > 0 ? '-' : '') + '\u20B9'}
                {taxes}
              </CustomText>
                }

              </CustomView>
              {mode === Mode.normal ? <CustomView style={styles.TdsApplicable}>
                <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon}/>
                <CustomText style={styles.TdsText}>TDS will be calculated as per your tax ledger at the time of processing your request</CustomText>

              </CustomView> : <CustomTouchableOpacity style={[styles.RowCentered, styles.TaxesBreakupButton]} onPress={onPressTaxes}>
                <CustomText style={styles.TaxesBreakupButtonText}>{'See how this is calculated  '}</CustomText>
                {isDark ? (
                  <ArrowDownWhiteIcon style={!isTaxCollapsed && styles.Rotate180} />
                ) : (
                  <ArrowDownIcon style={!isTaxCollapsed && styles.Rotate180} />
                )}
              </CustomTouchableOpacity>
}
            </CustomView>

            {mode === Mode.instant ? <Collapsible collapsed={isTaxCollapsed} style={styles.TaxesContainer}>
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
            </Collapsible> : null}

            <CustomView style={styles.HorizontalPadding}>
              <CustomView style={styles.BreakupItemContainer}>
                <CustomText style={styles.BreakupTexts}>
                  {`${mode === WithdrawalType.INSTANT ? 'Instant' : 'Standard'} withdrawal fee ${
                    withdrawDetails.applicableFeeRate ? '@' + withdrawDetails.applicableFeeRate + '%' : ''
                  }`}
                </CustomText>
                <CustomView style={styles.RowCentered}>
                  {withdrawDetails.applicableFeeAmount > withdrawDetails.finalFeeAmount && withdrawDetails.applicableFeeAmount > 0 && (
                    <CustomText style={[styles.LineThroughBreakupDetail, styles.LightGreySmallText]}>
                      -₹{withdrawDetails.applicableFeeAmount}
                    </CustomText>
                  )}
                  {withdrawDetails.finalFeeAmount > 0 ? (
                    <CustomText style={styles.BlackMediumText}>{'-' + '\u20B9' + withdrawDetails.finalFeeAmount}</CustomText>
                  ) : (
                    <CustomText style={styles.GreenText}>{'FREE'}</CustomText>
                  )}
                </CustomView>
              </CustomView>

              <CustomText ellipsizeMode={'clip'} numberOfLines={1} style={styles.DottedLine}>
                ------------------------------------------------------------------------------------------------------------------------------
              </CustomText>

              <CustomView style={styles.TobePaidContainer}>
                <CustomText style={styles.BoldText}>{'Net Payable'}</CustomText>
                <CustomText style={styles.BoldText}>{`${mode === Mode.instant ? "₹" + withdrawDetails.amount : "To be calculated"}`}</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomScrollView>

        <CustomButton
          testID={'withdraw-type-withdraw-button'}
          onPress={onProceed}
          title={`WITHDRAW ${mode === Mode.instant ? "₹" + withdrawDetails.amount : ""}`}
          type="solid"
          style={styles.WithdrawButton}
          titleStyle={styles.WithdrawButtonText}
          disabled={isStandardWithdrawDisable() && isInstantWithdrawDisable()}
          disabledContainerStyle={styles.DisabledProceedButton}
        />
      </CustomView>
  )
  if (isOpenedFromFTW) {
    return renderContent
  } else {
    return (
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
  }

})
