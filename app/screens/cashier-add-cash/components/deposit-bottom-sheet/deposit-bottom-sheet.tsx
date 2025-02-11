import React, { useEffect, useMemo, useState } from 'react'
import { Keyboard, View } from 'react-native'
import Animated, { SlideInDown } from 'react-native-reanimated'

import { CustomButton, CustomLinearGradient, CustomImage, CustomKeyboardAvoidingView, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Icon, CustomImageBackground } from '@components'
import { Device, getCardImage, getCardType, getCardTypeFormLogo, payOptionImageName } from '@utils'
import { colors, useTheme } from '@theme'
import { PaymentMethodModes, TransactionSuccessRate } from '@constants'
import { useStores } from '@models'

import { BetterCVVInput } from '../../../cashier-add-cash-method/components/added-card-list/added-card-list'

import { SVGS, getImage, Lotties } from '@assets'
import { makeStyles } from './deposit-bottom-sheet.styles'
import { AicBuyingCard } from './aic-buying-card'

interface DepositBottomSheetProps {
  show: boolean
  paymentMethod: PaymentMethodModes | 'unknown'
  onDepositPress: any
  isExpandable?: boolean
  onPayUsingPress: () => void
  netPayAmount: string
  gstBonus: number
  paymentMode?: any
  showCvv?: boolean
  setCvv?: (...args: any) => void
  isPaymentEnabled: boolean
  isValidDepositAmount: boolean
  isDepositLoading: boolean
  cvvLessSupport?: boolean
}

const AicCard = () => {
  const styles = makeStyles(colors)
  const gradientColors = [colors.palette.whiteT56, colors.palette.white54]
  return (
    <CustomView>
      <CustomView style={styles.AicContainer}>
        <CustomImage source={getImage('image_aic_card_low_lines_bg')} style={styles.LinesBg} />
        <CustomView style={[styles.RowInBetween, styles.MarginBottom]}>
          <CustomLinearGradient colors={gradientColors} useAngle={true} angle={94} style={styles.AicLogoContainer}>
            <CustomImage source={getImage('image_aic_logo')} style={styles.AicIcon} />
            <CustomText style={styles.AicText}>
              ALL-IN <CustomText>CLUB</CustomText>
            </CustomText>
          </CustomLinearGradient>
          <CustomText style={styles.AicAmountText}>₹1999</CustomText>
        </CustomView>
        <CustomView style={styles.RowInBetween}>
          <CustomText style={styles.PrimaryText}>1-month membership</CustomText>
          <CustomText style={styles.ValidDateText}>Valid till 7th Jan 2025</CustomText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.WalletContainer}>
        <CustomText style={styles.PrimaryText}>PB Wallet Deposit</CustomText>
        <CustomText style={styles.AicAmountText}>₹120</CustomText>
      </CustomView>
    </CustomView>
  )
}

export const DepositBottomSheet = (props: DepositBottomSheetProps) => {
  const { onDepositPress, show, netPayAmount, paymentMode, setCvv, showCvv, cvvLessSupport, onPayUsingPress, gstBonus, isPaymentEnabled, isDepositLoading } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const paymentButtonsDebounce = store.AppStaticConfigStore.cashierConfig?.paymentButtonsDebounce || 1000

  const [enabledKeyboardAvoiding, setEnabledKeyboardAvoiding] = useState(true)

  useEffect(() => {
    const showEventName = Device.isIOS ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEventName = Device.isIOS ? 'keyboardWillHide' : 'keyboardDidHide'
    const showSubscription = Keyboard.addListener(showEventName, () => {
      setEnabledKeyboardAvoiding(true)
    })

    const hideSubscription = Keyboard.addListener(hideEventName, () => {
      setEnabledKeyboardAvoiding(false)
    })

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

  const { paymentModesCustomIcons } = store.AppStaticConfigStore.cashierConfig

  const imageUrl = paymentModesCustomIcons?.[paymentMode.code]?.[isDark ? 'dark' : 'light']
  const imageSource = imageUrl ? { uri: imageUrl } : getImage(payOptionImageName(paymentMode?.name, '', isDark))

  const CardImage = useMemo(() => {
    if (paymentMode?.cardNo) {
      return getCardImage(getCardType(paymentMode.cardNo) || getCardTypeFormLogo(paymentMode.logo))
    }
    return null
  }, [paymentMode])

  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }
  const currencySymbol = '₹'
  const { paymentModesLowSuccessRate } = store.AppStaticConfigStore.cashierConfig

  const isFluctuate = paymentMode?.transactionSuccessRate === TransactionSuccessRate.FLUCTUATE
  const isDown =
    paymentMode?.transactionSuccessRate === TransactionSuccessRate.DOWN ||
    paymentModesLowSuccessRate.includes(paymentMode?.code)

  return (
    <CustomKeyboardAvoidingView behavior="padding" enabled={enabledKeyboardAvoiding}>
      {show
        ? (<Animated.View entering={SlideInDown.springify().damping(17)} style={styles.SheetContainer}>
          {/* <AicBuyingCard/> */}
          <CustomTouchableOpacity activeOpacity={1} onPress={() => Keyboard.dismiss()} style={styles.SheetView}>
            {/* <AicCard /> */}
            {!!gstBonus && <CustomLinearGradient
              colors={['rgba(165, 255, 231, 0.15)', 'rgba(183, 240, 225, 0.15) 100%)']}
              angle={180}
              style={styles.GstPaidContainer}
            >
              <CustomView>
                <SVGS.CelebrationIcon />
                <CustomLottieView source={Lotties.Hurray} style={styles.HurrayLottie} resizeMode="contain" autoPlay />
              </CustomView>
              <CustomText style={styles.GstPaidText}>{`₹${gstBonus} GST paid by PokerBaazi on your behalf`}</CustomText>
            </CustomLinearGradient>}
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
                    {CardImage
                      ? (
                        <CardImage style={styles.CardImage} />
                      )
                      : (
                        <CustomImage height={20} width={20} source={imageSource} contentFit={'contain'} />
                      )}
                    <CustomText numberOfLines={1} style={styles.TotalValueWithDiscount}>
                      {paymentMode?.cardNo ? `**${paymentMode?.cardNo.substr(-4)}` : paymentMode?.name}
                    </CustomText>
                    {cvvLessSupport && (
                      <>
                        <CustomView style={styles.VerticalLine} />
                        <CustomText style={styles.SecuredStyle}>Secured</CustomText>
                      </>
                    )}
                  </CustomView>
                </CustomTouchableOpacity>
                {showCvv && (
                  <CustomView style={styles.BetterCvvInputContainer}>
                    <BetterCVVInput shouldShowCVV={true} updateCvv={setCvv} />
                  </CustomView>
                )}
                {(isFluctuate || isDown) && (<CustomText style={styles.LowSuccessStyle}>Low success rate</CustomText>)}
              </CustomView>

              <View style={styles.ButtonContainer}>
                <CustomButton
                  testID="cashier-add-cash-pay-button"
                  onPress={onDepositPress}
                  title={`PAY ${netPayAmount && currencySymbol + netPayAmount}`}
                  type="solid"
                  style={styles.ButtonStyle}
                  titleStyle={styles.ButtonTextStyle}
                  disabled={!isPaymentEnabled}
                  disabledContainerStyle={styles.ButtonStyleDisabled}
                  disabledTitleStyle={styles.DisabledButtonTextStyle}
                  isLoading={isDepositLoading}
                  debounceDelay={paymentButtonsDebounce}
                />
              </View>
            </CustomView>
          </CustomTouchableOpacity>
        </Animated.View>
        )
        : (
          <CustomView />
        )}
    </CustomKeyboardAvoidingView>
  )
}
