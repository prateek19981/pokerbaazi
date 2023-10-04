import React, { useEffect, useMemo, useState } from 'react'
import { Keyboard, TouchableOpacity, View } from 'react-native'
import { CustomButton, CustomGradient, CustomImage, CustomKeyboardAvoidingView, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './deposit-bottom-sheet.styles'
import Animated, { SlideInDown } from 'react-native-reanimated'
import { PaymentMethodModes } from '@constants'
import { useStores } from '@models'
import { Device, getCardImage, getCardType, getCardTypeFormLogo, images, payOptionImageName } from '@utils'
import { BetterCVVInput } from '../../../cashier-add-cash-method/components/added-card-list/added-card-list'
import HurrayLottie from '../../../../components/total-amount-bottom-sheet-gst/assets/hurray.json'
import CelebrationIcon from '../../../cashier-add-cash-method/assets/celebration-icon.svg'

export const DepositBottomSheet = (props: DepositBottomSheetProps) => {
  const { onDepositPress, show, netPayAmount, paymentMode, setCvv, showCvv, onPayUsingPress, gstBonus, isPaymentEnabled, isDepositLoading } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardWillShow', () => {
      setEnabled(true)
    })

    const hideSubscription = Keyboard.addListener('keyboardWillHide', () => {
      setEnabled(false)
    })

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

  const { paymentModesCustomIcons } = store.AppStaticConfigStore.cashierConfig

  const imageUrl = paymentModesCustomIcons?.[paymentMode.code]?.[isDark ? 'dark' : 'light']
  const imageSource = imageUrl ? { uri: imageUrl } : images[payOptionImageName(paymentMode?.name, '', isDark)]

  const CardImage = useMemo(() => {
    if (paymentMode?.cardNo) {
      return getCardImage(getCardType(paymentMode.cardNo) || getCardTypeFormLogo(paymentMode.logo))
    }
    return null
  }, [paymentMode])

  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }
  const currencySymbol = '₹'

  return (
    <CustomKeyboardAvoidingView behavior="padding" enabled={Device.isIOS ? enabled : true}>
      {show ? (<Animated.View entering={SlideInDown.springify().damping(17)} style={styles.SheetContainer}>
        <CustomTouchableOpacity activeOpacity={1} onPress={() => Keyboard.dismiss()} style={styles.SheetView}>
          {/* <Collapsible collapsed={!gstBonus}> */}
          <CustomGradient
            colors={['rgba(165, 255, 231, 0.15)', 'rgba(183, 240, 225, 0.15) 100%)']}
            angle={180}
            style={styles.GstPaidContainer}
          >
            <CustomView>
              <CelebrationIcon />
              <CustomLottieView source={HurrayLottie} style={styles.HurrayLottie} resizeMode="contain" autoPlay />
            </CustomView>
            <CustomText style={styles.GstPaidText}>{`₹${gstBonus} GST paid by PokerBaazi on your behalf`}</CustomText>
          </CustomGradient>
          {/* </Collapsible> */}
          <CustomView style={styles.AmountAndMethodContainer}>
            <CustomView style={styles.TotalAmountContainer}>
              <CustomTouchableOpacity hitSlop={hitSlop} onPress={onPayUsingPress} activeOpacity={1}>
                <CustomView style={styles.RowCenter}>
                  <CustomText numberOfLines={1} style={styles.TotalHeading}>
                    Pay Using
                  </CustomText>
                  <Icon name={'table-arrow-up'} size={12} color={colors.palette.greyA2} />
                </CustomView>
                <CustomView style={styles.RowCenter}>
                  {CardImage ? <CardImage style={styles.CardImage}/> : <CustomImage height={20} width={20} source={imageSource} resizeMode={'contain'} /> }
                  <CustomText numberOfLines={1} style={styles.TotalValueWithDiscount}>
                    {' ' + paymentMode?.name}
                  </CustomText>
                </CustomView>
              </CustomTouchableOpacity>
              {showCvv && <CustomView style={styles.BetterCvvInputContainer}>
                <BetterCVVInput shouldShowCVV={true} updateCvv={setCvv} />
              </CustomView>}
            </CustomView>

            <View style={styles.ButtonContainer}>
              {/* <TouchableOpacity
                disabled={!isPaymentEnabled}
                style={[styles.ButtonStyle, !isPaymentEnabled && styles.ButtonStyleDisabled]}
                onPress={onDepositPress}
              >
                <CustomText numberOfLines={1} style={[styles.ButtonTextStyle, !isPaymentEnabled && styles.DisabledButtonTextStyle]}>
                  PAY { netPayAmount && (currencySymbol + netPayAmount)}
                </CustomText>
              </TouchableOpacity> */}
              <CustomButton
                testID="cashier-add-cash-pay-button"
                onPress={onDepositPress}
                title={`PAY ${netPayAmount && (currencySymbol + netPayAmount)}`}
                type="solid"
                style={styles.ButtonStyle}
                titleStyle={styles.ButtonTextStyle}
                disabled={!isPaymentEnabled}
                disabledContainerStyle={styles.ButtonStyleDisabled}
                disabledTitleStyle={styles.DisabledButtonTextStyle}
                isLoading={isDepositLoading}
              />
            </View>
          </CustomView>
        </CustomTouchableOpacity>
      </Animated.View>
      ) : <CustomView />}
    </CustomKeyboardAvoidingView>
  )
}
interface DepositBottomSheetProps {
  show: boolean
  paymentMethod: PaymentMethodModes | 'unknown'
  onDepositPress: any
  isExpandible?: boolean
  onPayUsingPress: () => void
  netPayAmount: string
  gstBonus: number
  paymentMode?: any
  showCvv?: boolean
  setCvv?: (...args) => void
  isPaymentEnabled: boolean
  isValidDepositAmount: boolean
  isDepositLoading: boolean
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
