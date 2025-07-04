import React, { useCallback, useMemo, useRef, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CardView,
  CheckBox,
  CustomKeyboardAvoidingView,
  CustomSafeAreaView,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  LoadProgress,
  ProcessingFeeStrip,
  ScreenHeader,
  TotalAmountBottomSheet,
  TotalAmountBottomSheetGst
} from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { Device, getCardType, trackEventCleverTap, TRACK_EVENTS, getCardImage, debounce, addCommasToNumber } from '@utils'
import { BottomSpace, DIALOG_STATE, PaymentMethodModes, PaymentMethods, PaymentModes } from '@constants'
import { PaymentService } from '@services'

import { SVGS } from '@assets'
import { makeStyles } from './cashier-add-card.styles'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'
import { BreakupInfoModal } from '../cashier-add-cash-method/components'
const MAX_CARD_NUMBER_LENGTH = 23

const ScreenId = 'Cashier.AddCard'

const REGEX = {
  CVV: /^[0-9]{3,4}$/,
  EXPIRY_DATE: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/,
  EXPIRY_DATE_WITH_FULL_YEAR: /^(0[1-9]|1[0-2])\/?([0-9]{4})$/,
  CARD_NUMBER:
    /^(?:4[0-9]{12}(?:[0-9]{3})?|[25][1-7][0-9]{14}|6(?:011|5[0-9][0-9])[0-9]{12}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|(?:2131|1800|35\d{3})\d{11})$/
}

export interface AddCardProps {
  route?: any
}
export const CashierAddCard: React.FunctionComponent<AddCardProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { unsupportedCardTypes = [], unsupportedCardMessage = '' } = store.AppStaticConfigStore?.cashierConfig || {}

  const [showDepositBreakupModal, setShowDepositBreakupModal] = useState(false)
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCVV] = useState('')
  const cardProviderType = getCardType(cardNumber)
  const isUnsupportedCard = unsupportedCardTypes.includes(cardProviderType)
  const SVG = getCardImage(cardProviderType)
  const [saveCard, setSaveCard] = useState(true)
  const [errorMsgForCardNumber, setErrorMsgForCardNumber] = useState('')
  const [errorMsgForExpiry, setErrorMsgForExpiry] = useState('')
  const [errorMsgForCVV, setErrorMsgForCVV] = useState('')
  const { depositInProcess, onDeposit } = useDeposit()
  const [cardType, setCardType] = useState<PaymentMethodModes | ''>('')
  const [isExpandable, setIsExpandable] = useState(false)
  const [bottomSpace, setBottomSpace] = useState<BottomSpace>(BottomSpace.SheetClosed)
  const prevSixDigit = useRef('')
  const memoisedCard = useRef({})
  const enableErrorHandle = useRef(false) // needed this ref for resolving glitch in error message.
  const { amount = 0, selectedPaymentMode, appliedDepositCode, getCardInfo, gstApplicableOnDeposit, aicMembershipDepositAmount, isAicMembershipAdded, selectedAicPackage } = store.PaymentStore

  const isPayU = selectedPaymentMode === 'payu_seamless'
  const isRazorPay = selectedPaymentMode === PaymentModes.RAZORPAY
  const showProcessingFeeStrip = cardNumber.length > 6 && (cardType === PaymentMethodModes.CC || cardType === PaymentMethodModes.DC)
  const showTotalAmountBottomSheet = (cardNumber.replace(/\W/gi, '').length > 6 && cardType !== '')
  const isPaymentEnabled = (cardNumber.replace(/\W/gi, '').length > 12 && expiry.length > 4 && !errorMsgForExpiry && cvv.length > 2 && (cardType === PaymentMethodModes.CC || cardType === PaymentMethodModes.DC)) && !isUnsupportedCard
  const evaluateBottomSpace = useMemo(() => {
    switch (bottomSpace) {
      case BottomSpace.SheetClosed: return styles.BottomSpaceSheetClosed
      case BottomSpace.SheetOpenAllBreakupClosed: return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenAllBreakupClosedWithGst : styles.BottomSpaceSheetOpenAllBreakupClosed
      case BottomSpace.SheetOpenOnlyProcessingBreakupClosed: return gstApplicableOnDeposit ? styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosedWithGst : styles.BottomSpaceSheetOpenOnlyProcessingBreakupClosed
      case BottomSpace.SheetAllOpen: return gstApplicableOnDeposit ? styles.BottomSpaceSheetAllOpenWithGst : styles.BottomSpaceSheetAllOpen
      default: return styles.BottomSpaceSheetAllOpen
    }
  }, [bottomSpace, gstApplicableOnDeposit])

  const isExpiryInvalid = (expiry: string): boolean => {
    let hasError = false
    const expiryRegex = isPayU || isRazorPay ? REGEX.EXPIRY_DATE_WITH_FULL_YEAR : REGEX.EXPIRY_DATE
    if (!expiryRegex.test(expiry)) {
      hasError = true
      setErrorMsgForExpiry('Invalid expiry date')
      if (isPayU) {
        const expiryYear = expiry.split('/')[1]
        if (expiryYear && (expiryYear || '').length < 4) {
          setErrorMsgForExpiry('Invalid year')
        }
      }
    } else {
      const enteredExpiryParts = expiry.split('/')
      if (enteredExpiryParts.length !== 2) {
        hasError = true
        setErrorMsgForExpiry('Invalid expiry date')
      } else {
        const enteredMonth = Number(enteredExpiryParts?.[0])
        const enteredYear = Number(enteredExpiryParts?.[1])

        const currentYear = isRazorPay ? new Date().getFullYear() : new Date().getFullYear() % 100 // Get the last two digits of the current year
        const currentMonth = new Date().getMonth() + 1 // Get the current month (1-based index)

        const enteredMonthNotValid = (enteredMonth < 1 || enteredMonth > 12)
        const enteredYearPassed = (enteredYear < currentYear)
        const enreredMonthPassedInCurrentYear = (enteredYear === currentYear && enteredMonth < currentMonth)

        if (enteredMonthNotValid || enteredYearPassed || enreredMonthPassedInCurrentYear) {
          hasError = true
          setErrorMsgForExpiry('Invalid expiry date')
        }
      }
    }
    return hasError
  }
  const onSubmit = async () => {
    Keyboard.dismiss()
    const cardNo = cardNumber.replace(/\W/gi, '')
    let hasError: boolean
    hasError = isExpiryInvalid(expiry)
    enableErrorHandle.current = false

    if (!REGEX.CVV.test(cvv)) {
      hasError = true
      setErrorMsgForCVV('Invalid CVV')
    }
    if (cardNo.length < 13) {
      hasError = true
      setErrorMsgForCardNumber('Invalid card number')
    }
    if (!hasError) {
      if (isPayU || isRazorPay) {
        const card = {
          cardNo: String(cardNo),
          expiryDate: expiry,
          cvv: String(cvv),
          paymentOptionId: ''
        }
        store.PaymentStore.addNewCard(card)
      }
      store.PaymentStore.updateSelectedPaymentMethod('card')
      trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
        clicked_item_text: 'PROCEED',
        selected_amount: amount + (isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0),
        payment_method: PaymentMethods.CARD,
        deposit_code: appliedDepositCode || ''
      })
      await onDeposit(
        cardType,
        async (clientAuthToken, orderId) => await PaymentService.addNewCard(orderId, clientAuthToken, String(cvv), String(cardNo), expiry, saveCard)
      )
    }
  }

  const enableExpand = () => setIsExpandable(true)
  const disableExpand = () => setIsExpandable(false)

  const setFormattedExpiry = (text) => {
    const length = text.length
    const [month = 0, year = 0] = text.split('/')
    const isInvalidSlash = length < 2 && text.includes('/')
    if (/^\d*$/.test(month) && /^\d*$/.test(year) && text.split('/').length <= 2 && !isInvalidSlash) {
      if (length === 1 && +text > 1) {
        setExpiry(`0${text}/`)
      } else if (length === 2) {
        if (+text > 12 || +text < 1) {
          return null
        } else if (expiry.includes('/') && !text.includes('/')) {
          setExpiry(text)
        } else {
          if (+month < 10 && text.includes('/')) {
            setExpiry(`0${text}`)
          } else {
            setExpiry(`${text}/`)
          }
        }
      } else if (length === 3 && !text.includes('/')) {
        const textArray = text.split('')
        textArray.splice(2, 0, '/')
        setExpiry(textArray.join(''))
      } else {
        setExpiry(text)
        if (text.length > 4) {
          const hasExpiryError = isExpiryInvalid(text)
          if (hasExpiryError) { enableErrorHandle.current = false }
        }
      }
    }
  }

  const getFormattedCardNo = (cardNo) => {
    cardNo = String(cardNo)
    cardNo = cardNo.replace(/\W/gi, '')
    return cardNo.replace(/(.{4})/g, '$1 ').trim()
  }

  const setCardTypeWithType = (type) => {
    if (type) {
      if (type === 'unknown') {
        setCardType(type)
        setErrorMsgForCardNumber('Invalid card number')
      }
      if (type === PaymentMethodModes.CC || type === PaymentMethodModes.DC) {
        setErrorMsgForCardNumber('')
        setCardType(type)
      }
    } else {
      setErrorMsgForCardNumber('Invalid card number')
    }
  }

  const debounceAndSetCardType = debounce(async (text) => {
    const type: PaymentMethodModes.CC | PaymentMethodModes.DC | 'unknown' | undefined = await getCardInfo(Number(text.replaceAll(' ', '')))
    setCardTypeWithType(type)
    if (type === PaymentMethodModes.CC || type === PaymentMethodModes.DC) {
      memoisedCard.current[text] = type
    } else {
      memoisedCard.current[text] = 'unknown'
    }
  }, 2000)

  const handleCardNumberTextChange = (text) => {
    if (/^[\d ]*$/.test(text)) {
      setCardNumber(getFormattedCardNo(text))
      const trimmed = text.replaceAll(' ', '')
      if (trimmed.length === 6) {
        prevSixDigit.current = trimmed
        if (memoisedCard.current[text]) {
          setCardTypeWithType(memoisedCard.current[text])
        } else {
          debounceAndSetCardType(text)
        }
      } else if (trimmed.length < 6) {
        setCardType('')
      }
    }
    memoisedCard.current[text?.slice(0, 7)] !== 'unknown' && setErrorMsgForCardNumber('')
  }

  const handleExpiryTextChanges = (text) => {
    setFormattedExpiry(text)
    if (enableErrorHandle.current) { setErrorMsgForExpiry('') }
    enableErrorHandle.current = true
  }
  const handleCVVChanges = (text) => {
    if (/^\d*$/.test(text)) {
      setCVV(text)
    }
    setErrorMsgForCVV('')
  }

  const openCvvInfoDialog = () => {
    store.ToasterStore.showDialog({
      id: ScreenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.cvvInfoHeader',
      message: 'accountApi.cvvInfoMessage'
    })
  }

  const renderCardImage = useCallback(() => {
    if (cardNumber.length >= 4) {
      return (
        <View style={styles.CardImageContainer}>
          <SVG style={styles.MasterCardImage} />
        </View>
      )
    }
    return null
  }, [SVG, isDark, cardNumber])

  const onInfoIconPress = () => {
    Keyboard.dismiss()
    setShowDepositBreakupModal(true)
  }
  const onBreakupModalHide = () => {
    setShowDepositBreakupModal(false)
  }
  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <CustomKeyboardAvoidingView style={styles.KeyAvoidingContainer} behavior="padding">
        <ScreenHeader title={'Add Card'} />
        {depositInProcess && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
        <View style={styles.HeaderContainer}>
          <CustomText style={styles.HeaderText}>Amount to be added</CustomText>
          <View style={styles.FlexGap} />
          <CustomText style={styles.HeaderPaymentText}>₹{ addCommasToNumber(amount + aicMembershipDepositAmount)}</CustomText>
        </View>
        <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps='handled'>
          <CardView style={styles.Form}>
            <BetterInput
              placeholder={'Enter Card Number'}
              keyboardType={'number-pad'}
              maxLength={MAX_CARD_NUMBER_LENGTH}
              returnKeyType={'done'}
              placeholderStyle={styles.BetterPlaceholderStyle}
              containerStyle={styles.BetterContainer}
              style={styles.BetterInputStyle}
              isUnderline={false}
              allowSpacedValue={true}
              value={cardNumber}
              autoFocus={true}
              onFocus={disableExpand}
              onBlur={enableExpand}
              onChangeText={handleCardNumberTextChange}
              contextMenuHidden={true}
              rightIcon={renderCardImage}
              autoComplete={'new-password'}
              textContentType={'none'}
            />
            {errorMsgForCardNumber || isUnsupportedCard
              ? (
                <CustomText numberOfLines={2} style={styles.ErrorText}>
                  {isUnsupportedCard ? unsupportedCardMessage : errorMsgForCardNumber}
                </CustomText>
              )
              : null}
            <View style={styles.CVVContainer}>
              <View style={styles.ExpiryInputContainer}>
                <BetterInput
                  placeholder={`Expiry (MM/${isPayU || isRazorPay ? 'YYYY' : 'YY'})`}
                  placeholderStyle={styles.BetterPlaceholderStyle}
                  containerStyle={[styles.BetterContainer, styles.ExpiryContainer]}
                  style={styles.BetterInputStyle}
                  isUnderline={false}
                  keyboardType={'number-pad'}
                  value={expiry}
                  returnKeyType={'next'}
                  autoFocus={false}
                  onFocus={disableExpand}
                  onBlur={enableExpand}
                  maxLength={isPayU || isRazorPay ? 7 : 5}
                  onChangeText={handleExpiryTextChanges}
                  contextMenuHidden={true}
                  autoComplete={'new-password'}
                  textContentType={'none'}
                />
                {errorMsgForExpiry
                  ? (
                    <CustomText numberOfLines={1} style={styles.ErrorText}>
                      {errorMsgForExpiry}
                    </CustomText>
                  )
                  : null}
              </View>
              <View style={styles.CVVInputContainer}>
                <BetterInput
                  placeholder={'CVV'}
                  placeholderStyle={styles.BetterPlaceholderStyle}
                  containerStyle={[styles.BetterContainer, styles.CvvBetterContainer]}
                  style={styles.BetterInputStyle}
                  isUnderline={false}
                  keyboardType={'number-pad'}
                  value={cvv}
                  returnKeyType={'done'}
                  secureTextEntry={true}
                  rightIcon={
                    <CustomTouchableOpacity onPress={openCvvInfoDialog}>
                      <SVGS.InfoIcon height={14} width={14} />
                    </CustomTouchableOpacity>
                  }
                  onChangeText={handleCVVChanges}
                  autoFocus={false}
                  onFocus={disableExpand}
                  onBlur={enableExpand}
                  maxLength={4}
                  contextMenuHidden={true}
                  autoComplete={'new-password'}
                  textContentType={'none'}
                />
                {errorMsgForCVV
                  ? (
                    <CustomText numberOfLines={1} style={styles.ErrorText}>
                      {errorMsgForCVV}
                    </CustomText>
                  )
                  : null}
                <CustomText style={styles.CVVSecureText}>Your CVV will not be saved</CustomText>
              </View>
            </View>
            {!isPayU && (
              <CheckBox
                title={'Securely save card as per RBI guidelines'}
                textStyle={styles.CheckBoxText}
                checkedIcon={<Icon name={'checkbox-checked'} size={18} color={colors.palette.green22} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={18} color={colors.palette.green22} />}
                checkedColor={colors.palette.green22}
                uncheckedColor={colors.palette.green22}
                checked={saveCard}
                containerStyle={styles.CheckBoxContainerStyle}
                onPress={() => {
                  setSaveCard(!saveCard)
                }}
              />
            )}
            {showProcessingFeeStrip
              ? (
                <ProcessingFeeStrip containerStyle={styles.StripContainer} cashMethod={cardType} onInfoIconPress={onInfoIconPress} />
              )
              : null}
          </CardView>
          <View style={evaluateBottomSpace} />
        </ScrollView>
        <View style={styles.BottomSheetContianer}>
          {
            gstApplicableOnDeposit
              ? <TotalAmountBottomSheetGst isExpandable={isExpandable} paymentMethod={cardType as PaymentMethodModes} onDepositPress={onSubmit} show={showTotalAmountBottomSheet} setBottomSpace={setBottomSpace} isPaymentEnabled={isPaymentEnabled} onInfoIconPress={onInfoIconPress}/>
              : <TotalAmountBottomSheet isExpandable={isExpandable} paymentMethod={cardType as PaymentMethodModes} onDepositPress={onSubmit} show={showTotalAmountBottomSheet} setBottomSpace={setBottomSpace} isPaymentEnabled={isPaymentEnabled} onInfoIconPress={onInfoIconPress}/>
          }
        </View>
        <BreakupInfoModal isVisible={showDepositBreakupModal} onHide={onBreakupModalHide} />
      </CustomKeyboardAvoidingView>
    </CustomSafeAreaView>
  )
})
