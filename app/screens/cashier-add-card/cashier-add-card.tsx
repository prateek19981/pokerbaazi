import React, { useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CardView,
  CheckBox,
  CustomSafeAreaView,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, Device, getCardType, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { DIALOG_STATE, PaymentMethods, PaymentModes } from '@constants'
import { PaymentService } from '@services'

import InfoIcon from './assets/info.svg'
import Lock from './assets/lock.svg'

import { makeStyles } from './cashier-add-card.styles'
import { useDeposit } from '../cashier-add-cash-method/deposit-hook'
import { AMEX, DINERS, DISCOVER, JCB, MAESTRO, MASTER, RUPAY, VISA } from '../cashier-add-cash-method/assets/cards'

const MAX_CARD_NUMBER_LENGTH = 23

const ScreenId = 'Cashier.AddCard'

const REGEX = {
  CVV: /^[0-9]{3,4}$/,
  EXPIRY_DATE: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/,
  EXPIRY_DATE_WITH_FULL_YEAR: /^(0[1-9]|1[0-2])\/?([0-9]{4})$/,
  CARD_NUMBER:
    /^(?:4[0-9]{12}(?:[0-9]{3})?|[25][1-7][0-9]{14}|6(?:011|5[0-9][0-9])[0-9]{12}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|(?:2131|1800|35\d{3})\d{11})$/,
}

const cardTypeImage = (type) => {
  switch (type) {
    case 'VISA':
      return VISA
    case 'MASTERCARD':
      return MASTER
    case 'AMERICAN-EXPRESS':
      return AMEX
    case 'DISCOVER':
      return DISCOVER
    case 'JCB':
      return JCB
    case 'MAESTRO':
      return MAESTRO
    case 'RUPAY':
      return RUPAY
    case 'DINERS':
      return DINERS
    default:
      return MAESTRO
  }
}

export interface AddCardProps {
  route?: any
}

export const CashierAddCard: React.FunctionComponent<AddCardProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCVV] = useState('')
  let SVG = cardTypeImage(getCardType(cardNumber))
  const [saveCard, setSaveCard] = useState(true)
  const [errorMsgForCardNumber, setErrorMsgForCardNumber] = useState('')
  const [errorMsgForExpiry, setErrorMsgForExpiry] = useState('')
  const [errorMsgForCVV, setErrorMsgForCVV] = useState('')
  const { depositInProcess, onDeposit } = useDeposit()

  const { amount, selectedPaymentMode, appliedDepositCode } = store.PaymentStore

  const isPayU = selectedPaymentMode === 'payu_seamless'
  const isRazorPay = selectedPaymentMode === PaymentModes.RAZORPAY

  const onSubmit = async () => {
    Keyboard.dismiss()
    const cardNo = cardNumber.replace(/\W/gi, '')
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
    }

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
          name: String(cardName),
          cvv: String(cvv),
          paymentOptionId: '',
        }
        store.PaymentStore.addNewCard(card)
      }
      store.PaymentStore.updateSelectedPaymentMethod('card')
      trackCustomEventFirebase(TRACK_EVENTS.PAYMENT_MODE_SELECTED, store.AuthStore, {
        clicked_item_text: 'PROCEED',
        selected_amount: amount,
        payment_method: PaymentMethods.CARD,
        deposit_code: appliedDepositCode || '',
      })
      await onDeposit(async (clientAuthToken, orderId) => {
        return await PaymentService.addNewCard(orderId, clientAuthToken, String(cvv), String(cardNo), expiry, saveCard, String(cardName))
      })
    }
  }

  const setFormattedExpiry = (text) => {
    const length = text.length
    const [month = 0, year = 0] = text.split('/')
    const isInvalidSlash = length < 2 && text.includes('/')
    if (/^\d*$/.test(month) && /^\d*$/.test(year) && text.split('/').length <= 2 && !isInvalidSlash) {
      if (length === 1 && +text > 1) {
        setExpiry(`0${text}/`)
      } else if (length === 2) {
        if (+text > 12) {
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
      }
    }
  }

  const getFormattedCardNo = (cardNo) => {
    cardNo = String(cardNo)
    cardNo = cardNo.replace(/\W/gi, '')
    return cardNo.replace(/(.{4})/g, '$1 ').trim()
  }

  const handleCardNumberTextChange = (text) => {
    if (/^[\d ]*$/.test(text)) {
      setCardNumber(getFormattedCardNo(text))
    }
    if (text.length === 4) {
      const typeOfCard = getCardType(cardNumber)
      SVG = cardTypeImage(typeOfCard)
    }
    setErrorMsgForCardNumber('')
  }
  const handleExpiryTextChanges = (text) => {
    setFormattedExpiry(text)
    setErrorMsgForExpiry('')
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
      message: 'accountApi.cvvInfoMessage',
    })
  }

  const renderCardImage = () => {
    if (cardNumber.length >= 4) {
      return (
        <View style={styles.CardImageContainer}>
          <SVG style={styles.MasterCardImage} />
        </View>
      )
    }
    return null
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Add Card'} />
      {depositInProcess && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
      <View style={styles.AddAmountContainer}>
        <CustomText style={styles.AddAmountText}>Amount to be added</CustomText>
        <CustomText style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, true)}</CustomText>
      </View>
      <ScrollView style={styles.ContentContainer}>
        <CardView style={styles.Form}>
          <BetterInput
            placeholder={'Name on card'}
            returnKeyType={'done'}
            descriptiveText="Enter your name on credit/debit card"
            allowSpacedValue
            value={cardName}
            autoFocus={true}
            onChangeText={(text) => setCardName(text)}
            contextMenuHidden={true}
          />
          <BetterInput
            placeholder={'Card Number'}
            keyboardType={'number-pad'}
            maxLength={MAX_CARD_NUMBER_LENGTH}
            returnKeyType={'done'}
            descriptiveText="Enter your credit/debit card number"
            isError={errorMsgForCardNumber}
            errorText={errorMsgForCardNumber}
            allowSpacedValue={true}
            value={cardNumber}
            autoFocus={true}
            onChangeText={handleCardNumberTextChange}
            contextMenuHidden={true}
            rightIcon={renderCardImage}
          />
          <View style={styles.CVVContainer}>
            <View style={styles.ExpiryInputContainer}>
              <BetterInput
                placeholder={'Expiry'}
                placeholderStyle={styles.PlaceholderStyle}
                keyboardType={'numbers-and-punctuation'}
                value={expiry}
                returnKeyType={'next'}
                descriptiveText={`MM/${isPayU || isRazorPay ? 'YYYY' : 'YY'}`}
                isError={errorMsgForExpiry}
                errorText={errorMsgForExpiry}
                autoFocus={false}
                maxLength={isPayU || isRazorPay ? 7 : 5}
                onChangeText={handleExpiryTextChanges}
                contextMenuHidden={true}
              />
            </View>
            <View style={styles.CVVInputContainer}>
              <BetterInput
                placeholder={'CVV'}
                placeholderStyle={styles.PlaceholderStyle}
                keyboardType={'number-pad'}
                value={cvv}
                returnKeyType={'done'}
                isError={errorMsgForCVV}
                secureTextEntry={true}
                rightIcon={
                  <CustomTouchableOpacity onPress={openCvvInfoDialog}>
                    <InfoIcon height={14} width={14} />
                  </CustomTouchableOpacity>
                }
                errorText={errorMsgForCVV}
                onChangeText={handleCVVChanges}
                autoFocus={false}
                maxLength={4}
                contextMenuHidden={true}
              />
            </View>
          </View>
          <View style={styles.CVVSecureTextContainer}>
            <Lock height={18} width={18} />
            <CustomText style={styles.CVVSecureText}>Your CVV will not be saved</CustomText>
          </View>
          {!isPayU && (
            <CheckBox
              title={'Save this card for faster payments'}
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
          <CustomTouchableOpacity style={styles.Button} onPress={onSubmit}>
            <CustomText style={styles.ButtonText}>PROCEED</CustomText>
          </CustomTouchableOpacity>
        </CardView>
      </ScrollView>
    </CustomSafeAreaView>
  )
})
