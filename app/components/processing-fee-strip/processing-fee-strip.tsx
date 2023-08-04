import React from 'react'
import { View, ViewStyle } from 'react-native'
import { CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { PaymentMethodModes } from '@constants'
import Info from './assets/info-icon.svg'
import { makeStyles } from './processing-fee-strip.styles'
export const ProcessingFeeStrip = (props: { onInfoIconPress: () => void; cashMethod: PaymentMethodModes, containerStyle: ViewStyle }) => {
  const { colors, isDark } = useTheme()

  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { gatewayFees } = store.PaymentStore
  let gatewayFeeBasedOnMethod:GatewayFee| null
  switch (props.cashMethod) {
    case PaymentMethodModes.CC:
      gatewayFeeBasedOnMethod = {
        ...gatewayFees.cc,
        feeGstRate: gatewayFees.feeGstRate,
        requestedAmount: gatewayFees.requestedAmount,
        mode: 'Credit Card',
      }
      break
    case PaymentMethodModes.DC:
      gatewayFeeBasedOnMethod = {
        ...gatewayFees.dc,
        feeGstRate: gatewayFees.feeGstRate,
        requestedAmount: gatewayFees.requestedAmount,
        mode: 'Debit Card',
      }
      break
    case PaymentMethodModes.NETBANKING:
      gatewayFeeBasedOnMethod = {
        ...gatewayFees.nb,
        feeGstRate: gatewayFees.feeGstRate,
        requestedAmount: gatewayFees.requestedAmount,
        mode: 'Net Banking',
      }
      break
    case PaymentMethodModes.UPI:
      gatewayFeeBasedOnMethod = {
        ...gatewayFees.upi,
        feeGstRate: gatewayFees.feeGstRate,
        requestedAmount: gatewayFees.requestedAmount,
        mode: 'UPI',
      }
      break
    case PaymentMethodModes.WALLET:
      gatewayFeeBasedOnMethod = {
        ...gatewayFees.wallet,
        feeGstRate: gatewayFees.feeGstRate,
        requestedAmount: gatewayFees.requestedAmount,
        mode: 'Wallet',
      }
      break
    default:
      gatewayFeeBasedOnMethod = null
      break
  }

  const {
    depositFee = 0,
    gstOnDepositFee = 0,
    discFeeRate = 0,
    discDepositFee = 0,
    gstOnDiscDepositFee = 0,
  } = gatewayFeeBasedOnMethod || {}

  const currencySymbol = '₹'
  const hitSlop = { top: 10, left: 10, bottom: 10, right: 10 }
  const processingFeeBasedOnMethod = Number((depositFee + gstOnDepositFee).toFixed(2))
  const processingFeeDiscBasedOnMethod = Number((discDepositFee + gstOnDiscDepositFee).toFixed(2))
  const isFree = (discFeeRate <= 0)

  const processingFeeDisc = !isFree && processingFeeDiscBasedOnMethod > 0 ? `${currencySymbol}${processingFeeDiscBasedOnMethod}` : ''
  const processingFee = !isFree && processingFeeBasedOnMethod > processingFeeDiscBasedOnMethod ? `${currencySymbol}${processingFeeBasedOnMethod}` : ''
  return gatewayFeeBasedOnMethod && !isFree ? (
    <View style={[styles.Container, props.containerStyle]}>
      <CustomText style={styles.ProcessingFeeTitle}>Processing fee applicable{'  '}</CustomText>
      <CustomTouchableOpacity hitSlop={hitSlop} style={styles.InfoIconContainer} onPress={props.onInfoIconPress}>
        <Info />
      </CustomTouchableOpacity>
      <View style={styles.FlexGap} />
      {processingFee ? <CustomText style={styles.ProcessingFeeValue}>{processingFee}</CustomText> : null}
      {processingFeeDisc ? (
        <CustomText style={styles.ProcessingFeeValueDisc}>
          {' '}
          {processingFeeDisc}
        </CustomText>
      ) : null}
      {isFree || processingFeeDisc === '' ? <CustomText style={styles.ProcessingFeeValueFree}> Free</CustomText> : null}
    </View>
  )
    : null
}

interface GatewayFee{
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
