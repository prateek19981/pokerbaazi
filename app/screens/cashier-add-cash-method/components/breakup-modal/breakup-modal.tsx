import React, { useEffect, useRef } from 'react'
import { View } from 'react-native'
import BlueInfoIcon from '@components/toaster/assets/blue-info-icon.svg'

import { CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './breakup-modal.styles'
import { useStores } from '@models'
import { fixedToDecimal } from '@baazi-games/js-common-utils'

interface BreakupInfoModalProps {
  isVisible: boolean,
  breakupData?: any,
  onHide:()=>void
}

export const BreakupInfoModal = (props: BreakupInfoModalProps) => {
  const store = useStores()
  const { gatewayFees }: {gatewayFees: GatewayFees} = store.PaymentStore

  const getBreakupData = (gatewayFees:GatewayFees) => {
    const isFree = (discFeeRate:number):boolean => (discFeeRate <= 0)
    const getRate = (discFeeRate: number):string => (discFeeRate > 0) ? String(getGstIncusiveRates(discFeeRate, gatewayFees.feeGstRate)) : ""
    const getActualRate = (feeRate:number, discFeeRate:number):string => {
      return (feeRate > 0 && feeRate !== discFeeRate) ? String(getGstIncusiveRates(feeRate, gatewayFees.feeGstRate)) : ""
    }
    const getGstIncusiveRates = (feeRate, feeGstRate) => {
      return parseFloat(fixedToDecimal((feeRate + ((parseFloat(feeGstRate) * feeRate) / 100)), 2, true))
    }
    return {
      gst: gatewayFees.feeGstRate,
      dc: { actualRate: getActualRate(gatewayFees.dc.feeRate, gatewayFees.dc.discFeeRate), rate: getRate(gatewayFees.dc.discFeeRate), isFree: isFree(gatewayFees.dc.discFeeRate) },
      upi: { actualRate: getActualRate(gatewayFees.upi.feeRate, gatewayFees.upi.discFeeRate), rate: getRate(gatewayFees.upi.discFeeRate), isFree: isFree(gatewayFees.upi.discFeeRate) },
      cc: { actualRate: getActualRate(gatewayFees.cc.feeRate, gatewayFees.cc.discFeeRate), rate: getRate(gatewayFees.cc.discFeeRate), isFree: isFree(gatewayFees.cc.discFeeRate) },
      nb: { actualRate: getActualRate(gatewayFees.nb.feeRate, gatewayFees.nb.discFeeRate), rate: getRate(gatewayFees.nb.discFeeRate), isFree: isFree(gatewayFees.nb.discFeeRate) },
      wallet: { actualRate: getActualRate(gatewayFees.wallet.feeRate, gatewayFees.wallet.discFeeRate), rate: getRate(gatewayFees.wallet.discFeeRate), isFree: isFree(gatewayFees.wallet.discFeeRate) },
    }
  }
  const breakupData = getBreakupData(gatewayFees)
  const { isVisible, onHide } = props
  const BreakupModalContent = store.AppStaticConfigStore?.cashierConfig?.processingFeeDialogueContent || {
    title: 'Processing Fee Applicable',
    subheading: `GST applicable @__GST_PERCENTAGE__%`,
    description:
      'A processing fee is charged by payment gateways based on your preferred mode of payment like Credit Card/Debit Card/Net Banking/Wallet.\n For UPI, the processing fee is ₹0.',
  }
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const depositBreakupRef = useRef(null)
  const onModalHide = () => {
    onHide()
    depositBreakupRef?.current?.hide()
  }
  useEffect(() => {
    if (isVisible) {
      depositBreakupRef?.current?.show()
    }
  }, [isVisible])

  return (
    <SwipeModal
      tag={'Deposit Breakup'}
      ref={depositBreakupRef}
      onBackdropPress={onModalHide}
      onModalHide={onModalHide}
      slideDirection={'top'}
      animationOffset={-500}
      showHeader={false}
    >
      <View>
        <View style={styles.ModalIcon}>
          <BlueInfoIcon height={76} width={76} />
        </View>
        <View style={styles.ModalInfoContainer}>
          <View style={styles.ModalInfoInnerContainer}>
            <CustomText style={styles.ModalHeading}>{BreakupModalContent.title}</CustomText>
            {!!BreakupModalContent.subheading && <CustomText style={styles.ModalSubHeading}>{BreakupModalContent.subheading?.replace('__GST_PERCENTAGE__', breakupData.gst)}</CustomText>}
            <CustomText style={styles.ModalDescription}>{BreakupModalContent.description}</CustomText>
            <BreakupComponentItem breakupComponentTitle="UPI" actualRate={breakupData.upi.actualRate} rate={breakupData.upi.rate} isFree={breakupData.upi.isFree} />
            <View style={styles.LineGap} />
            <BreakupComponentItem breakupComponentTitle="Debit Cards" actualRate={breakupData.dc.actualRate} rate={breakupData.dc.rate} isFree={breakupData.dc.isFree} />
            <View style={styles.LineGap} />
            <BreakupComponentItem breakupComponentTitle="Credit Cards" actualRate={breakupData.cc.actualRate} rate={breakupData.cc.rate} isFree={breakupData.cc.isFree} />
            <View style={styles.LineGap} />
            <BreakupComponentItem breakupComponentTitle="Net Banking" actualRate={breakupData.nb.actualRate} rate={breakupData.nb.rate} isFree={breakupData.nb.isFree} />
            <View style={styles.LineGap} />
            <BreakupComponentItem breakupComponentTitle="Wallet" actualRate={breakupData.wallet.actualRate} rate={breakupData.wallet.rate} isFree={breakupData.wallet.isFree} />
            <View style={styles.ModalFD}>
              <CustomTouchableOpacity style={styles.OkButtonContainer} onPress={onModalHide}>
                <CustomText style={styles.OkText}>OKAY</CustomText>
              </CustomTouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}

interface BreakupComponentProps {
  isFree: boolean
  rate: string
  actualRate: string
  breakupComponentTitle: string
}

const BreakupComponentItem = (props: BreakupComponentProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { breakupComponentTitle, actualRate, rate, isFree } = props
  return (
    <View style={styles.BreakupItemContainer}>
      <CustomText style={styles.BreakupItemTitle}>{breakupComponentTitle}</CustomText>
      <View style={styles.FlexGap}></View>
      {actualRate ? <CustomText style={styles.BreakupItemActualRate}>@{actualRate}%</CustomText> : null}
      {rate ? <CustomText style={styles.BreakupItemRate}>@{rate}%</CustomText> : null}
      {isFree ? <CustomText style={styles.BreakupItemIsFree}>FREE</CustomText> : null}
    </View>
  )
}
export interface GatewayFees {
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
