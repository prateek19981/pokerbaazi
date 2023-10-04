import React, { useState } from 'react'
import { View } from 'react-native'
import { CustomText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './deposit-breakup.styles'
import LinearGradient from 'react-native-linear-gradient'

import { CaretDown, CaretDownWhite, CaretUp, CaretUpWhite } from './assets'
import Collapsible from 'react-native-collapsible'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export const DepositBreakup = ({ data = {} }: any) => {

  const getDepositDatafrom = (data: any) => {

    const gatewayFee: {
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
      } = {
        requestedAmount: Number(data?.amount),
        mode: data?.paymentMethod ?? '',
        feeRate: Number(data?.gatewayFees?.feeRate),
        discFeeRate: Number(data?.gatewayFees?.discFeeRate),
        depositFee: data?.gatewayFees?.depositFee,
        discDepositFee: data?.gatewayFees?.discDepositFee,
        gstOnDepositFee: data?.gatewayFees?.gstOnDepositFee,
        gstOnDiscDepositFee: data?.gatewayFees?.gstOnDiscDepositFee,
        totalAmountWithFeeGst: data?.gatewayFees?.totalAmountWithFeeGst,
        totalAmountWithDiscFeeGst: data?.gatewayFees?.totalAmountWithDiscFeeGst,
        maxCap: Number(data?.gatewayFees?.maxCap),
        feeGstRate: Number(data?.gatewayFees?.feeGstRate),
      }

    return {
      depositRequested: gatewayFee.requestedAmount,
      processingFees: Number((gatewayFee.depositFee + gatewayFee.gstOnDepositFee)?.toFixed(2)),
      processingFeeBreakup: {
        processingFeesRate: gatewayFee.feeRate,
        processingFees: gatewayFee.depositFee,
        mode: gatewayFee.mode,
        gstOnProcessingFeeRate: gatewayFee.feeGstRate,
        gstOnProcessingFee: gatewayFee.gstOnDepositFee,
      },
      limitedOffer: Number((gatewayFee.totalAmountWithFeeGst - gatewayFee.totalAmountWithDiscFeeGst)?.toFixed(2)),
      totalActual: gatewayFee.totalAmountWithFeeGst, // strikethrough
      total: gatewayFee.totalAmountWithDiscFeeGst,
    }
  }

  const depositData = getDepositDatafrom(data)
  const { processingFeesRate = '', processingFees = '', mode = '', gstOnProcessingFee = '', gstOnProcessingFeeRate = '' } = depositData?.processingFeeBreakup || {}
  const ifLimitedOffer = depositData?.limitedOffer > 0
  const currencySymbol = '₹'
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [showProcessingBreakup, setShowProcessingBreakup] = useState(false)
  const store = useStores()
  const onIconPress = () => {
    setShowProcessingBreakup((val) => !val)
    trackEventCleverTap(TRACK_EVENTS.SEE_HOW_IT_IS_CALCULATED_DEPOSIT, store.AuthStore, { screenName: store.NavigationState.currentRouteName || "" }, true, true)
  }
  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }

  return (
    <View style={styles.DepositContainer}>
      <View style={styles.DepositRequestedContainer}>
        <CustomText style={styles.DepositRequestedHeading}>Deposit Amount</CustomText>
        <View style={styles.FlexGap} />
        <CustomText style={styles.DepositRequested}>
          {currencySymbol}
          {depositData.depositRequested}
        </CustomText>
      </View>

      <View style={styles.ProcessingFeeContiainer}>
        <CustomText style={styles.ProcessingFeesHeading}>Processing fee</CustomText>
        <View style={styles.FlexGap} />
        {depositData.processingFees ? <CustomText style={styles.ProcessingFees}>
          +{currencySymbol}
          {depositData.processingFees}
        </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>}
      </View>

      <CustomTouchableOpacity
        onPress={onIconPress}
        activeOpacity={1}
        hitSlop={hitSlop}
        style={styles.ShowProcessingContainer}>
        <CustomText style={styles.ShowProcessingText}>
          See how this is calculated
        </CustomText>
        {
          showProcessingBreakup
            ? isDark ? <CaretUpWhite style={styles.CaretIcon} /> : <CaretUp style={styles.CaretIcon} />
            : isDark ? <CaretDownWhite style={styles.CaretIcon} /> : <CaretDown style={styles.CaretIcon} />
        }
      </CustomTouchableOpacity>

      <Collapsible collapsed={!showProcessingBreakup}>
        <View style={styles.ProcessingBreakupMargins}>
          <View style={styles.ProcessingBreakupContainer}>
            <View style={styles.ProcessingFeeInsideContainer}>
              <CustomText numberOfLines={1} style={styles.ProcessingFeeInsideHeading}>
                {processingFeesRate ? `Processing fee @${processingFeesRate}%` : `Processing fee`}
              </CustomText>
              <View style={styles.FlexGap} />
              { processingFees ? <CustomText numberOfLines={1} style={styles.ProcessingFeeInside}>
                {currencySymbol}
                {processingFees}{' '}
              </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText> }
            </View>
            <CustomText style={styles.ProcessingMode}>Mode: {mode}</CustomText>
            <View style={styles.GstContainer}>
              <CustomText numberOfLines={1} style={styles.GstHeading}>
                GST on processing fee @{gstOnProcessingFeeRate}%
              </CustomText>
              <View style={styles.FlexGap} />
              {gstOnProcessingFee ? <CustomText numberOfLines={1} style={styles.Gst}>
                {currencySymbol}
                {gstOnProcessingFee}
              </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>}
            </View>
          </View>
        </View>
      </Collapsible>

      {ifLimitedOffer ? (
        <LinearGradient colors={[colors.palette.green00A, colors.palette.green2080]} style={styles.GreenGradientContainer}>
          <View style={styles.LimitedOfferContainer}>
            <CustomText numberOfLines={1} style={styles.LimitedOfferHeading}>
              Limited period offer for select users
            </CustomText>
            <View style={styles.FlexGap} />
            <CustomText numberOfLines={1} style={styles.LimitedOffer}>
              -{currencySymbol}
              {depositData.limitedOffer}
            </CustomText>
          </View>
        </LinearGradient>
      ) : null}

      <View style={styles.PaddingGapHorizontal}>
        <View style={styles.GreyLine} />
      </View>

      <View style={styles.TotalDebitedContainer}>
        <CustomText style={styles.TotalDebitedHeading}>Total Amount Paid</CustomText>
        <View style={styles.FlexGap} />
        {ifLimitedOffer ? (
          <CustomText style={styles.TotalDebitedActual}>
            {currencySymbol}
            {depositData.totalActual}{' '}
          </CustomText>
        ) : null}
        <CustomText style={styles.TotalDebited}>
          {currencySymbol}
          {depositData.total}
        </CustomText>
      </View>
    </View>
  )
}
