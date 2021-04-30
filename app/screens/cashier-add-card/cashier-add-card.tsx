import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { styles } from './cashier-add-card.styles'
import { BetterInput, CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import Lock from './assets/lock.svg'
import InfoIcon from './assets/info.svg'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { types } from 'mobx-state-tree'
import { DialogStateEnum } from '../../models/constants'
import { CheckBox } from 'react-native-elements'

const ACTIVE_BUTTON_OPACITY = 0.6
const MAX_CARD_NUMBER_LENGTH = 23

const ScreenId = 'Cashier.AddCard'

const REGEX = {
  CVV: /^[0-9]{3,4}$/,
  EXPITY_DATE: /^(0[1-9]|1[0-2])\/?([0-9]{2})$/,
  EXPITY_DATE_WITH_FULL_YEAR: /^(0[1-9]|1[0-2])\/?([0-9]{4})$/,
  CARD_NUMBER: /^(?:4[0-9]{12}(?:[0-9]{3})?|[25][1-7][0-9]{14}|6(?:011|5[0-9][0-9])[0-9]{12}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|(?:2131|1800|35\d{3})\d{11})$/
}

export interface AddCardProps {}

export const CashierAddCard: React.FunctionComponent<AddCardProps> = observer((props) => {
  const rootStore = useStores()
  const navigation = useNavigation()
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCVV] = useState('')
  const [errorMsgForCardNumber, setErrorMsgForCardNumber] = useState('')
  const [errorMsgForExpiry, setErrorMsgForExpiry] = useState('')
  const [errorMsgForCVV, setErrorMsgForCVV] = useState('')
  const {
    addNewCard,
    updateNewCardStatus,
    updateSelectedCardCVV,
    amount,
    showDialog,
    updateSelectedPaymentMethod,
    depositCash,
    isDepositingCash,
    selectedPaymentMode,
    setSaveCard,
    saveCard,
  } = rootStore.PaymentStore

  const paymentThroughCard = () => {
    updateNewCardStatus(true)
    updateSelectedPaymentMethod('card')
    depositCash(ScreenId)
  }

  useToaster(ScreenId, rootStore.PaymentStore)

  const onSubmit = async () => {
    Keyboard.dismiss()
    const cardNo = cardNumber.replace(/\W/gi, '')
    let hasError = false
    const expiryRegex = selectedPaymentMode !== 'juspay' ? REGEX.EXPITY_DATE_WITH_FULL_YEAR : REGEX.EXPITY_DATE
    if (!expiryRegex.test(expiry)) {
      hasError = true
      setErrorMsgForExpiry('Invalid expiry date')
      if (selectedPaymentMode !== 'juspay') {
        const [expiryMonth, expiryYear] = expiry.split('/')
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
      const card = {
        cardNo: String(cardNo),
        expiryDate: expiry,
        paymentOptionId: '6535',
        name: 'temp',
        cvv: String(cvv)
      }
      addNewCard(card)
      updateSelectedCardCVV(card.cvv)
      paymentThroughCard()
    }
  }

  const setFormatedExpiry = (text) => {
    const length = text.length
    const [month = 0, year = 0] = text.split('/')
    const isInvalidSlash = (length < 2 && text.includes('/'))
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
        const textArray = text.split("")
        textArray.splice(2, 0, '/')
        setExpiry(textArray.join(""))
      } else {
        setExpiry(text)
      }
    }
  }

  const getFormatedCardNo = (cardNo) => {
    cardNo = String(cardNo)
    cardNo = cardNo.replace(/\W/gi, '')
    return cardNo.replace(/(.{4})/g, '$1 ').trim()
  }

  const handleCardNumberTextChange = (text) => {
    if (/^[\d ]*$/.test(text)) {
      setCardNumber(getFormatedCardNo(text))
    }
    setErrorMsgForCardNumber('')
  }
  const handleExpiryTextChanges = (text) => {
    setFormatedExpiry(text)
    setErrorMsgForExpiry('')
  }
  const handleCVVChanges = (text) => {
    if (/^\d*$/.test(text)) {
      setCVV(text)
    }
    setErrorMsgForCVV('')
  }

  const openCvvInfoDialog = () => {
    showDialog(
      ScreenId,
      DialogStateEnum.NONE,
      'accountApi.cvvInfoHeader',
      'accountApi.cvvInfoMessage'
    )
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Add Card'} />
      {isDepositingCash && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      )}
      <View style={styles.AddAmountContainer}>
        <Text style={styles.AddAmountText}>Amount to be added</Text>
        <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, true)}</Text>
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardView}
      >
        <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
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
            />
            <View style={styles.CVVContainer}>
              <View style={styles.ExpiryInputContainer}>
                <BetterInput
                  placeholder={'Expiry'}
                  placeholderStyle={styles.PlaceholderStyle}
                  keyboardType={'numbers-and-punctuation'}
                  value={expiry}
                  returnKeyType={'next'}
                  descriptiveText={`MM/${selectedPaymentMode === 'juspay' ? 'YY' : 'YYYY'}`}
                  isError={errorMsgForExpiry}
                  errorText={errorMsgForExpiry}
                  autoFocus={false}
                  maxLength={selectedPaymentMode !== 'juspay' ? 7 : 5}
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
                    <TouchableOpacity onPress={openCvvInfoDialog}>
                      <InfoIcon height={14} width={14}/>
                    </TouchableOpacity>
                  }
                  errorText={errorMsgForCVV}
                  onChangeText={handleCVVChanges}
                  autoFocus={false}
                  maxLength={4}
                  contextMenuHidden={true}
                />
              </View>
            </View>
            <View style={styles.CVVSecureTextConteiner}>
              <Lock height={18} width={18}/>
              <Text style={styles.CVVSecureText}>
                Your CVV will not be saved
              </Text>
            </View>
            {selectedPaymentMode === 'juspay' && (
              <CheckBox
                title={'Save this card for faster payments'}
                textStyle={styles.CheckBoxText}
                checkedIcon={<Icon name={'checkbox-checked'} size={18} color={colors.palette.green22} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={18} color={colors.palette.green22} />}
                checkedColor={colors.palette.green22}
                uncheckedColor={colors.palette.green22}
                checked={saveCard}
                containerStyle={styles.CheckBoxContainerStyle}
                onPress={() => { setSaveCard(!saveCard) }}
              />
            )}
            <TouchableOpacity
              activeOpacity={ACTIVE_BUTTON_OPACITY}
              style={styles.Button}
              onPress={onSubmit}
            >
              <Text style={styles.ButtonText}>PROCEED</Text>
            </TouchableOpacity>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
