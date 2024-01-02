import React, { useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './deposit-breakup-gst.styles'

import { CaretDown, CaretDownWhite, CaretUp, CaretUpWhite, DownloadIcon, DownloadIconDark } from './assets'
import CaretRight from '../../screens/cashier-add-cash/components/deposit-dynamic-breakup/assets/caret-right.svg'
import Collapsible from 'react-native-collapsible'
import { TransactionStatus } from '@constants'
import { fixedToDecimal } from '@baazi-games/js-common-utils'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export const DepositBreakupGst = ({ data = {}, isDownloadInvoice = false, downloadInvoice = () => {} }: any) => {
  const getDepositDataFrom = (data: any) => {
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
      processingFeesTotal: Number((gatewayFee.depositFee + gatewayFee.gstOnDepositFee)?.toFixed(2)),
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
      limitedOffer: Number((gatewayFee.totalAmountWithFeeGst - gatewayFee.totalAmountWithDiscFeeGst)?.toFixed(2)),
      totalActual: gatewayFee.totalAmountWithFeeGst, // strikethrough
      total: gatewayFee.totalAmountWithDiscFeeGst,
    }
  }

  const depositData = getDepositDataFrom(data)
  const {
    processingFeesRate = 0,
    processingFees = 0,
    processingFeesDisc = 0,
    mode = '',
    gstOnProcessingFee = 0,
    gstOnProcessingFeeRate = 0,
    gstOnProcessingFeeDisc = 0
  } = depositData?.processingFeeBreakup || {}
  const { gst, amountToBeCredited = 0, gstApplicableOnDeposit = false } = data
  const { rate = 0, amountToBeRefunded = 0, amount: gstAmount = 0 } = gst || {}
  const gstPaid = +(gstAmount - amountToBeRefunded).toFixed(2)
  const isGstBorneByUser = gstAmount !== amountToBeRefunded

  const ifLimitedOffer = depositData?.limitedOffer > 0
  const showLimitedOfferStrip = !gstApplicableOnDeposit && ifLimitedOffer

  const amountYouWillGet = Number((Number(amountToBeCredited) + Number(amountToBeRefunded))?.toFixed(2))
  const amountYouShouldGet = Number(amountToBeCredited)

  const currencySymbol = '₹'
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [showProcessingBreakup, setShowProcessingBreakup] = useState(false)
  const [downloadPrecentage, setDownloadPrecentage] = useState(0)
  const [downloading, setDownloading] = useState(false)
  const store = useStores()

  const onIconPress = () => {
    setShowProcessingBreakup((val) => !val)
    trackEventCleverTap(TRACK_EVENTS.SEE_HOW_IT_IS_CALCULATED_DEPOSIT, store.AuthStore, { screenName: store.NavigationState.currentRouteName || "" }, true, true)
  }
  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }

  const progressCallback = (res) => {
    const downloadPrecentage = res.bytesWritten * 100 / res.contentLength
    setDownloadPrecentage(fixedToDecimal(downloadPrecentage, 0, false, false))
  }

  const downloadFile = () => {
    (async () => {
      trackEventCleverTap(TRACK_EVENTS.DOWNLOAD_INVOICE, store.AuthStore, { screenName: store.NavigationState.currentRouteName || "" }, true, true)
      setDownloadPrecentage(0)
      setDownloading(true)
      await downloadInvoice(data?.transId, progressCallback)
      setDownloading(false)
    })()
    // downloadFile('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf')
  }

  const showDownloadInvoiceButton = () => {
    const status = data?.status.trim().toUpperCase().replaceAll(/[ -]/g, '_')
    return status === TransactionStatus.SUCCESS || status === TransactionStatus.APPROVED
  }

  if (isDownloadInvoice) {
    return (
      <View style={styles.DepositContainer}>

        <View style={styles.DepositRequestedContainer}>
          <CustomText style={styles.GstApplicableHeading}>
            GST Applicable @{rate}%
          </CustomText>
          <View style={styles.FlexGap} />
          <CustomText style={styles.GstApplicable}>
            -{currencySymbol}
            {gstAmount}
          </CustomText>
        </View>

        {!!amountToBeRefunded && <View style={styles.DepositRequestedContainer}>
          <CustomText style={styles.LimitedOfferHeading}>Discount</CustomText>
          <View style={styles.FlexGap} />
          <CustomText style={styles.LimitedOffer}>
            +{currencySymbol}
            {amountToBeRefunded}
          </CustomText>
        </View>}

        <View style={styles.ProcessingFeeContiainer}>
          <CustomText style={styles.ProcessingFeesHeading}>Processing Fee (Incl. of GST)</CustomText>
          <View style={styles.FlexGap} />
          {depositData.processingFeesTotalDisc ? <CustomText style={styles.ProcessingFees}>
            +{currencySymbol}
            {depositData.processingFeesTotalDisc }
          </CustomText> : <CustomText style={styles.FreeText}>FREE</CustomText> }
        </View>

        <View style={styles.TotalAmountPaid}>
          <CustomText style={styles.GstApplicableHeading}>Total Amount Paid</CustomText>
          <View style={styles.FlexGap} />
          <CustomText style={styles.GstApplicable}>
            {currencySymbol}
            {depositData.total }
          </CustomText>
        </View>

        {/* {ifLimitedOffer ? (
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
        ) : null} */}

          <View style={styles.GreyLine} />

        {/* <View style={styles.TotalDebitedContainer}>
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
        </View> */}

        {showDownloadInvoiceButton() && <CustomView style={styles.DownloadInvoiceContainer}>
          <CustomTouchableOpacity disabled={downloading} onPress={downloadFile} style={styles.DownloadInvoiceButton} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            {downloading && <ActivityIndicator size={'small'} color={colors.inverseLoaderColor} />}
            <CustomText style={styles.DownloadInvoiceText}>{downloading ? (downloadPrecentage > 0 && (downloadPrecentage + '%')) : 'Download Invoice'}</CustomText>
            { !downloading && (isDark ? <DownloadIconDark /> : <DownloadIcon />)}
          </CustomTouchableOpacity>
        </CustomView>}
      </View>
    )
  }

  return (
    <View style={styles.DepositContainerStatus}>
      <View style={styles.DepositRequestedContainer}>
        <CustomText style={styles.GstApplicableHeading}>Deposit Request</CustomText>
        <CustomView style={styles.TaxComputationIndex}>
          <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
        </CustomView>
        <View style={styles.FlexGap} />
        <CustomText style={styles.DepositRequested}>
          {currencySymbol}
          {depositData.depositRequested}
        </CustomText>
      </View>

      <View style={styles.GstApplicableContainer}>
        <CustomView style={styles.Row}>
          <CustomText style={styles.GstApplicableHeading}>
            GST Applicable
          </CustomText>
          <CustomView style={styles.TaxComputationIndex}>
            <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
          </CustomView>
          <View style={styles.FlexGap} />
          <CustomText style={styles.GstApplicable}>
            {currencySymbol}
            {gstAmount}
          </CustomText>
        </CustomView>
        <CustomText style={styles.SubText}>{`@${rate}% on all Deposits`}</CustomText>
      </View>

      {isGstBorneByUser && !!amountToBeRefunded && <>
        <View style={styles.GstApplicableContainer}>
          <CustomView style={styles.Row}>
            <CaretRight style={styles.CaretRight} />
            <CustomText style={styles.GstApplicableHeading}>
              GST paid by you
            </CustomText>
            <View style={styles.FlexGap} />
            <CustomText style={styles.GstApplicable}>
              {currencySymbol}
              {gstPaid}
            </CustomText>
          </CustomView>
        </View>
        <View style={styles.GstApplicableContainer}>
          <CustomView style={styles.Row}>
            <CaretRight style={styles.CaretRight} />
            <CustomText style={styles.GstApplicableHeading}>
              GST paid by PokerBaazi
            </CustomText>
            <CustomView style={styles.TaxComputationIndex}>
              <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
            </CustomView>
            <View style={styles.FlexGap} />
            <CustomText style={styles.LimitedOffer}>
              {currencySymbol}
              {amountToBeRefunded}
            </CustomText>
          </CustomView>
          <CustomText style={[styles.SubText, styles.CaretRightDiff]}>{`Credited to your Deposit balance`}</CustomText>
        </View>
      </>}

      {!isGstBorneByUser && <View style={styles.GstApplicableContainer}>
        <CustomView style={styles.Row}>
          <CustomText style={styles.GstApplicableHeading}>
            Discount
          </CustomText>
          <CustomView style={styles.TaxComputationIndex}>
            <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
          </CustomView>
          <View style={styles.FlexGap} />
          <CustomText numberOfLines={1} style={styles.LimitedOffer}>
            {currencySymbol}
            {amountToBeRefunded}
          </CustomText>
        </CustomView>
        <CustomText style={styles.SubText}>{'credited to your Deposit Balance'}</CustomText>
      </View>}

      <CustomLinearGradient colors={[isDark ? 'rgba(0, 169, 75, 0.15)' : colors.palette.green00A, isDark ? 'rgba(32, 142, 247, 0.00)' : colors.palette.green2080]} style={styles.GreenGradientContainer}>
        <View style={styles.LimitedOfferContainer}>
          <CustomText style={styles.GstApplicableHeading}>You Will Get</CustomText>
          <CustomView style={styles.TaxComputationIndex}>
            <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
          </CustomView>
          <CustomText style={styles.GstApplicableHeading}>-</CustomText>
            <CustomView style={styles.TaxComputationIndex}>
              <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
            </CustomView>
          { !!amountToBeRefunded && <>
            <CustomText style={styles.GstApplicableHeading}>+</CustomText>
            <CustomView style={styles.TaxComputationIndex}>
              <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
            </CustomView>
          </>}
          <View style={styles.FlexGap} />

          {amountYouShouldGet < amountYouWillGet && <CustomText numberOfLines={1} style={styles.GstApplicableActual}>
            {currencySymbol}
            {amountYouShouldGet}
          </CustomText>}

          <CustomText style={styles.AmountYouWillGet}>
            {' '}{currencySymbol}
            {amountYouWillGet}
          </CustomText>
        </View>
      </CustomLinearGradient>

        <View style={styles.GreyLine} />

      <View style={styles.ProcessingFeeContiainer}>
        <CustomText style={styles.ProcessingFeesHeading}>Processing Fee (Incl. of GST)</CustomText>
        <View style={styles.FlexGap} />
        {depositData.processingFeesTotal && depositData.processingFeesTotal > depositData.processingFeesTotalDisc ? <CustomText style={styles.ProcessingFeesActual}>
          +{currencySymbol}
          {depositData.processingFeesTotal}{' '}
        </CustomText> : null}
        {
        depositData.processingFeesTotalDisc ? <CustomText style={styles.ProcessingFees}>
          +{currencySymbol}
          {depositData.processingFeesTotalDisc}
        </CustomText> : <CustomText style={styles.FreeText}>FREE</CustomText> }
      </View>

      {/* <CustomTouchableOpacity onPress={onIconPress} activeOpacity={1} hitSlop={hitSlop} style={styles.ShowProcessingContainer}>
        <CustomText style={styles.ShowProcessingText}>See how this is calculated</CustomText>
        {showProcessingBreakup ? (
          isDark ? (
            <CaretUpWhite style={styles.CaretIcon} />
          ) : (
            <CaretUp style={styles.CaretIcon} />
          )
        ) : isDark ? (
          <CaretDownWhite style={styles.CaretIcon} />
        ) : (
          <CaretDown style={styles.CaretIcon} />
        )}
      </CustomTouchableOpacity>

      <Collapsible collapsed={!showProcessingBreakup}>
        <View style={styles.ProcessingBreakupMargins}>
          <View style={styles.ProcessingBreakupContainer}>
            <View style={styles.ProcessingFeeInsideContainer}>
              <CustomText numberOfLines={1} style={styles.ProcessingFeeInsideHeading}>
                {processingFeesRate ? `Processing Fee @${processingFeesRate}%` : `Processing Fee`}
              </CustomText>
              <View style={styles.FlexGap} />

              {processingFees && processingFees > processingFeesDisc ? <CustomText numberOfLines={1} style={styles.ProcessingFeeInsideActual}>
                {currencySymbol}
                {processingFees}{' '}
              </CustomText> : null }
              {
                processingFeesDisc ? <CustomText numberOfLines={1} style={styles.ProcessingFeeInside}>
                  {currencySymbol}
                  {processingFeesDisc}
                </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>
              }
            </View>
            <CustomText style={styles.ProcessingMode}>Mode: {mode}</CustomText>
            <View style={styles.GstContainer}>
              <CustomText numberOfLines={1} style={styles.GstHeading}>
                GST on processing fee @{gstOnProcessingFeeRate}%
              </CustomText>
              <View style={styles.FlexGap} />
              {
                gstOnProcessingFee && gstOnProcessingFee > gstOnProcessingFeeDisc ? <CustomText numberOfLines={1} style={styles.GstActual}>
                {currencySymbol}
                {gstOnProcessingFee}{' '}
              </CustomText> : null }
              {
                gstOnProcessingFeeDisc ? <CustomText numberOfLines={1} style={styles.Gst}>
                  {currencySymbol}
                  {gstOnProcessingFeeDisc}
                </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>
              }
            </View>
          </View>
        </View>
      </Collapsible> */}

      {showLimitedOfferStrip ? (
        <CustomLinearGradient colors={[colors.palette.green00A, colors.palette.green2080]} style={styles.GreenGradientContainer}>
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
        </CustomLinearGradient>
      ) : null}

        <View style={styles.GreyLine} />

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
