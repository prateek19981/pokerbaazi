import React, { useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './deposit-breakup-gst.styles'

import { DownloadIcon, DownloadIconDark } from './assets'
import CaretRight from '../../screens/cashier-add-cash/components/deposit-dynamic-breakup/assets/caret-right.svg'
import { TransactionStatus } from '@constants'
import { fixedToDecimal } from '@baazi-games/js-common-utils'
import { addCommasToNumber, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export const DepositBreakupGst = ({ data = {}, isDownloadInvoice = false, downloadInvoice = () => {}, containerStyle }: any) => {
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
  const { gst, amountToBeCredited = 0, gstApplicableOnDeposit = true } = data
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
  const [downloadPrecentage, setDownloadPrecentage] = useState(0)
  const [downloading, setDownloading] = useState(false)
  const store = useStores()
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
            {addCommasToNumber(gstAmount)}
          </CustomText>
        </View>

        {!!amountToBeRefunded && <View style={styles.DepositRequestedContainer}>
          <CustomText style={styles.LimitedOfferHeading}>Discount</CustomText>
          <View style={styles.FlexGap} />
          <CustomText style={styles.LimitedOffer}>
            +{currencySymbol}
            {addCommasToNumber(amountToBeRefunded)}
          </CustomText>
        </View>}

        <View style={styles.ProcessingFeeContiainer}>
          <CustomText style={styles.ProcessingFeesHeading}>Processing Fee (Incl. of GST)</CustomText>
          <View style={styles.FlexGap} />
          {depositData.processingFeesTotalDisc ? <CustomText style={styles.ProcessingFees}>
            +{currencySymbol}
            {addCommasToNumber(depositData.processingFeesTotalDisc)}
          </CustomText> : <CustomText style={styles.FreeText}>FREE</CustomText> }
        </View>

        <View style={styles.TotalAmountPaid}>
          <CustomText style={styles.GstApplicableHeading}>Total Amount Paid</CustomText>
          <View style={styles.FlexGap} />
          <CustomText style={styles.GstApplicable}>
            {currencySymbol}
            {addCommasToNumber(depositData.total)}
          </CustomText>
        </View>

          <View style={styles.GreyLine} />

        {showDownloadInvoiceButton() && <CustomView style={styles.DownloadInvoiceContainer}>
          <CustomTouchableOpacity disabled={downloading} onPress={downloadFile} style={styles.DownloadInvoiceButton} hitSlop={hitSlop}>
            {downloading && <ActivityIndicator size={'small'} color={colors.inverseLoaderColor} />}
            <CustomText style={styles.DownloadInvoiceText}>{downloading ? (downloadPrecentage > 0 && (downloadPrecentage + '%')) : 'Download Invoice'}</CustomText>
            { !downloading && (isDark ? <DownloadIconDark /> : <DownloadIcon />)}
          </CustomTouchableOpacity>
        </CustomView>}
      </View>
    )
  }

  return (
    <View style={containerStyle || styles.DepositContainerStatus}>
      <View style={styles.DepositRequestedContainer}>
        <CustomText style={styles.GstApplicableHeading}>Add to PB Wallet</CustomText>
        <CustomView style={styles.TaxComputationIndex}>
          <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
        </CustomView>
        <View style={styles.FlexGap} />
        <CustomText style={styles.DepositRequested}>
          {currencySymbol}
          {addCommasToNumber(depositData.depositRequested)}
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
            {addCommasToNumber(gstAmount)}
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
              {addCommasToNumber(gstPaid)}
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
              {addCommasToNumber(amountToBeRefunded)}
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
            {addCommasToNumber(amountToBeRefunded)}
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
            {addCommasToNumber(amountYouWillGet)}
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
          {addCommasToNumber(depositData.processingFeesTotalDisc)}
        </CustomText> : <CustomText style={styles.FreeText}>FREE</CustomText> }
      </View>

      {showLimitedOfferStrip ? (
        <CustomLinearGradient colors={[colors.palette.green00A, colors.palette.green2080]} style={styles.GreenGradientContainer}>
          <View style={styles.LimitedOfferContainer}>
            <CustomText numberOfLines={1} style={styles.LimitedOfferHeading}>
              Limited period offer for select users
            </CustomText>
            <View style={styles.FlexGap} />
            <CustomText numberOfLines={1} style={styles.LimitedOffer}>
              -{currencySymbol}
              {addCommasToNumber(depositData.limitedOffer)}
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
          {addCommasToNumber(depositData.total)}
        </CustomText>
      </View>
    </View>
  )
}
