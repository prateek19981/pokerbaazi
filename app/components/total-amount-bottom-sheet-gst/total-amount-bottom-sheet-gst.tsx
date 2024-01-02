import React, { useEffect, useRef, useState } from 'react'
import { Keyboard, TouchableOpacity, View } from 'react-native'
import { CustomLinearGradient, CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './total-amount-bottom-sheet-gst.styles'
import Animated, { SlideInDown } from 'react-native-reanimated'
import Info from './assets/info-icon.svg'
import { BottomSpace, PaymentMethodModes } from '@constants'
import { useStores } from '@models'
import Collapsible from 'react-native-collapsible'
import { TRACK_EVENTS, convertNumberToCommasKLC, images, trackEventCleverTap } from '@utils'
import { CaretDown, CaretDownWhite, CaretUp, CaretUpWhite } from '../deposit-breakup/assets'
import CelebrationIcon from '../../screens/cashier-add-cash-method/assets/celebration-icon.svg'
import HeartLottie from './assets/heart.json'
import HurrayLottie from './assets/hurray.json'
import CaretRight from '../../screens/cashier-add-cash/components/deposit-dynamic-breakup/assets/caret-right.svg'

const emptyHeart = (isDark) => {
  return isDark ? images.heart_empty_dark : images.heart_empty
}

export const TotalAmountBottomSheetGst = (props: TotalAmountBottomSheetProps) => {
  const { onDepositPress, paymentMethod, isExpandable = true, show, setBottomSpace, isPaymentEnabled = true } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { gatewayFees, gst, amountToBeCredited = 0, gstApplicableOnDeposit = false }: PaymentStoreForBottomSheet = store.PaymentStore
  const { rate = 0, amountToBeRefunded = 0, amount: gstAmount = 0 } = gst || {}
  const gstPaid = +(gstAmount - amountToBeRefunded).toFixed(2)
  const isGstBorneByUser = gstAmount !== amountToBeRefunded

  const getDepositDataFrom = (gatewayFees: GatewayFees) => {
    let gatewayFee: {
      feeRate: number
      discFeeRate: number
      depositFee: number
      discDepositFee: number
      gstOnDepositFee: number
      gstOnDiscDepositFee: number
      totalAmountWithFeeGst: number
      totalAmountWithDiscFeeGst: number
      maxCap: number
      mode: string
      requestedAmount: number
      feeGstRate: number
    }
    switch (paymentMethod) {
      case PaymentMethodModes.CC:
        gatewayFee = {
          ...gatewayFees.cc,
          feeGstRate: gatewayFees.feeGstRate,
          requestedAmount: gatewayFees.requestedAmount,
          mode: 'Credit Card',
        }
        break
      case PaymentMethodModes.DC:
        gatewayFee = {
          ...gatewayFees.dc,
          feeGstRate: gatewayFees.feeGstRate,
          requestedAmount: gatewayFees.requestedAmount,
          mode: 'Debit Card',
        }
        break
      case PaymentMethodModes.NETBANKING:
        gatewayFee = {
          ...gatewayFees.nb,
          feeGstRate: gatewayFees.feeGstRate,
          requestedAmount: gatewayFees.requestedAmount,
          mode: 'Net Banking',
        }
        break
      case PaymentMethodModes.UPI:
        gatewayFee = {
          ...gatewayFees.upi,
          feeGstRate: gatewayFees.feeGstRate,
          requestedAmount: gatewayFees.requestedAmount,
          mode: 'UPI',
        }
        break
      case PaymentMethodModes.WALLET:
        gatewayFee = {
          ...gatewayFees.wallet,
          feeGstRate: gatewayFees.feeGstRate,
          requestedAmount: gatewayFees.requestedAmount,
          mode: 'Wallet',
        }
        break
      case 'unknown':
        gatewayFee = {
          ...gatewayFees.cc,
          feeGstRate: gatewayFees.feeGstRate,
          requestedAmount: gatewayFees.requestedAmount,
          mode: 'Credit Card',
        }
        break
      default:
        gatewayFee = null
        break
    }
    return gatewayFee ? {
      depositRequested: gatewayFee.requestedAmount,
      processingFeesTotal: Number((gatewayFee.depositFee + gatewayFee.gstOnDepositFee).toFixed(2)),
      processingFeesTotalDisc: Number((gatewayFee.discDepositFee + gatewayFee.gstOnDiscDepositFee).toFixed(2)),

      processingFeeBreakup: {
        processingFeesRate: gatewayFee.feeRate,
        processingFees: gatewayFee.depositFee,
        processingFeesDisc: gatewayFee.discDepositFee,
        mode: gatewayFee.mode,
        gstOnProcessingFeeRate: gatewayFee.feeGstRate,
        gstOnProcessingFee: gatewayFee.gstOnDepositFee,
        gstOnProcessingFeeDisc: gatewayFee.gstOnDiscDepositFee
      },
      limitedOffer: Number((gatewayFee.totalAmountWithFeeGst - gatewayFee.totalAmountWithDiscFeeGst).toFixed(2)),
      totalActual: gatewayFee.totalAmountWithFeeGst, // strikethrough
      total: gatewayFee.totalAmountWithDiscFeeGst,
    } : null
  }
  const depositData = getDepositDataFrom(gatewayFees)
  const userAmountForInvalidPaymentMethod = paymentMethod === 'unknown' ? convertNumberToCommasKLC((amountToBeRefunded + amountToBeCredited), false, true) : depositData?.total

  const { processingFeesRate = 0, processingFees = 0, processingFeesDisc = 0, mode = '', gstOnProcessingFee = 0, gstOnProcessingFeeRate = 0, gstOnProcessingFeeDisc = 0 } = depositData?.processingFeeBreakup || {}
  const ifLimitedOffer = depositData?.limitedOffer > 0
  const showLimitedOfferStrip = !gstApplicableOnDeposit && ifLimitedOffer

  const amountYouWillGet = Number((amountToBeCredited + amountToBeRefunded).toFixed(2))
  const amountYouShouldGet = Number(amountToBeCredited)

  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }
  const currencySymbol = '₹'
  const [showTotalSummary, setShowTotalSummary] = useState<boolean>(false)
  const [showProcessingSummary, setShowProcessingSummary] = useState<boolean>(false)
  const [heartSelected, setHeartSelected] = useState<boolean>(false)
  const lottieRef = useRef(null)

  const toggleShowSummary = () => {
    Keyboard.dismiss()
    setShowTotalSummary((value) => !value)
  }

  const toggleShowProcessingSummary = () => {
    Keyboard.dismiss()
    setShowProcessingSummary((value) => !value)
    trackEventCleverTap(TRACK_EVENTS.SEE_HOW_IT_IS_CALCULATED_DEPOSIT, store.AuthStore, { screenName: store.NavigationState.currentRouteName || "" }, true, true)
  }

  useEffect(() => {
    if (!show || !isExpandable) {
      setShowTotalSummary(false)
      setShowProcessingSummary(false)
    }
  }, [show, isExpandable])

  useEffect(() => {
    if (!showTotalSummary) {
      setBottomSpace(BottomSpace.SheetOpenAllBreakupClosed)
    } else if (showTotalSummary && !showProcessingSummary) {
      setBottomSpace(BottomSpace.SheetOpenOnlyProcessingBreakupClosed)
    } else if (showTotalSummary && showProcessingSummary) {
      setBottomSpace(BottomSpace.SheetAllOpen)
    }
    return () => {
      setBottomSpace(BottomSpace.SheetClosed)
    }
  }, [showTotalSummary, showProcessingSummary])

  return show ? (
    <Animated.View entering={SlideInDown.springify().damping(17)} style={styles.SheetContainer}>
      <TouchableOpacity activeOpacity={1} onPress={() => Keyboard.dismiss()}>

        {
          !showTotalSummary && !!amountToBeRefunded
            ? <CustomLinearGradient colors={['rgba(165, 255, 231, 0.15)', 'rgba(183, 240, 225, 0.15) 100%)']} angle={180} style={styles.GstPaidContainer}>
              <CustomView>
              <CelebrationIcon />
              <CustomLottieView source={HurrayLottie} style={styles.HurrayLottie} resizeMode='contain' autoPlay/>
              </CustomView>
              <CustomText style={styles.GstPaidText}>{`₹${amountToBeRefunded} GST paid by PokerBaazi on your behalf`}</CustomText>
            </CustomLinearGradient>
            : null
        }

        <Collapsible collapsed={ !showTotalSummary}>
          <View style={styles.DepositSummaryContianer}>
            <View style={styles.DefaultSummaryContainer}>
              <CustomText numberOfLines={1} style={styles.DefaultSummaryHeading}>
                Deposit Request
              </CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
              </CustomView>
              <View style={styles.FlexGap} />
              <CustomText numberOfLines={1} style={styles.DefaultSummaryValueBold}>
                {currencySymbol}
                {depositData.depositRequested}
              </CustomText>
            </View>

            <View style={styles.DefaultSummaryContainerWithoutRow}>
              <CustomView style={styles.RowSpaceBetween}>
                <CustomText style={styles.DefaultSummaryHeading}>
                  GST Applicable
                </CustomText>
                <CustomView style={styles.TaxComputationIndex}>
                  <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
                </CustomView>
                <View style={styles.FlexGap} />
                <CustomText numberOfLines={1} style={styles.DefaultSummaryValue}>
                  {currencySymbol}
                  {gstAmount}
                </CustomText>
              </CustomView>
              <CustomText style={styles.SubText}>{`@${rate}% on all Deposits`}</CustomText>
            </View>

            {isGstBorneByUser && !!amountToBeRefunded && <>
              <View style={styles.DefaultSummaryContainerWithoutRow}>
                <CustomView style={styles.RowSpaceBetween}>
                  <CaretRight style={styles.CaretRight} />
                  <CustomText style={styles.DefaultSummaryHeading}>
                    GST paid by you
                  </CustomText>
                  <View style={styles.FlexGap} />
                  <CustomText numberOfLines={1} style={styles.DefaultSummaryValue}>
                    {currencySymbol}
                    {gstPaid}
                  </CustomText>
                </CustomView>
              </View>

              <View style={styles.DefaultSummaryContainerWithoutRow}>
                <CustomView style={styles.RowSpaceBetween}>
                  <CaretRight style={styles.CaretRight} />
                  <CustomText style={styles.DefaultSummaryHeading}>
                    GST paid by PokerBaazi
                  </CustomText>
                  <CustomView style={styles.TaxComputationIndex}>
                    <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
                  </CustomView>
                  <View style={styles.FlexGap} />
                  <CustomText numberOfLines={1} style={styles.LimitedOfferValueStyle}>
                    {currencySymbol}
                    {amountToBeRefunded}
                  </CustomText>
                </CustomView>
                <CustomText style={[styles.SubText, styles.CaretRightDiff]}>{`Credited to your Deposit balance`}</CustomText>
              </View>
            </>}

            {!isGstBorneByUser && <View style={styles.DefaultSummaryContainerWithoutRow}>
              <CustomView style={styles.RowSpaceBetween}>
                <CustomText style={styles.DefaultSummaryHeading}>
                  Discount
                </CustomText>
                <CustomView style={styles.TaxComputationIndex}>
                  <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
                </CustomView>
                <View style={styles.FlexGap} />
                <CustomText numberOfLines={1} style={styles.LimitedOfferValueStyle}>
                  {currencySymbol}
                  {amountToBeRefunded}
                </CustomText>
                <CustomTouchableOpacity onPress={() => {
                  setHeartSelected(!heartSelected)
                  if (!heartSelected) {
                    lottieRef.current?.play()
                    trackEventCleverTap(TRACK_EVENTS.DEPOSIT_LIKE_BUTTON_CLICKED, store.AuthStore, { screenName: store.NavigationState.currentRouteName || "" }, true, true)
                  } else {
                    lottieRef.current?.reset()
                  }
                }} hitSlop={hitSlop}>
                  <CustomImage source={heartSelected ? images.heart_selected : emptyHeart(isDark)} height={12} width={25} resizeMode='contain'/>
                  <CustomLottieView ref={lottieRef} source={HeartLottie} style={styles.HeartLottie} resizeMode='contain'/>
                </CustomTouchableOpacity>
              </CustomView>
              <CustomText style={styles.SubText}>{'credited to your Deposit Balance'}</CustomText>
            </View>}

            <CustomLinearGradient colors={[isDark ? 'rgba(0, 169, 75, 0.15)' : colors.palette.green00A, isDark ? 'rgba(32, 142, 247, 0.00)' : colors.palette.green2080]} angle={isDark ? 180 : 0} style={styles.LimitedOfferGradientContainer}>
              <View style={styles.DefaultSummaryContainer}>
              <CustomText numberOfLines={1} style={styles.DefaultSummaryHeading}>
                You Will Get
              </CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
              </CustomView>
              <CustomText style={styles.DefaultSummaryHeading}>-</CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
              </CustomView>
              {!!amountToBeRefunded && <>
                <CustomText style={styles.DefaultSummaryHeading}>+</CustomText>
                <CustomView style={styles.TaxComputationIndex}>
                  <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
                </CustomView>
              </>}
              <View style={styles.FlexGap} />

              {amountYouShouldGet < amountYouWillGet && <CustomText numberOfLines={1} style={styles.DefaultSummaryValueNoDiscount}>
                {currencySymbol}
                {amountYouShouldGet}
              </CustomText>}

              <CustomText numberOfLines={1} style={styles.DefaultSummaryValueBold}>
                {currencySymbol}
                {amountYouWillGet}
              </CustomText>
              </View>
            </CustomLinearGradient>

              <View style={styles.GreyLine} />

            <View style={styles.ProcessingFeeContainer}>
              <CustomText numberOfLines={1} style={styles.DefaultSummaryHeading}>
                Processing Fee (Incl. of GST)
              </CustomText>
              <CustomTouchableOpacity hitSlop={hitSlop} style={styles.InfoIconContainer} onPress={props.onInfoIconPress}>
                <Info />
              </CustomTouchableOpacity>
              <View style={styles.FlexGap} />
              { depositData.processingFeesTotal && depositData.processingFeesTotal > depositData.processingFeesTotalDisc ? <CustomText numberOfLines={1} style={styles.DefaultSummaryValueNoDiscount}>
                {currencySymbol}
                {depositData.processingFeesTotal}
              </CustomText> : null}
              {
              depositData.processingFeesTotalDisc ? <CustomText numberOfLines={1} style={styles.DefaultSummaryValue}>
                  +{currencySymbol}
                  {depositData.processingFeesTotalDisc}
                </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>
              }
            </View>
            {/* <View style={styles.ProcessingBreakupContainerNull} /> */}

            {/* <CustomTouchableOpacity hitSlop={hitSlop} onPress={toggleShowProcessingSummary} activeOpacity={1} style={styles.ShowProcessingContainer}>
              <CustomText style={styles.ShowProcessingText}>See how this is calculated</CustomText>
              {
              showProcessingSummary ? (
                isDark ? (
                  <CaretUpWhite style={styles.CaretIconStyle} />
                ) : (
                  <CaretUp style={styles.CaretIconStyle} />
                )
              ) : isDark ? (
                <CaretDownWhite style={styles.CaretIconStyle} />
              ) : (
                <CaretDown style={styles.CaretIconStyle} />
              )
              }
            </CustomTouchableOpacity>

            <Collapsible collapsed={ !showProcessingSummary}>
              <View style={styles.ProcessingBreakupMargin}>
                <View style={styles.ProcessingBreakupContainer}>
                  <View style={styles.ProcessingSummaryContainer}>
                    <CustomText numberOfLines={1} style={styles.ProcessingSummaryHeading}>
                    {processingFeesRate ? `Processing Fee @${processingFeesRate}%` : `Processing Fee`}
                    </CustomText>
                    <View style={styles.FlexGap} />
                    { processingFees && processingFees > processingFeesDisc ? <CustomText numberOfLines={1} style={styles.ProcessingSummaryValueNoDiscount}>
                      {currencySymbol}
                      {processingFees}
                    </CustomText> : null }
                    {
                    processingFeesDisc ? <CustomText numberOfLines={1} style={styles.ProcessingSummaryValue}>
                      {currencySymbol}
                      {processingFeesDisc}
                    </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>
                    }
                  </View>

                  <CustomText style={styles.ModeText}>Mode: {mode}</CustomText>
                  <View style={styles.ProcessingSummaryContainer}>
                    <CustomText numberOfLines={1} style={styles.ProcessingSummaryHeading}>
                      GST on processing fee @{gstOnProcessingFeeRate}%
                    </CustomText>
                    <View style={styles.FlexGap} />
                    { gstOnProcessingFee && gstOnProcessingFee > gstOnProcessingFeeDisc ? <CustomText numberOfLines={1} style={styles.ProcessingSummaryValueNoDiscount}>
                      {currencySymbol}
                      {gstOnProcessingFee}
                    </CustomText> : null}
                    {
                    gstOnProcessingFeeDisc ? <CustomText numberOfLines={1} style={styles.ProcessingSummaryValue}>
                      {currencySymbol}
                      {gstOnProcessingFeeDisc}
                    </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>
                    }
                  </View>
                </View>
              </View>
            </Collapsible> */}

            {showLimitedOfferStrip ? (
              <CustomLinearGradient colors={[colors.palette.green00A, colors.palette.green2080]} style={styles.LimitedOfferGradientContainer}>
                <View style={styles.DefaultSummaryContainer}>
                  <CustomText numberOfLines={1} style={styles.LimitedOfferHeadingStyle}>
                    Limited period offer for select users
                  </CustomText>
                  <View style={styles.FlexGap} />
                  <CustomText numberOfLines={1} style={styles.LimitedOfferValueStyle}>
                    -{currencySymbol}
                    {depositData.limitedOffer}
                  </CustomText>
                </View>
              </CustomLinearGradient>
            ) : null}

            <View style={styles.LineSepratorPadding}>
              <View style={styles.LineSeprator} />
            </View>
          </View>
        </Collapsible>
        {showTotalSummary ? <View style={styles.GreyLine} /> : null}

        <CustomTouchableOpacity disabled= {!isPaymentEnabled} hitSlop={hitSlop} onPress={toggleShowSummary} activeOpacity={1} style={ styles.TotalAmountContainer}>
          <CustomText numberOfLines={1} style={styles.TotalHeading}>
            Total Payable
          </CustomText>
          {showTotalSummary ? (
            <Icon name={'table-arrow-down'} size={14} color={colors.palette.greyA2} />
          ) : (
            <Icon name={'table-arrow-up'} size={14} color={colors.palette.greyA2} />
          )}
          <View style={styles.FlexGap} />
          {ifLimitedOffer && paymentMethod !== 'unknown' ? (
            <CustomText numberOfLines={1} style={styles.TotalValueWithoutDiscount}>
              {currencySymbol}
              {depositData.totalActual}
            </CustomText>
          ) : null}
          <CustomText numberOfLines={1} style={styles.TotalValueWithDiscount}>
            {currencySymbol}
            {userAmountForInvalidPaymentMethod}
          </CustomText>
        </CustomTouchableOpacity>

        <View style={styles.ButtonContainer}>
          <TouchableOpacity disabled = {!isPaymentEnabled} style={ isPaymentEnabled ? styles.ButtonStyle : styles.ButtonStyleDisabled } onPress={onDepositPress}>
            <CustomText numberOfLines={1} style={styles.ButtonTextStyle}>
              PAY {currencySymbol}
              {userAmountForInvalidPaymentMethod} SECURELY
            </CustomText>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  ) : null
}
interface TotalAmountBottomSheetProps {
  show: boolean
  paymentMethod: PaymentMethodModes | 'unknown'
  onDepositPress: any
  isExpandable?: boolean
  setBottomSpace: React.Dispatch<React.SetStateAction<BottomSpace>>
  isPaymentEnabled?: boolean
  onInfoIconPress: () => void
}

interface GatewayFees {
  cc: {
    depositFee: number
    discDepositFee: number
    discFeeRate: number
    feeRate: number
    gstOnDepositFee: number
    gstOnDiscDepositFee: number
    maxCap: number
    totalAmountWithDiscFeeGst: number
    totalAmountWithFeeGst: number
  }
  dc: {
    depositFee: number
    discDepositFee: number
    discFeeRate: number
    feeRate: number
    gstOnDepositFee: number
    gstOnDiscDepositFee: number
    maxCap: number
    totalAmountWithDiscFeeGst: number
    totalAmountWithFeeGst: number
  }
  nb: {
    depositFee: number
    discDepositFee: number
    discFeeRate: number
    feeRate: number
    gstOnDepositFee: number
    gstOnDiscDepositFee: number
    maxCap: number
    totalAmountWithDiscFeeGst: number
    totalAmountWithFeeGst: number
  }
  upi: {
    depositFee: number
    discDepositFee: number
    discFeeRate: number
    feeRate: number
    gstOnDepositFee: number
    gstOnDiscDepositFee: number
    maxCap: number
    totalAmountWithDiscFeeGst: number
    totalAmountWithFeeGst: number
  }
  wallet: {
    depositFee: number
    discDepositFee: number
    discFeeRate: number
    feeRate: number
    gstOnDepositFee: number
    gstOnDiscDepositFee: number
    maxCap: number
    totalAmountWithDiscFeeGst: number
    totalAmountWithFeeGst: number
  }
  feeGstRate: number
  requestedAmount: number
}
interface Gst{
  rate: number;
  refundRate: number;
  amount: number;
  amountToBeRefunded: number;
  refundBalanceType: number;
}
interface PaymentStoreForBottomSheet{
  gatewayFees: GatewayFees;
  gstApplicableOnDeposit: boolean;
  amountToBeCredited: number;
  gst: Gst;
}
