import React, { useEffect, useMemo, useState } from 'react'
import { Keyboard, View } from 'react-native'
import Animated, { SlideInDown } from 'react-native-reanimated'

import { CustomButton, CustomImage, CustomKeyboardAvoidingView, CustomLinearGradient, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { AicPackageType, TransactionSuccessRate } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { addCommasToNumber, Device, getCardImage, getCardType, getCardTypeFormLogo, payOptionImageName } from '@utils'

import { BetterCVVInput } from '../../../cashier-add-cash-method/components/added-card-list/added-card-list'

import { getImage, Lotties, SVGS } from '@assets'
import { makeStyles } from './deposit-bottom-sheet.styles'
import { AicSubscriptionCard } from '../aic-subscription-card'

interface DepositBottomSheetProps {
  show: boolean
  onDepositPress: any
  isExpandable?: boolean
  onPayUsingPress: () => void
  netPayAmount: number
  addToWalletAmount?: number
  gstBonus: number
  paymentMode?: any
  showCvv?: boolean
  setCvv?: (...args: any) => void
  isPaymentEnabled: boolean
  isValidDepositAmount: boolean
  isDepositLoading: boolean
  cvvLessSupport?: boolean
  selectedAicPackage?: AicPackageType | null
  containerStyle?: ObjectType
}

export const DepositBottomSheet = (props: DepositBottomSheetProps) => {
  const { onDepositPress, show, netPayAmount, addToWalletAmount = 0, paymentMode, setCvv, showCvv, cvvLessSupport, onPayUsingPress, gstBonus, isPaymentEnabled, isDepositLoading, selectedAicPackage = null, containerStyle = {} } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const paymentButtonsDebounce = store.AppStaticConfigStore.cashierConfig?.paymentButtonsDebounce || 1000

  const totalPayAmount = addCommasToNumber(netPayAmount)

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
          <CustomTouchableOpacity activeOpacity={1} onPress={() => Keyboard.dismiss()} style={[styles.SheetView, containerStyle]}>
            {selectedAicPackage && <AicSubscriptionCard membershipPrice={selectedAicPackage?.discountedPrice} validTillDate={selectedAicPackage?.validUpto} packageName={selectedAicPackage?.packageName} walletAmount={addToWalletAmount} />}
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
                  title={`PAY ${totalPayAmount && currencySymbol + totalPayAmount}`}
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
