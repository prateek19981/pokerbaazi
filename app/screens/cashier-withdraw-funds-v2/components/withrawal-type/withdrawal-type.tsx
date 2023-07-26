import React, { Fragment, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, ActivityIndicatorComponent, View } from 'react-native'
import Collapsible from 'react-native-collapsible'

import {
  CheckBox,
  CustomButton,
  CustomFlashList,
  CustomGradient,
  CustomImage,
  CustomLottieView,
  CustomScrollView,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  CustomView,
  GradientBorder,
  Icon,
  ModalType,
  SwipeModal,
} from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './withdrawal-type.styles'
import { observer } from 'mobx-react-lite'
import { TRACK_EVENTS, images } from '@utils'

import ThunderBolt from '../../assets/thunder-bolt.json'
import ArrowDownIcon from '../../assets/arrow-down.svg'
import ArrowDownWhiteIcon from '../../assets/arrow-down-white.svg'
import ThunderboltIcon from '../../assets/thurnder-bolt-icon.svg'

type WithdrawTypeModalProps = {
  isVisible: boolean
  taxBreakup: Array<{ [info: string]: string | number }>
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
    openDeductionInfo
  } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isExpandedWithdrawBreakupDetails, setIsExpandedWithdrawBreakupDetails] = useState(true)
  const [isUPIDefault, setIsUPIDefault] = useState(false)
  const [upi, setUpi] = useState('')
  const [mode, setMode] = useState(selectedMethod)
  const [isTaxCollapsed, setTaxCollapsed] = useState(true)
  const isTaxesBreakupExpanded = useRef(false)
  const lottieRef = useRef()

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

  const onProceed = () => {
    onConfirm(mode === Mode.instant, isTaxesBreakupExpanded.current)
  }

  const onPressTaxes = () => {
    isTaxesBreakupExpanded.current = true
    setTaxCollapsed(!isTaxCollapsed)
  }

  const onModalOpen = () => {
    setMode(isInstantWithdrawLimitExhausted ? Mode.normal : Mode.instant)
  }

  const onModalClose = () => {
    onClose()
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
    showFlashAfterSubtitle = false,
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
          <CustomGradient colors={['#208EF7', '#1D3481']} useAngle={true} angle={90} style={styles.RecommendedContainer}>
            <CustomText style={styles.RecommendedText}>Recommended</CustomText>
          </CustomGradient>
        )}
        <CustomGradient colors={borderColors} style={styles.WithdrawModeContainer} useAngle={true} angle={90}>
          <CustomTouchableOpacity disabled={disabled} onPress={onPress} activeOpacity={1} style={styles.UpiContainer}>
            <View style={styles.UpiMainRow}>
              {selected ? (
                <Icon name={'radio-checked'} style={styles.CheckedIcon} />
              ) : (
                <Icon name={'radio-unchecked'} style={styles.UncheckedIcon} />
              )}
                <CustomView style={styles.ModeTitleContainer}>
                  <CustomView style={styles.RowCentered}>
                    <CustomText style={styles.ModeTitle}>
                      {title}
                      {/* { type === Mode.instant && <CustomImage
                      source={images['image_flash_icon']}
                      style={styles.FlashIcon}
                      resizeMode='contain'
                    /> } */}
                      {/* {type === Mode.instant && <ThunderboltIcon style={{ transform: [{ translateY: -15 }, { translateX: 10 }] }}/> } */}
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
                    <CustomText style={styles.RedText}>{'\u20B9' + fee}</CustomText>
                  ) : (
                    <CustomText style={styles.GreenText}>{'FREE'}</CustomText>
                  )}
                </CustomView>
                {feeText && <CustomText style={[styles.LightGreySmallText, styles.FeeText]}>{feeText}</CustomText>}
              </CustomView>
            </View>
          </CustomTouchableOpacity>
        </CustomGradient>
        {renderFooter && renderFooter(instantAvailableCount, instantMaxCount)}
      </CustomView>
    )
  }

  const renderFooter = (availableCount, maxCount) => {
    return (
      <CustomView style={styles.WithdrawModeFooter}>
        <CustomText style={styles.SelectedModeSubText}>
          {isInstantWithdrawLimitExhausted ? (
            <CustomText style={styles.InstantWithdrawLimitExhaustedMessage}>{isInstantWithdrawLimitUnavailable ? 'Instant Withdrawals unavailable at the moment' : 'You have reached your instant withdrawal limit for today.'}</CustomText>
          ) : (
            `${availableCount}/${maxCount} Withdrawal left today`
          )}
        </CustomText>
      </CustomView>
    )
  }

  const instantWithdrawDetails = getInstantWithdrawDetails()
  const normalWithdrawDetails = getNormalWithdrawDetails()
  const withdrawDetails = mode === Mode.instant ? instantWithdrawDetails : normalWithdrawDetails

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
    >
      <CustomView style={styles.ContentContainer}>
        <CustomText style={styles.Heading}>Select withdrawal type</CustomText>

        <WithdrawMode
          testId={'withdraw-type-instant'}
          title={'Instant Withdrawal'}
          subtitle={'Usually processed within 10 seconds'}
          showFlashAfterSubtitle={true}
          applicableFee={instantWithdrawDetails.applicableFeeAmount}
          fee={instantWithdrawDetails.finalFeeAmount}
          feeText={instantWithdrawDetails.finalFeeAmount > 0 && 'Fee Applicable'}
          renderFooter={renderFooter}
          recommended={true}
          selected={mode === Mode.instant}
          onPress={() => setMode(Mode.instant)}
          disabled={isInstantWithdrawLimitExhausted}
          type={Mode.instant}
        />
        <WithdrawMode
          testId={'withdraw-type-standard'}
          title={'Standard Withdrawal'}
          subtitle={'Processed by the end of next calendar day'}
          applicableFee={normalWithdrawDetails.applicableFeeAmount}
          fee={normalWithdrawDetails.finalFeeAmount}
          feeText={normalWithdrawDetails.finalFeeAmount > 0 && 'Fee Applicable'}
          // borderColor={isDark ? colors.palette.grey373 : colors.palette.black212 + '10'}
          onPress={() => setMode(Mode.normal)}
          selected={mode === Mode.normal}
          type={Mode.normal}
        />

        <CustomView style={styles.BreakupContainer} testID='withdraw-type-deductions'>
          <CustomView style={styles.HorizontalPadding}>
            <CustomView style={styles.RowCentered}>
              <CustomText style={styles.BreakupHeaderText}>Deductions </CustomText>
              <CustomTouchableOpacity onPress={openDeductionInfo} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
              </CustomTouchableOpacity>
            </CustomView>
            <CustomView style={[styles.RowCentered, styles.JustifyBetween, styles.TaxContainer]}>
              <CustomText style={styles.BreakupTexts}>Taxes </CustomText>
              <CustomText style={styles.BreakupTexts}>
                {taxes ? '\u20B9' : ''}
                {taxes}
              </CustomText>
            </CustomView>
            <CustomTouchableOpacity style={[styles.RowCentered, styles.TaxesBreakupButton]} onPress={onPressTaxes}>
              <CustomText style={styles.TaxesBreakupButtonText}>{'See how this is calculated  '}</CustomText>
              {isDark ? <ArrowDownWhiteIcon style={!isTaxCollapsed && styles.Rotate180} />
                : <ArrowDownIcon style={!isTaxCollapsed && styles.Rotate180}/>}
            </CustomTouchableOpacity>
          </CustomView>

          <Collapsible collapsed={isTaxCollapsed} style={styles.TaxesContainer}>
            {taxBreakup.map(({ info, value }, index) => (
              <Fragment key={`info-${index}`}>
                <CustomView style={styles.TaxesItemContainer}>
                  <CustomText style={styles.BreakupDetailTexts}>{info}</CustomText>
                  <CustomText style={styles.BreakupDetailTexts}>
                    {value ? '\u20B9' : ''}
                    {value}
                  </CustomText>
                </CustomView>
              </Fragment>
            ))}
          </Collapsible>

          <CustomView style={styles.HorizontalPadding}>
            <CustomView style={styles.BreakupItemContainer}>
              <CustomText style={styles.BreakupTexts}>
                {`${mode === Mode.instant ? 'Instant' : 'Standard'} withdrawal fee ${
                  withdrawDetails.applicableFeeRate ? '@' + withdrawDetails.applicableFeeRate + '%' : ''
                }`}
              </CustomText>
              <CustomView style={styles.RowCentered}>
                {withdrawDetails.applicableFeeAmount > withdrawDetails.finalFeeAmount && (
                  <CustomText style={[styles.LineThroughBreakupDetail, styles.LightGreySmallText]}>₹{withdrawDetails.applicableFeeAmount}</CustomText>
                )}
                {withdrawDetails.finalFeeAmount > 0 ? <CustomText style={styles.RedText}>{'\u20B9' + withdrawDetails.finalFeeAmount}</CustomText>
                  : <CustomText style={styles.GreenText}>{'FREE'}</CustomText>
                }
              </CustomView>
            </CustomView>

            <CustomText ellipsizeMode='clip' numberOfLines={1} style={styles.DottedLine}>
      ------------------------------------------------------------------------------------------------------------------------------
    </CustomText>

            <CustomView style={styles.TobePaidContainer}>
              <CustomText style={styles.BoldText}>{'Withdrawal Amount'}</CustomText>
              <CustomText style={styles.BoldText}>₹{withdrawDetails.amount}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>

        <CustomButton
          testID='withdraw-type-withdraw-button'
          onPress={onProceed}
          title={`WITHDRAW ₹${withdrawDetails.amount}`}
          type="solid"
          style={styles.WithdrawButton}
          titleStyle={styles.WithdrawButtonText}
        />
      </CustomView>
    </SwipeModal>
  )
})
