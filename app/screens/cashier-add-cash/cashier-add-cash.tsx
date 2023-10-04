import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CardView,
  CircularProgress,
  CustomButton,
  CustomHorizontalList,
  CustomImage,
  CustomReanimatedText,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  LoadProgress,
  ScreenHeader,
  SwipeModal,
  TinyCarouselReanimated
} from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, debounce, Device, formatNumber, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { BottomSpace, LimitToOriginalStoreType, LimitType, PaymentMethodModes, PaymentMethodSections, PaymentModes, PaymentStatus, SNACKBAR_STATUS, SelectionPaymentType, UserActions } from '@constants'
import { config } from '@config'

import SectionRedirection from '../lobby-home/assets/section-redirection.svg'
import { OfferListItemNew } from '../cashier-offers/components/offer-list-item-new'

import { makeStyles } from './cashier-add-cash.styles'
import { Loader } from './components/loader/loader'

import KycShieldIcon from './assets/kyc-shield-icon.svg'
import PaymentMethods from './assets/payment-methods.svg'
import PaymentMethodsDark from './assets/payment-methods-dark.svg'
import GstIcon from './assets/gst-icon.svg'
import GstIconDark from './assets/gst-icon-dark.svg'
import ShieldIcon from './assets/shield-icon.svg'
import ShieldIconBlue from './assets/shield-icon-blue.svg'
import RupeeEllipseIcon from './assets/rupee-ellipse.svg'
import OfferIcon from './assets/offer-icon.svg'

import { DepositBottomSheet } from './components/deposit-bottom-sheet'
import { DepositDynamicBreakup } from './components/deposit-dynamic-breakup'
import { Logger, PaymentService } from '@services'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'
import { PaymentTextInput } from './components/payment-text-input'
import { ZoomIn } from 'react-native-reanimated'

const ScreenId = 'Cashier.AddCash'

export interface LobbyAddCashScreenProps {
  route
}

const UserNameInput = () => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [name, setName] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    const fullName = name.trim().split(' ')
    const firstName = fullName.splice(0, 1)[0]
    const lastName = fullName.join(' ')
    store.UserStore.updateProfileDetails({ first_name: firstName, last_name: lastName })
  }

  const onNameChange = useRef((text) => {
    if (/^[a-zA-Z ]*$/.test(text)) {
      setName(text)
    }
  }).current

  return (
    <CardView style={styles.Form}>
      <BetterInput
        placeholder={'Full Name'}
        returnKeyType={'done'}
        descriptiveText="Enter your full name as per your official govt. approved document"
        allowSpacedValue={true}
        value={name}
        autoFocus={true}
        onChangeText={onNameChange}
      />
      <CustomTouchableOpacity style={styles.Button} onPress={onSubmit}>
        <CustomText style={styles.ButtonText}>PROCEED</CustomText>
      </CustomTouchableOpacity>
    </CardView>
  )
}

const OffersAndPromotionsCard = () => {
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomTouchableOpacity style={styles.SmallCardView} onPress={() => navigation.navigate('CashierOffers')}>
      <View style={styles.Row}>
        {/* <View style={styles.SpaceBetweenRow}> */}
          {/* <View style={styles.CardIconOffsetContainer}> */}
            <OfferIcon />
          {/* </View> */}
          <View style={styles.ButtonTextContainer}>
            <CustomText style={styles.CouponAndOffersText}>Coupons & Offers</CustomText>
            {/* <CustomText style={styles.OtherGreySubText}>Deposit codes & offers</CustomText> */}
          </View>
        {/* </View> */}
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow} />
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}

const getCommaSeparatedAmount = (text) => {
  if (!text) return ''
  const transformedString = text.split(',').join('')
  const strToNum = parseInt(transformedString)
  const num = isNaN(strToNum) ? 0 : strToNum
  if (num > 0) {
    return formatNumber(num)
  } else {
    return ''
  }
}

const AddCashCardView = observer(({ paymentMode, amount, goBackRoute, goBackRouteParams, amountPlaceholder, value, onChangeText, isLimitExceeded, isLimitExceededInitiallly, isKycVerified, isValidDepositAmount, appliedCodeError, setIsDepositLoading, isDepositLoading }: any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [defaultValue, pushDefaultValue] = useState('')
  const [showRupeeIcon, setShowRupeeIcon] = useState<boolean>(false)
  const [showLessAmountErrorMessage, setShowLessAmountErrorMessage] = useState<boolean>(false)
  const [commaSepratedAmount, setCommaSepratedAmount] = useState(getCommaSeparatedAmount(amount + ''))

  const { appliedDepositCode, minDepositForAppliedCode, amountSuggestions, gatewayFee, depositLimits, gstRate, gstRefundRate } = store.PaymentStore

  const { available, consumed, availableCount, consumedCount, typeAmount, typeCount, perTxnLimit } = depositLimits
  // const { available, consumed, availableCount, consumedCount, typeAmount, typeCount } = { available: 1000, consumed: 1000, availableCount: 5, consumedCount: 2, typeAmount: 'daily', typeCount: 'daily' }

  const { suggestedAddCashAmounts } = store.AppStaticConfigStore
  const { minimumDeposit } = store.CashierStore

  const updateDepositAmount = (text: string) => {
    const transformedString = text.split(',').join('')
    const strToNum = parseInt(transformedString)
    const num = isNaN(strToNum) ? 0 : strToNum
    if (num > 0) {
      onChangeText(num.toString())
      setCommaSepratedAmount(formatNumber(num))
    } else {
      onChangeText('')
      setCommaSepratedAmount('')
    }
  }

  const onAddCash = async () => {
    Keyboard.dismiss()
    setIsDepositLoading(true)
    store.PaymentStore.updateDepositAmount(parseInt(value))
    // await Storage.save('SHOULD_NOT_SHOW_GST_POPUP', false)
    if (+value < minimumDeposit || +value < minDepositForAppliedCode) {
      store.ToasterStore.showSnackbar({
        id: ScreenId,
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.addCashMinimumDepositValidation',
        dynamicValues: { AMOUNT: Math.max(minDepositForAppliedCode, minimumDeposit) },
      })
    } else {
      trackEventCleverTap(TRACK_EVENTS.DEPOSIT_ATTEMPT, store.AuthStore, { amount: store.PaymentStore.amount }, true)
      navigation.navigate('CashierAddCashMethod', { goBackRoute, goBackRouteParams })
      // const isValid = await store.PaymentStore.validateDepositAmount()
      // if (isValid) {
      //   trackEventCleverTap(TRACK_EVENTS.DEPOSIT_ATTEMPT, store.AuthStore, { amount: store.PaymentStore.amount }, true)
      //   appliedDepositCode && trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_SUCCESS, store.AuthStore, {
      //     clicked_item_text: 'Add Cash',
      //     deposit_code: appliedDepositCode
      //   })
      //   navigation.navigate('CashierAddCashMethod', { goBackRoute, goBackRouteParams })
      // } else {
      //   appliedDepositCode && trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_FAILED, store.AuthStore, {
      //     clicked_item_text: 'Add Cash',
      //     deposit_code: appliedDepositCode
      //   })
      // }
    }
    setIsDepositLoading(false)
  }

  const Divider = ({ style = {} }) => {
    return <CustomView style={[styles.Divider, style]} />
  }

  const onClickErrorNudge = () => {
    if (isKycVerified) {
      navigation.navigate('ResponsibleGaming')
    } else {
      trackEventCleverTap(TRACK_EVENTS.KYC_LIMIT_EXCEEDED, store.AuthStore, { source: store.NavigationState.currentRouteName || "" })
      navigation.navigate('DrawerKycWrapper')
    }
  }

  const renderAmountValidations = () => {
    // const valueInNum = parseInt(value) || 0
    const isError = isLimitExceeded || isLimitExceededInitiallly
    let errorMessageHeading = ''
    let errorMessageHeadingBoldPart = ''
    let errorMessageHeadingLastPart = ''
    let errorMessageSubHeading = ''
    if (isError) {
      if (isKycVerified) {
        if (availableCount - consumedCount < 1) {
          errorMessageHeading = `${LimitType[typeCount]} transaction count limit exhausted`
          errorMessageSubHeading = ''
        } else {
          errorMessageHeading = isLimitExceededInitiallly ? `${LimitType[typeAmount]} transaction amount limit exhausted` : `Deposit an amount upto `
          errorMessageHeadingBoldPart = !isLimitExceededInitiallly ? `₹${addCommasToNumber(Math.min(available - consumed, perTxnLimit))}` : ''
          errorMessageHeadingLastPart = !isLimitExceededInitiallly ? '\nor increase your deposit limit' : ''
          errorMessageSubHeading = ''
        }
      } else {
        if (availableCount - consumedCount < 1) {
          errorMessageHeading = `Pre-KYC transaction count limit exhausted`
          errorMessageSubHeading = ''
        } else {
          errorMessageHeading = isLimitExceededInitiallly ? `Pre-KYC transaction limit exhausted. Complete KYC to proceed.` : `Deposit an amount upto `
          errorMessageHeadingBoldPart = !isLimitExceededInitiallly ? `₹${addCommasToNumber(Math.min(available - consumed, perTxnLimit))}` : ''
          errorMessageHeadingLastPart = !isLimitExceededInitiallly ? ' or complete your KYC' : ''
          errorMessageSubHeading = ''
        }
      }
      // errorMessageHeading = isKycVerified ? `${LimitType[availableCount - consumedCount < 1 ? typeCount : (valueInNum > perTxnLimit && valueInNum <= available - consumed) ? 'perTxnLimit' : typeAmount]} transaction ${availableCount - consumedCount < 1 ? 'count' : 'limit'} Deposit an amount upto ₹X or increase your deposit limit` : `You can deposit upto ₹${convertNumberToCommasKLC(available, false, true)} without KYC`
      // errorMessageSubHeading = availableCount - consumedCount < 1 ? `0/${availableCount} transactions left` : `₹${available - consumed}/₹${available} remaining`
    }
    if (!(isValidDepositAmount) && !isError) {
      return null
    }
    return (
      <CustomView style={[styles.AmountDetailsContainer, isLimitExceeded ? styles.ErrorBackground : isLimitExceededInitiallly && styles.ErrorBorderColor]}>
        <CustomView style={styles.TriangleContainer}>
          <CustomView style={[styles.Triangle, isError && styles.TriangleError]}/>
          <CustomView style={[styles.TriangleInside, isError && styles.TriangleInsideError]}/>
        </CustomView>
        {isValidDepositAmount && <CustomView>
          <CustomView style={styles.DepositBreakupContainer}>
            {<DepositDynamicBreakup amount={value} gstRate={gstRate} gstRefundRate={gstRefundRate} gatewayFee={gatewayFee} paymentMode={!!paymentMode && gatewayFee?.lastPaymentMode} />}
          </CustomView>
        </CustomView>}
        {isError && <CustomView style={styles.ErrorContainer}>
          <CustomView style={styles.Flex}>
            <CustomText style={styles.ErrorHeading}>
              {errorMessageHeading}
              {errorMessageHeadingBoldPart && <CustomText style={styles.BoldText}>{errorMessageHeadingBoldPart}</CustomText>}
              {errorMessageHeadingLastPart}
            </CustomText>
            {!!errorMessageSubHeading && <CustomText style={styles.ErrorSubHeading}>{errorMessageSubHeading}</CustomText>}
          </CustomView>
          <CustomTouchableOpacity onPress={onClickErrorNudge} style={styles.Row}>
            <CustomText style={styles.ErrorActionText}>{isKycVerified ? 'Update Limit' : 'Complete KYC'}</CustomText>
            <Icon name={'table-arrow-up'} size={12} color={colors.palette.blueF7} style={styles.RightIcon} />
          </CustomTouchableOpacity>
        </CustomView>}
      </CustomView>
    )
  }

  const valueInNum = parseInt(value) || 0

  return (
    <CustomView>
      <CustomView style={[styles.WithdrawalInputBoxContainer, isLimitExceededInitiallly && styles.ErrorBorderColor]}>
        <CustomView testID="cashier-withdraw-funds-enter-amount" style={styles.WithdrawInputContainer}>
          <PaymentTextInput
            maxLength={8}
            onChangeText={updateDepositAmount}
            onSubmitEditing={() => {
              Keyboard.dismiss()
            }}
            placeholderStyle={styles.placeHolderStyle}
            value={commaSepratedAmount}
            containerStyle={[styles.WithdrawInput, (isLimitExceeded || isLimitExceededInitiallly) && styles.InputErrorBorder]}
            style={value ? styles.InputStyle : styles.placeHolderStyle}
            isUnderline={false}
            placeholder={amountPlaceholder}
            placeholderTextColor={colors.palette.grey909}
            isAnimationRequired={false}
            keyboardType="number-pad"
            leftIcon={(showRupeeIcon || !!valueInNum) && <CustomReanimatedText entering={ZoomIn} style={styles.InputRupeeIconStyle}>{'₹'}</CustomReanimatedText>}
            contextMenuHidden={true}
            onFocus={() => setShowRupeeIcon(true)}
            onBlur={() => {
              setShowRupeeIcon(false)
              setShowLessAmountErrorMessage(true)
            }}
            setValue={onChangeText}
            defaultValue={defaultValue}
            returnKeyType={'done'}
            rightIcon={appliedDepositCode ? (<CustomView style={[styles.CouponAppliedContainer, appliedCodeError && styles.CouponAppliedErrorContainer]}>
              <CustomText style={[styles.CouponApplied, appliedCodeError && styles.CouponAppliedError]}>{(!value && appliedDepositCode.length > 8) ? appliedDepositCode.substr(0, 6) + '...' : appliedDepositCode}</CustomText>
              <CustomTouchableOpacity onPress={() => store.PaymentStore.updateAppliedDepositCode('')} style={[styles.CouponRemoveIconContainer, appliedCodeError && isDark && styles.CouponAppliedCrossError]}>
                <Icon name={'header-cross'} size={10} color={appliedCodeError ? (isDark ? colors.palette.white : colors.palette.redD5) : colors.inverseBlackWhiteColor} />
              </CustomTouchableOpacity>
            </CustomView>) : null}
          />
        </CustomView>

        {appliedCodeError ? <CustomText style={styles.AppliedCodeErrorText}>{`Minimum deposit amount to use this code is Rs. ${minDepositForAppliedCode}`}</CustomText>
          : (showLessAmountErrorMessage && valueInNum > 0 && valueInNum < minimumDeposit) && <CustomText style={styles.AppliedCodeErrorText}>{`Please ensure that the amount entered is ₹${minimumDeposit} or above`}</CustomText>}

        { renderAmountValidations()}

        <CustomView style={styles.AddDefaultMoneyContainer}>
          {(amountSuggestions || suggestedAddCashAmounts).map((item, index) => {
            return (
              <CustomTouchableOpacity
                key={index}
                onPress={() => {
                  updateDepositAmount(String(item.amount || item)) }}
                style={styles.AddDefaultMoneyView}
              >
                <CustomText style={styles.AddDefaultMoneyText}>
                  {'\u20B9'}{convertNumberToCommasKLC(item.amount || item, false, true)}
                </CustomText>
              </CustomTouchableOpacity>
            )
          })}
        </CustomView>

        {/* <Divider /> */}

        {!paymentMode && <CustomButton
          testID="cashier-add-cash-ftd-button"
          onPress={onAddCash}
          title={'DEPOSIT'}
          type="solid"
          style={styles.ProceedButton}
          titleStyle={styles.ProceedButtonText}
          disabled={!(isValidDepositAmount && !appliedCodeError)}
          disabledContainerStyle={styles.DisabledProceedButton}
          disabledTitleStyle={styles.DisabledProceedButtonText}
          isLoading={isDepositLoading}
        />}
      </CustomView>
      <CustomText style={styles.DescriptiveText}>
        {`By clicking on PAY you agree that you are 18+ years of age,\nplay responsibly and abide to PokerBaazi’s `}
        <CustomText
          style={styles.DescriptiveRedText}
          onPress={() => navigation.navigate('BrowserView', { uri: config.TERMS_OF_USE, title: 'Terms of Use' })}
        >
          terms and conditions
        </CustomText>
      </CustomText>
    </CustomView>
  )

  // return (
  //   <CardView style={styles.MainCardView}>
  //     <View style={styles.CouponContainer}>
  //       <BetterInput
  //         style={styles.TextInput}
  //         placeholderStyle={styles.TitleStyle}
  //         containerStyle={styles.BetterInputContainer}
  //         placeholderY={22}
  //         maxLength={8}
  //         placeholder={'Amount'}
  //         value={amountDisplayValue(value)}
  //         returnKeyType={'done'}
  //         isUnderline={false}
  //         leftIcon={<CustomText style={styles.MobilePrefixStaticText}>{'\u20B9'}</CustomText>}
  //         onChangeText={onAmountChanged}
  //         setValue={onChangeText}
  //         defaultValue={defaultValue}
  //         keyboardType={'number-pad'}
  //         rightIcon={
  //           appliedDepositCode ? (
  //             <View style={styles.CouponView}>
  //               <CustomText style={styles.CouponCodeText} numberOfLines={1}>{appliedDepositCode}</CustomText>
  //               <CustomTouchableOpacity onPress={() => store.PaymentStore.updateAppliedDepositCode('')} style={styles.CrossButtonView}>
  //                 <Icon name={'header-cross-filled'} size={14} color={colors.inverseBlackWhiteColor} />
  //               </CustomTouchableOpacity>
  //             </View>
  //           ) : (
  //             <CustomTouchableOpacity onPress={() => navigation.navigate('CashierOffers')}>
  //               <CustomText style={styles.CouponCodeApplyText}>Apply Offer</CustomText>
  //             </CustomTouchableOpacity>
  //           )
  //         }
  //         contextMenuHidden={true}
  //       />
  //     </View>

  //     <View style={styles.SeparatorView} />

  //     <View style={styles.AddDefaultMoneyContainer}>
  //       {(amountSuggestions || suggestedAddCashAmounts).map((item, index) => {
  //         return (
  //           <CustomTouchableOpacity
  //             key={index}
  //             onPress={() => pushDefaultValue(String(item.amount || item))}
  //             style={styles.AddDefaultMoneyView}
  //           >
  //             <CustomText style={styles.AddDefaultMoneyText}>
  //               {'\u20B9'}{convertNumberToCommasKLC(item.amount || item, false, true)}
  //             </CustomText>
  //           </CustomTouchableOpacity>
  //         )
  //       })}
  //     </View>

  //     <CustomPressable animated={true} style={styles.AddCashButton} onPress={onAddCash}>
  //       <CustomText style={styles.AddCashText}>ADD CASH</CustomText>
  //     </CustomPressable>

  //     <CustomText style={styles.DescriptiveText}>
  //       By clicking on Add Cash you agree that you are 18+ years of age, will play responsibly and abide by PokerBaazi’s
  //       <CustomText
  //         style={styles.DescriptiveRedText}
  //         onPress={() => navigation.navigate('BrowserView', { uri: config.TERMS_OF_USE, title: 'Terms of Use' })}
  //       >
  //         {' '}
  //         terms and conditions
  //       </CustomText>
  //     </CustomText>
  //   </CardView>
  // )
})

const ResponsibleGamingCard = () => {

  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigateTo = (screenName) => {
    navigation.navigate(screenName)
  }

  return (
    <CardView isTouchable={true} style={styles.SmallCardView} onPress={() => navigateTo('ResponsibleGaming')}>
      <View style={styles.SpaceBetweenRow}>
        <View style={styles.SpaceBetweenRow}>
          <View style={styles.CardIconOffsetContainer}>
            <CustomImage source={images['image_lock']} style={styles.CardIconOffset} />
          </View>
          {/* <LockIcon style={styles.CardIconOffset} /> */}
          <View style={styles.ButtonTextContainer}>
            <CustomText style={styles.OtherGreyStaticText}>Deposit Limits</CustomText>
            <CustomText style={styles.OtherGreySubText}>Set your deposit limits</CustomText>
          </View>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow} />
        </View>
      </View>
    </CardView>
  )
}

const AddCashView = observer(({ amount, goBackRoute, goBackRouteParams, isDepositLoading, setIsDepositLoading, onDeposit }: any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [value, onChangeText] = useState<number|string>(amount + '')
  // const [showUpiDisclaimer, setShowUpiDisclaimer] = useState(dailyTotalDepositUpi > 50000)
  const [isLimitExceeded, setIsLimitExceeded] = useState(false)
  const [isLimitExceededInitiallly, setIsLimitExceededInitiallly] = useState(false)
  const [isValidDepositAmount, setIsValidDepositAmount] = useState(false)
  const [appliedCodeError, setAppliedCodeError] = useState(false)

  const horizontalListRef = useRef(null)

  const { allPromoCards } = store.PromoCardStore
  const { totalBalance, availableLimit, minimumDeposit } = store.CashierStore
  const { kycRemainingSteps } = store.UserStore

  const { appliedDepositCode, minDepositForAppliedCode, amountSuggestions, depositLimits, gstRate, gstRefundRate, gatewayFee, kycStatus, upiList, bankList, walletsList, savedCardsList, selectedPaymentMode, isValidateDepositAmountLoading } = store.PaymentStore
  const { feeRate, discFeeRate, feeGstRate, lastPaymentMode, lastPaymentModeDetails } = gatewayFee

  const { available, consumed, availableCount, consumedCount, typeCount, typeAmount, perTxnLimit } = depositLimits
  // const { available, consumed, availableCount, consumedCount } = { available: 1000, consumed: 1000, availableCount: 5, consumedCount: 2 }

  const { paymentMethodForBottomSheet, showTotalPaybleAmount = true } = store.CashierStore

  const featuredPromoCards = allPromoCards.filter(item => item.code && (['MY OFFER', 'FEATURED'].includes(item.couponTag)))

  // featuredPromoCards = [...featuredPromoCards, ...featuredPromoCards, ...featuredPromoCards]
  const [promoCards, setPromoCards] = useState(featuredPromoCards)

  const { showSnackbar } = store.ToasterStore

  const [cvv, setCvv] = useState('')
  const isPayU = selectedPaymentMode === PaymentModes.PAYU

  useEffect(() => {
    const appliedIndex = promoCards.findIndex(item => item.code === appliedDepositCode)
    //  && !featuredPromoCards.find(item => item.code === appliedDepositCode)
    if (appliedDepositCode && appliedIndex === -1) {
      let appliedPromoCardWithFeaturedCards = allPromoCards.filter(item => item.code && (item.code === appliedDepositCode))
      appliedPromoCardWithFeaturedCards = appliedPromoCardWithFeaturedCards.concat(featuredPromoCards)
      setPromoCards(appliedPromoCardWithFeaturedCards)
      horizontalListRef?.current?.scrollToOffset(0)
    } else if (appliedDepositCode) {
      setTimeout(() => {
        horizontalListRef?.current?.scrollToOffset(appliedIndex * (Device.screenWidth - 20))
      }, 0)
    }
  }, [appliedDepositCode])

  useEffect(() => {
    const valueInNum = parseInt(value) || 0
    if (appliedDepositCode) {
      if (value) {
        if (minDepositForAppliedCode > valueInNum) {
          setAppliedCodeError(true)
        } else {
          setAppliedCodeError(false)
        }
      } else {
        if (minDepositForAppliedCode) {
          setAppliedCodeError(true)
        }
      }
    } else {
      setAppliedCodeError(false)
    }
  }, [value, appliedDepositCode])

  useEffect(() => {
    if (Math.min(available - consumed, perTxnLimit) < minimumDeposit || availableCount - consumedCount < 1) {
      setIsLimitExceededInitiallly(true)
    } else {
      setIsLimitExceededInitiallly(false)
    }
  }, [available, consumed, availableCount, consumedCount, perTxnLimit])

  useEffect(() => {
    validateDepositAmount(value)
  }, [value, available, consumed, availableCount, consumedCount, perTxnLimit])

  const validateDepositAmount = useCallback(debounce((val) => {
    const valueInNum = parseInt(String(val)) || 0
    if (valueInNum + consumed > available || valueInNum > perTxnLimit) {
      setIsLimitExceeded(true)
    } else {
      setIsLimitExceeded(false)
    }
    if (availableCount - consumedCount > 0 && valueInNum + consumed <= available && valueInNum >= minimumDeposit && valueInNum <= perTxnLimit) {
      setIsValidDepositAmount(true)
    } else {
      setIsValidDepositAmount(false)
    }
  }, 300), [available, consumed, availableCount, consumedCount, perTxnLimit])

  const onClickGstDeposit = () => {
    trackEventCleverTap(TRACK_EVENTS.GST_ON_DEPOSIT_CLICKED, store.AuthStore, { source: store.NavigationState.currentRouteName || "" })
    navigation.navigate('BrowserView', {
      uri: config.FAQ_GST,
      title: 'FAQ GST',
      showCross: true,
    })
  }

  function validateCards(card1, card2) {
    const lastFourCard1 = card1?.cardNo.slice(card1?.cardNo.length - 4, card1?.cardNo.length)
    const lastFourCard2 = card2?.last_four_digit
    const card2Expiry = card2?.expiry_month + '/' + card2?.expiry_year.slice(2, 4)

    if (lastFourCard1 === lastFourCard2 && card1?.expiry === card2Expiry && card1?.name === card2?.name_on_card) {
      return true // Cards have the same last 4 digits, expiry date, and name on card
    }

    return false
  }

  const paymentMode = useMemo(() => {
    switch (lastPaymentMode) {
      case PaymentMethodSections.UPI:
        return upiList.find((element) => element.packageName === gatewayFee?.lastPaymentModeDetails?.payer_app_name)
      case PaymentMethodSections.NETBANKING:
        return bankList.find((element) => element.code === gatewayFee?.lastPaymentModeDetails?.pay_code)
      case PaymentMethodSections.WALLET:
        return walletsList.find((element) => element.code === gatewayFee?.lastPaymentModeDetails?.pay_code)
      case PaymentMethodSections.CARD:
        return savedCardsList.find((element) => validateCards(element, gatewayFee?.lastPaymentModeDetails))
      default:
        return null
    }
  }, [bankList.length, upiList.length, walletsList.length, savedCardsList, lastPaymentMode])

  const handleDeposit = async () => {
    switch (lastPaymentMode) {
      case PaymentMethodSections.UPI:
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.UPI)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: paymentMode?.name || PaymentMethods.UPI,
          selected_amount: amount,
          payment_method: PaymentMethods.UPI,
          deposit_code: appliedDepositCode || '',
        })
        await onDeposit(PaymentMethodModes.UPI, async (clientAuthToken, orderId) => {
          return PaymentService.payWithUpiIntent(orderId, clientAuthToken, paymentMode)
        })
        break
      case PaymentMethodSections.NETBANKING:
        if (isPayU) store.PaymentStore.updateSelectedNetBankingOption(paymentMode)
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.NETBANKING)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: paymentMode?.name || PaymentMethods.NETBANKING,
          selected_amount: amount,
          payment_method: PaymentMethods.NETBANKING,
          deposit_code: appliedDepositCode || '',
        })
        await onDeposit(PaymentMethodModes.NETBANKING, async (clientAuthToken, orderId) => {
          return await PaymentService.payWithNetBanking(orderId, clientAuthToken, paymentMode?.code)
        })
        break
      case PaymentMethodSections.WALLET:
        if (isPayU) store.PaymentStore.updateSelectedWallet(paymentMode)
        store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.WALLET)
        trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
          clicked_item_text: paymentMode?.name || PaymentMethods.WALLET,
          selected_amount: amount,
          payment_method: PaymentMethods.WALLET,
          deposit_code: appliedDepositCode || '',
        })
        await onDeposit(PaymentMethodModes.WALLET, async (clientAuthToken, orderId) => {
          return await PaymentService.payWithWallet(orderId, clientAuthToken, paymentMode?.code)
        })
        break
      case PaymentMethodSections.CARD:
        if (/^[0-9]{3,4}$/.test(cvv) || paymentMode?.cvvLessSupport) {
          store.PaymentStore.updateSelectedPaymentMethod(PaymentMethods.CARD)
          trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
            clicked_item_text: paymentMode?.name || PaymentMethods.CARD,
            selected_amount: amount,
            payment_method: PaymentMethods.CARD,
            deposit_code: appliedDepositCode || '',
          })
          await onDeposit(
            lastPaymentModeDetails?.cardType === SelectionPaymentType.CREDIT ? PaymentMethodModes.CC : PaymentMethodModes.DC,
            async (clientAuthToken, orderId) => {
              return await PaymentService.payWithCard(orderId, clientAuthToken, { ...paymentMode, cvv })
            },
          )
        } else {
          showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'accountApi.invalidCvv' })
        }
        break
      default:
        return null
    }
  }

  const onAddCash = async (changeMethod) => {
    Keyboard.dismiss()
    if (!changeMethod) {
      setIsDepositLoading(true)
    }
    store.PaymentStore.updateDepositAmount(parseInt(value))
    // await Storage.save('SHOULD_NOT_SHOW_GST_POPUP', false)

    trackEventCleverTap(TRACK_EVENTS.DEPOSIT_ATTEMPT, store.AuthStore, { amount: store.PaymentStore.amount }, true)
    if (changeMethod) {
      navigation.navigate('CashierAddCashMethod', { goBackRoute, goBackRouteParams })
      return
    }
    await handleDeposit()
    setIsDepositLoading(false)
    // if (+value < minimumDeposit || +value < minDepositForAppliedCode) {
    //   store.ToasterStore.showSnackbar({
    //     id: ScreenId,
    //     status: SNACKBAR_STATUS.ERROR,
    //     error: 'accountApi.addCashMinimumDepositValidation',
    //     dynamicValues: { AMOUNT: Math.max(minDepositForAppliedCode, minimumDeposit) },
    //   })
    // } else {
    //   const isValid = await store.PaymentStore.validateDepositAmount()
    //   if (isValid) {
    //     trackEventCleverTap(TRACK_EVENTS.DEPOSIT_ATTEMPT, store.AuthStore, { amount: store.PaymentStore.amount }, true)
    //     appliedDepositCode && trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_SUCCESS, store.AuthStore, {
    //       clicked_item_text: 'Add Cash',
    //       deposit_code: appliedDepositCode
    //     })
    //     if (changeMethod) {
    //       navigation.navigate('CashierAddCashMethod', { goBackRoute, goBackRouteParams })
    //       return
    //     }
    //     await handleDeposit()
    //   } else {
    //     appliedDepositCode && trackCustomEventFirebase(TRACK_EVENTS.DEPOSIT_CODE_FAILED, store.AuthStore, {
    //       clicked_item_text: 'Add Cash',
    //       deposit_code: appliedDepositCode
    //     })
    //   }
    // }
  }

  const renderWelcomeCarousel = useCallback(({ item }) => {
    return (
      <OfferListItemNew
        code={item.code}
        minDeposit={item.minDeposit}
        description={item.description}
        coinCriteria={item.coinCriteria}
        expireOn={item.expireOn}
        tournamentName={item.tournamentName}
        couponTag={item.couponTag}
        containerStyle={promoCards?.length > 1 ? styles.NonFullWidthOffer : styles.FullWidthOffer}
        shouldNavigateToAddCash={false}
        maxBonus={item.maxBonus}
        tournamentStartDate={item.tournamentStartDate}
        showLottie={true}
        appliedDepositCode={appliedDepositCode}
      />
    )
  }, [appliedDepositCode])

  const banners = store?.AppConfigStore?.cashierAddCashBanners
  const { count = 3, limitPercentage = 75 } = store.AppStaticConfigStore.cashierConfig?.depositLimitNudge || {}

  const valueInNum = parseInt(value) || 0

  const gstToBePaid = +((valueInNum * gstRate) / (100 + gstRate)).toFixed(2)
  const gstToBeRefunded = +((gstToBePaid * gstRefundRate) / 100).toFixed(2)
  const amountYouWillGet = +(valueInNum - (gstToBePaid - gstToBeRefunded)).toFixed(2)

  const processingFeeActuallyPaid = +((valueInNum * discFeeRate) / 100).toFixed(2)
  const gstOnProcessingFee = +((processingFeeActuallyPaid * feeGstRate) / 100).toFixed(2)
  const totalProcessingFee = +(processingFeeActuallyPaid + gstOnProcessingFee).toFixed(2)

  const isCountLimitAboutToReach = availableCount - consumedCount < count && availableCount > consumedCount
  const isAmountLimitAboutToReach = available && available > consumed && (consumed / available) * 100 > limitPercentage
  const isDepositLimitAboutToReach = isAmountLimitAboutToReach || isCountLimitAboutToReach

  return (
    <>
    <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps='handled'>
      {((!kycStatus || kycRemainingSteps.kycRemainingStep) && isDepositLimitAboutToReach) ? <CustomTouchableOpacity style={styles.CompleteKycContainer} onPress={() => navigation.navigate('DrawerKycWrapper')}>
        <KycShieldIcon />
        <CustomView style={styles.CompleteKycInfo}>
          <CustomText style={styles.NudgeHeading}>{'Complete one-time KYC'}</CustomText>
          <CustomText style={styles.NudgeSubHeading}>{`KYC helps you enjoy hassle-free transactions`}</CustomText>
        </CustomView>
        <Icon name={'table-arrow-up'} size={16} color={colors.palette.greyA6A} style={styles.RightIcon} />
      </CustomTouchableOpacity> : isDepositLimitAboutToReach ? <CustomTouchableOpacity onPress={() => navigation.navigate('ResponsibleGaming')} style={styles.DepositLimitContainer}>
        {(!!availableCount || !!available) && <CircularProgress
          size={18}
          width={2}
          fill={isCountLimitAboutToReach ? (consumedCount / availableCount) * 100 : (consumed / available) * 100}
          tintColor={colors.palette.redF27}
          backgroundColor={colors.palette.greyD3D}
        />}
        <RupeeEllipseIcon style={styles.RupeeEllipseIcon}/>
        <CustomView style={styles.CompleteKycInfo}>
          <CustomText style={styles.NudgeHeading}>{`You are about to reach your ${isCountLimitAboutToReach ? typeCount : typeAmount} deposit ${isCountLimitAboutToReach ? 'count' : 'limit'}`}</CustomText>
          <CustomText style={styles.NudgeSubHeading}>{isCountLimitAboutToReach ? `${availableCount - consumedCount}/${availableCount} remaining` : `₹${consumed} out of ₹${available} deposited already`}</CustomText>
        </CustomView>
        <Icon name={'table-arrow-up'} size={16} color={colors.palette.greyA6A} style={styles.RightIcon} />
      </CustomTouchableOpacity> : null}
      {/* {showUpiDisclaimer && <CustomView style={styles.UpiDisclaimer}>
        <InfoIcon />
        <CustomView style={styles.CompleteKycInfo}>
          <CustomText style={styles.UpiDisclaimerText}>{'“Large UPI transactions may fail as per limits set by your bank”'}</CustomText>
        </CustomView>
        <CustomTouchableOpacity onPress={() => setShowUpiDisclaimer(false)}>
          <Icon name={'header-cross'} size={16} color={isDark ? colors.palette.white : colors.palette.grey4F4F} />
        </CustomTouchableOpacity>
      </CustomView>} */}
      <CustomView style={styles.ContentContainer}>
        <View style={styles.CashBalanceHeader}>
          <View style={styles.CashBalanceTitle}>
            <CustomText style={styles.StaticText}>Total Balance</CustomText>
          </View>
          <View style={styles.CashBalanceValue}>
            <CustomText style={styles.BalanceText}>
              <CustomText style={styles.RupeeText}>{'\u20B9'}</CustomText>
              {convertNumberToCommasKLC(totalBalance, false, true)}
            </CustomText>
          </View>
        </View>
        <AddCashCardView isDepositLoading={isDepositLoading} setIsDepositLoading={setIsDepositLoading} paymentMode={paymentMode} appliedCodeError={appliedCodeError} isKycVerified={!(!kycStatus || kycRemainingSteps.kycRemainingStep)} isValidDepositAmount={isValidDepositAmount} isLimitExceeded={isLimitExceeded} isLimitExceededInitiallly={isLimitExceededInitiallly} value={value} onChangeText={onChangeText} amount={amount} goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams} amountPlaceholder={`${available - consumed > minimumDeposit ? `Amount (${'\u20B9'}${minimumDeposit}-${'\u20B9'}${convertNumberToCommasKLC(Math.min(perTxnLimit, available - consumed), false, true)})` : 'Enter Amount'}`}/>
        {banners ? <TinyCarouselReanimated items={banners} from={'CashierAddCash'} showHowToPlay={false} showLb={false} paginationStyle={styles.PaginationStyle} /> : null}
        {
          promoCards?.length ? (
            <>
              <View style={styles.SectionHeader}>
                <View style={styles.SectionHeaderTextContainer}>
                  <CustomText testID='cashier-add-cash-featured-offers-text' style={styles.SectionMainTitle}>{'Coupons & Offers'}</CustomText>
                </View>
                <CustomTouchableOpacity testID='cashier-add-cash-featured-offers-view-all' onPress={() => navigation.navigate('CashierOffers')}>
                  <View style={styles.SectionHeaderRedirectionContainer}>
                    <CustomText style={styles.SectionRedirectionText}>See All</CustomText>
                    <SectionRedirection fill={isDark ? '#FFF' : '#000'} width={20} />
                  </View>
                </CustomTouchableOpacity>
              </View>
              {/* <CustomView style={styles.OverflowVisible}> */}
              <CustomHorizontalList
                testID='cashier-add-cash-featured-offers-list'
                data={promoCards}
                renderItem={renderWelcomeCarousel}
                containerStyle={styles.FeaturedCarouselContainer}
                contentContainerStyle={styles.FeaturedOffersContainer}
                showIndicator={promoCards?.length > 1}
                // showIndicator={false}
                keyExtractor={(item, index) => (item?.code || index)}
                // pagingEnabled={true}
                ref={horizontalListRef}
                style={Device.isIOS && styles.OverflowVisible}
                // getItemLayout={(item, index) => ({ length: Device.screenWidth - 20, offset: (Device.screenWidth - 20) * index, index })}
              />
              {/* </CustomView> */}
            </>
          ) : (
            <OffersAndPromotionsCard/>
          )}
        {/* <CardView style={styles.LimitsCardView}>
          <View style={styles.FirstDetailView}>
            <CustomText style={styles.OtherGreyStaticText}>Minimum Deposit</CustomText>
            <CustomText style={styles.AmountText}>
              {'\u20B9'}
              {minimumDeposit}
            </CustomText>
          </View>

          <View style={styles.SecondDetailView}>
            <CustomText style={styles.OtherGreyStaticText}>Available Limit</CustomText>
            <CustomText style={styles.AmountText}>
              {'\u20B9'}
              {convertNumberToCommasKLC(availableLimit, false, true)}
            </CustomText>
          </View>
          <View style={styles.ThirdDetailView}>
            <CustomText style={styles.OtherGreyStaticText}>KYC Status</CustomText>
            <View style={styles.Row}>
              {kycRemainingSteps.kycRemainingStep ? (
                <CustomTouchableOpacity onPress={() => navigation.navigate('DrawerKycWrapper')} style={styles.completeKYCButton}>
                  <CustomText style={styles.completeKYCText}>COMPLETE KYC</CustomText>
                </CustomTouchableOpacity>
              ) : null}
              <CustomText style={[styles.GreenText, !!kycRemainingSteps.kycRemainingStep && { color: colors.palette.yellow00 }]}>
                {!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}
              </CustomText>
            </View>
          </View>
        </CardView> */}
        {/* <ResponsibleGamingCard/> */}
        <CustomTouchableOpacity onPress={onClickGstDeposit} style={styles.GstVideoContainer}>
          {isDark ? <GstIconDark /> : <GstIcon />}
          <CustomView style={styles.GstInfoHeadingContainer}>
            <CustomText style={styles.GstInfoHeading}>{'GST on Deposits'}</CustomText>
            <CustomText style={styles.GstInfoSubHeading}>{'Know more about GST with a video & FAQs'}</CustomText>
          </CustomView>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
          {/* <Icon name={'table-arrow-up'} size={16} color={isDark ? colors.palette.grey646 : colors.palette.greyA2} style={styles.RightIcon} /> */}
        </CustomTouchableOpacity>
        <CustomView style={styles.PaymentMethodsContainer}>
          <CustomText style={styles.PaySecurelyText}>{'PAY SECURELY USING'}</CustomText>
          {isDark ? <PaymentMethodsDark /> : <PaymentMethods />}
        </CustomView>
        <CustomImage source={images.image_cashier_footer} style={styles.FooterImage}/>
        {/* <View style={styles.PaddingBottom} /> */}
      </CustomView>
    </ScrollView>

    {
        // gstApplicableOnDeposit
        //   ?
          <DepositBottomSheet
            paymentMode={paymentMode}
            onDepositPress={() => onAddCash(false)}
            showCvv={lastPaymentMode === PaymentMethodSections.CARD && !paymentMode?.cvvLessSupport} setCvv={setCvv}
            onPayUsingPress={() => onAddCash(true)}
            netPayAmount={addCommasToNumber(parseFloat((amountYouWillGet + totalProcessingFee).toFixed(2)))}
            gstBonus={gstToBeRefunded}
            paymentMethod = {paymentMethodForBottomSheet}
            show={isValidDepositAmount && paymentMode && !appliedCodeError}
            isPaymentEnabled = {!(lastPaymentMode === PaymentMethodSections.CARD && (paymentMode?.cvvLessSupport ? false : !cvv))}
            isValidDepositAmount = {isValidDepositAmount}
            isDepositLoading={isDepositLoading}
          />
          // : <TotalAmountBottomSheet paymentMethod = {paymentMethodForBottomSheet} show={showTotalPaybleAmount} onDepositPress={handleDeposit} setBottomSpace={setBottomSpace} onInfoIconPress={onInfoIconPress}/>
      }
    </>
  )
})

export const CashierAddCash: React.FunctionComponent<LobbyAddCashScreenProps> = observer(({ route }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const [isLoading, setLoadingStatus] = useState(false)
  const [isVisible, setVisible] = useState(false)
  const [fetchingDepositLimits, setFetchingDepositLimits] = useState(false)
  const [isDepositLoading, setIsDepositLoading] = useState(false)

  const { isValidateDepositAmountLoading, paymentStatusInfo, selectedPaymentMode, kycStatus, depositLimits } = store.PaymentStore
  const { personalInformation, isUpdatingProfileDetails, kycRemainingSteps } = store.UserStore
  const { originalStore } = store.ResponsibleGamingStore.DepositLimitStore

  const { available, availableCount, typeAmount, typeCount } = depositLimits

  const isLastDepositFailed = paymentStatusInfo.paymentStatus?.toLowerCase() === 'failed'

  const userFirstNameAvailable = personalInformation.firstName && personalInformation.firstName !== 'none'
  const headerTitle = userFirstNameAvailable ? 'Deposit' : 'Enter Name'

  const {
    couponApplied = isLastDepositFailed ? paymentStatusInfo.depositCode : '',
    couponMinDeposit = isLastDepositFailed ? paymentStatusInfo.minDepositForAppliedCode : '',
    goBackRoute,
    goBackRouteParams
  } = route.params || {}

  const { depositInProcess, isDepositInitiated, onDeposit } = useDeposit()

  const amount = parseInt(route.params?.amount) || ''

  const onBackButtonPress = () => {
    if (goBackRoute) {
      if (goBackRoute === 'Cashier') {
        store.PaymentStore.updateAppliedDepositCode(null)
      }
      navigation.navigate(goBackRoute, goBackRouteParams)
    }
    if (couponApplied) {
      store.PaymentStore.updateAppliedDepositCode(null)
    }
    navigation.goBack()
  }

  useEffect(() => {
    (async () => {
      // const time = Date.now()
      setLoadingStatus(true)
      if (!personalInformation.firstName || personalInformation.firstName === 'none') {
        await store.UserStore.getProfileDetails(ScreenId, ['personal_info'])
      }
      if (!kycRemainingSteps.activeMethod) {
        await store.UserStore.getCashierRelatedData()
      }
      await store.CashierStore.getCashierData()
      await store.PaymentStore.getAddCashAmountSuggestions()
      await store.PromoCardStore.getPromoCodes(ScreenId, 'all', true)
      setLoadingStatus(false)
    })()
  }, [])

  useEffect(() => {
    if (available && (!kycRemainingSteps.kycRemainingStep && !kycStatus)) {
      fetchLatestDepositLimits()
    }
  }, [kycRemainingSteps, kycStatus])

  useEffect(() => {
    if (available && !validateDepositLimitsWithOriginalStore()) {
      fetchLatestDepositLimits()
    }
  }, [originalStore])

  useEffect(() => {
    if (couponApplied) {
      store.PaymentStore.updateAppliedDepositCode(couponApplied, couponMinDeposit)
    } else {
      store.PaymentStore.updateAppliedDepositCode(null)
    }
  }, [couponApplied])

  const fetchLatestDepositLimits = async () => {
    setFetchingDepositLimits(true)
    await store.PaymentStore.getAddCashAmountSuggestions()
    setFetchingDepositLimits(false)
  }

  const validateDepositLimitsWithOriginalStore = () => {
    if (!originalStore.limitPerTransaction.depositLimitAmount) {
      return true
    }
    const { depositLimitAmount } = originalStore[LimitToOriginalStoreType[typeAmount]]
    const { numberOfTransactions } = originalStore[LimitToOriginalStoreType[typeCount]]
    if ((depositLimitAmount && parseInt(available) !== parseInt(depositLimitAmount)) || (numberOfTransactions && parseInt(availableCount) !== parseInt(numberOfTransactions))) {
      return false
    }
    return true
  }

  const onPaymentGatewayResponse = async (juspayResponse?: any) => {
    const status = await store.PaymentStore.getCurrentPaymentStatus(juspayResponse)
    if (juspayResponse?.errorMessage === UserActions.USER_ABORTED) {
      navigation.dispatch(StackActions.pop())
    } else {
      navigation.dispatch(StackActions.popToTop())
    }
    if (![PaymentStatus.SUCCESS, PaymentStatus.FAILED, PaymentStatus.REFUND_INITIATED].includes(status)) {
      store.PaymentStore.updateRedirectionParams({ goBackRoute, goBackRouteParams })
      navigation.navigate('Home')
    } else {
      navigation.navigate('CashierPaymentStatus', { goBackRoute, goBackRouteParams })
    }
  }
  const errorListener = useCallback(async (error) => {
    Logger.log(`Payment failed with - ${selectedPaymentMode}, got response: ${error?.customError}`)
    await store.PaymentStore.clearPaymentState(false)
    await onPaymentGatewayResponse(error)
  }, [])

  const successListener = useCallback(async (response) => {
    Logger.log(`Payment success with - ${selectedPaymentMode}, got response: ${JSON.stringify(response)}`)
    store.PaymentStore.clearPaymentState(true)
    await onPaymentGatewayResponse()
  }, [])

  useEffect(() => {
    (async () => {
      try {
        const { paymentMode, customerId } = await store.PaymentStore.getPaymentStoreData()
        PaymentService.init(paymentMode, errorListener, successListener)
        await PaymentService.initSDK(customerId)
        const upiList = await PaymentService.getAvailableUpiApps()
        store.PaymentStore.updateUpiList(upiList)
      } catch (error) {
        Logger.log('Error while fetching payment store data', error)
      }
    })()
    return PaymentService.terminate()
  }, [])

  const onModalHide = () => {
    setVisible(false)
  }

  const RenderShieldInfo = () => {
    return (
      <SwipeModal
      tag={'ShieldInfoDialogue'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      // onModalClosing={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ShieldInfoModalContainer}
      enableSwipe={true}
      >
        <CustomView style={styles.ShieldInfoDetailsContainer}>
          <CustomView style={styles.Dragger} />
          <CustomView style={styles.Row}>
            <CustomView style={styles.ShieldIconContainer}>
              <ShieldIconBlue />
            </CustomView>
            <CustomView>
              <CustomText style={styles.ShieldInfoHeading}>{'Safe & Certified'}</CustomText>
              {/* <CustomText style={styles.ShieldInfoSubHeading}>{'We are the most secure poker platform'}</CustomText> */}
            </CustomView>
          </CustomView>
          <CustomView style={styles.ShieldInfoDetail}>
            <CustomView style={styles.FlexDirectionRow}>
              <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
              <CustomText style={styles.ShieldInfoDetailText}>
                <CustomText style={styles.ShieldInfoSubHeading}>{'Secured Payments: '}</CustomText>
                {`Our payment channels offer advanced security & transparency so you can enjoy easy, fast & safe payments.\n\n`}
              </CustomText>
            </CustomView>
            <CustomView style={styles.FlexDirectionRow}>
              <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
              <CustomText style={styles.ShieldInfoDetailText}>
                <CustomText style={styles.ShieldInfoSubHeading}>{`Baazi Fairplay: `}</CustomText>
                {`Certified by iTech Labs & GLI, our Random Number Generator ensures that your games are fair and unbiased.`}
              </CustomText>
            </CustomView>
          </CustomView>
          <CustomTouchableOpacity onPress={onModalHide} style={styles.OkayButton}>
            <CustomText style={styles.OkayButtonText}>{'OKAY'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </SwipeModal>
    )
  }

  const HeaderRightComponent = userFirstNameAvailable && (
    <CustomTouchableOpacity onPress={() => {
      Keyboard.dismiss()
      setVisible(true)
      trackEventCleverTap(TRACK_EVENTS.SHIELD_BUTTON_CLICKED, store.AuthStore, { source: store.NavigationState.currentRouteName || "" })
    }}>
      <ShieldIcon fill={'blue'} />
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={headerTitle} onBackButtonPress={onBackButtonPress} rightComponent={HeaderRightComponent}/>
      {
        isLoading
          ? <Loader />
          : userFirstNameAvailable
            ? <AddCashView onDeposit={onDeposit} isDepositLoading={isDepositLoading || depositInProcess} setIsDepositLoading={setIsDepositLoading} amount={amount} goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams} />
            : <UserNameInput/>
      }
      { isUpdatingProfileDetails || fetchingDepositLimits ? <LoadProgress absoluteCenter={true}/> : null}
      {RenderShieldInfo()}
      {(isDepositLoading || depositInProcess) && <CustomView style={styles.EmptyTransparentView} />}
    </View>
  )
})
