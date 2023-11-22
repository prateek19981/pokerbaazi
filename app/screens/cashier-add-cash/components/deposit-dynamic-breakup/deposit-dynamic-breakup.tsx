import React, { useState } from 'react'
import Collapsible from 'react-native-collapsible'

import { CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { CaretDown, CaretDownWhite, CaretUp, CaretUpWhite } from './assets'
import CelebrationIcon from '../../../cashier-add-cash-method/assets/celebration-icon.svg'

import { makeStyles } from './deposit-dynamic-breakup.styles'

export const DepositDynamicBreakup = ({ amount, gstRate, gstRefundRate, gatewayFee = {}, paymentMode }: any) => {

  const { feeRate, discFeeRate, feeGstRate } = gatewayFee

  // const amountYouWillGet = Number((Number(amountToBeCredited) + Number(amountToBeRefunded))?.toFixed(2))
  // const amountYouShouldGet = Number(amountToBeCredited)

  const currencySymbol = '₹'
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [showProcessingBreakup, setShowProcessingBreakup] = useState(false)
  const [collapsed, setCollapsed] = useState(true)
  const store = useStores()

  const onIconPress = () => {
    setShowProcessingBreakup((val) => !val)
  }
  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }

  const gstToBePaid = +((amount * gstRate) / (100 + gstRate)).toFixed(2)
  const gstToBeRefunded = +((gstToBePaid * gstRefundRate) / 100).toFixed(2)
  const amountYouWillGet = +(amount - (gstToBePaid - gstToBeRefunded)).toFixed(2)
  const amountYouShouldGet = +(amount - gstToBePaid).toFixed(2)

  const processingFeeToBePaid = +((amount * feeRate) / 100).toFixed(2)
  const processingFeeActuallyPaid = +((amount * discFeeRate) / 100).toFixed(2)
  const gstOnProcessingFee = +((processingFeeActuallyPaid * feeGstRate) / 100).toFixed(2)
  const gstOnProcessingFeeToBePaid = +((processingFeeToBePaid * feeGstRate) / 100).toFixed(2)
  const totalProcessingFee = +(processingFeeActuallyPaid + gstOnProcessingFee).toFixed(2)
  const totalProcessingFeeToBePaid = +(processingFeeToBePaid + gstOnProcessingFeeToBePaid).toFixed(2)

  return (
    <CustomView>
      <CustomView style={styles.SpaceBetweenRow}>
        <CustomView style={styles.Row}>
          <CustomText style={styles.AmountAddedText}>{'Deposit Request'}</CustomText>
          <CustomView style={styles.TaxComputationIndex}>
            <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
          </CustomView>
          <CustomTouchableOpacity style={styles.ChevronIconContainer} onPress={() => {
            trackEventCleverTap(TRACK_EVENTS.DEPOSIT_REQUEST_CLICK, store.AuthStore)
            setCollapsed(!collapsed)
          }}>
            <Icon name={'play'} size={6} color={isDark ? colors.palette.white : colors.palette.black00} style={collapsed ? styles.ChevronUpIcon : styles.ChevronDownIcon}/>
          </CustomTouchableOpacity>
        </CustomView>
        <CustomText style={styles.Amount}>{currencySymbol}{amount}</CustomText>
      </CustomView>
      {gstRefundRate === 100 && <Collapsible collapsed={!collapsed}>
        <CustomLinearGradient colors={ isDark ? ['rgba(0, 186, 242, 0.16)', 'rgba(32, 142, 247, 0.00)'] : ['rgba(0, 186, 242, 0.06)', 'rgba(32, 142, 247, 0.00)']} angle={180} style={styles.Gst100PercentContainer}>
            <CelebrationIcon width={14} height={14} />
            <CustomText style={styles.Gst100PercentText}>{'Get 100% of requested amount as Deposit Balance'}</CustomText>
        </CustomLinearGradient>
      </Collapsible>}
      <Collapsible collapsed={collapsed}>
        <CustomView style={styles.DepositContainer}>
          {/* <CustomView style={styles.DepositRequestedContainer}>
            <CustomText style={styles.GstApplicableHeading}>Deposit Amount (excl. Govt. Tax)</CustomText>
            <CustomView style={styles.FlexGap} />
            <CustomText style={styles.GstApplicable}>
              {currencySymbol}
              {depositData.depositRequested}
            </CustomText>
          </CustomView> */}

          <CustomView style={styles.DepositRequestedContainer}>
            <CustomView style={styles.Row}>
              <CustomText style={styles.GstApplicableHeading}>
                GST Applicable
              </CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
              </CustomView>
              <CustomView style={styles.FlexGap} />
              <CustomText style={styles.GstApplicable}>
                {currencySymbol}
                {gstToBePaid}
              </CustomText>
            </CustomView>
            <CustomText style={styles.SubText}>{`@${gstRate}% on all Deposits`}</CustomText>
          </CustomView>

          <CustomView style={styles.DepositRequestedContainer}>
            <CustomView style={styles.Row}>
              <CustomText style={styles.GstApplicableHeading}>
                Discount
              </CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
              </CustomView>
              <CustomView style={styles.FlexGap} />
              <CustomText numberOfLines={1} style={styles.LimitedOffer}>
                {currencySymbol}
                {gstToBeRefunded}
              </CustomText>
            </CustomView>
            <CustomText style={styles.SubText}>{'credited to your Deposit Balance'}</CustomText>
          </CustomView>

          <CustomLinearGradient colors={[isDark ? 'rgba(0, 169, 75, 0.15)' : colors.palette.green00A, isDark ? 'rgba(32, 142, 247, 0.00)' : colors.palette.green2080]} style={styles.GreenGradientContainer}>
            <CustomView style={styles.LimitedOfferContainer}>
              <CustomText style={styles.GstApplicableHeading}>You Will Get</CustomText>
                <CustomView style={styles.TaxComputationIndex}>
                  <CustomText style={styles.TaxComputationIndexText}>A</CustomText>
                </CustomView>
              <CustomText style={styles.GstApplicableHeading}>-</CustomText>
                <CustomView style={styles.TaxComputationIndex}>
                  <CustomText style={styles.TaxComputationIndexText}>B</CustomText>
                </CustomView>
              <CustomText style={styles.GstApplicableHeading}>+</CustomText>
              <CustomView style={styles.TaxComputationIndex}>
                <CustomText style={styles.TaxComputationIndexText}>C</CustomText>
              </CustomView>
              <CustomView style={styles.FlexGap} />

              {amountYouShouldGet < amountYouWillGet && <CustomText numberOfLines={1} style={styles.GstApplicableActual}>
                {currencySymbol}
                {amountYouShouldGet}
              </CustomText>}

              <CustomText style={styles.AmountYouWillGet}>
                {' '}{currencySymbol}
                {amountYouWillGet}
              </CustomText>
            </CustomView>
          </CustomLinearGradient>

            <CustomView style={styles.GreyLine} />

          <CustomView style={styles.ProcessingFeeContiainer}>
            <CustomText style={styles.ProcessingFeesHeading}>Processing Fee (Incl. of GST)
            {!paymentMode && <CustomText style={styles.ProcessingFeeNote}>{'\nProcessing fee is based on payment method'}</CustomText>}</CustomText>
            {paymentMode && <>
              <CustomView style={styles.FlexGap} />
              {totalProcessingFeeToBePaid && totalProcessingFeeToBePaid > totalProcessingFee ? <CustomText style={styles.ProcessingFeesActual}>
                +{currencySymbol}
                {totalProcessingFeeToBePaid}{' '}
              </CustomText> : null}
              {
              totalProcessingFee ? <CustomText style={styles.ProcessingFees}>
                +{currencySymbol}
                {totalProcessingFee}
              </CustomText> : <CustomText style={styles.FreeText}>FREE</CustomText> }</>
            }
          </CustomView>

          {/* {paymentMode && <>
            <CustomTouchableOpacity onPress={onIconPress} activeOpacity={1} hitSlop={hitSlop} style={styles.ShowProcessingContainer}>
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
              <CustomView style={styles.ProcessingBreakupMargins}>
                <CustomView style={styles.ProcessingBreakupContainer}>
                  <CustomView style={styles.ProcessingFeeInsideContainer}>
                    <CustomText numberOfLines={1} style={styles.ProcessingFeeInsideHeading}>
                      {feeRate ? `Processing Fee @${feeRate}%` : `Processing Fee`}
                    </CustomText>
                    <CustomView style={styles.FlexGap} />

                    {processingFeeToBePaid && processingFeeToBePaid > processingFeeActuallyPaid ? <CustomText numberOfLines={1} style={styles.ProcessingFeeInsideActual}>
                      {currencySymbol}
                      {processingFeeToBePaid}{' '}
                    </CustomText> : null }
                    {
                      processingFeeActuallyPaid ? <CustomText numberOfLines={1} style={styles.ProcessingFeeInside}>
                        {currencySymbol}
                        {processingFeeActuallyPaid}
                      </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>
                    }
                  </CustomView>
                  <CustomText style={styles.ProcessingMode}>Mode: {paymentMode}</CustomText>
                  <CustomView style={styles.GstContainer}>
                    <CustomText numberOfLines={1} style={styles.GstHeading}>
                      GST on processing fee @{feeGstRate}%
                    </CustomText>
                    <CustomView style={styles.FlexGap} />
                    {
                      gstOnProcessingFeeToBePaid && gstOnProcessingFeeToBePaid > gstOnProcessingFee ? <CustomText numberOfLines={1} style={styles.GstActual}>
                      {currencySymbol}
                      {gstOnProcessingFeeToBePaid}{' '}
                    </CustomText> : null }
                    {
                      gstOnProcessingFee ? <CustomText numberOfLines={1} style={styles.Gst}>
                        {currencySymbol}
                        {gstOnProcessingFee}
                      </CustomText> : <CustomText numberOfLines={1} style={styles.FreeText}>FREE</CustomText>
                    }
                  </CustomView>
                </CustomView>
              </CustomView>
            </Collapsible>
          </>} */}
        </CustomView>
      </Collapsible>
    </CustomView>
  )
}
