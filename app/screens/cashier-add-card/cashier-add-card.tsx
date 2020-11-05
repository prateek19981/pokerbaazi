import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { styles } from './cashier-add-card.styles'
import { BetterInput, CardView, ScreenHeader } from '@components'
import { Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import Lock from './assets/lock.svg'
import InfoIcon from './assets/info.svg'

const ACTIVE_BUTTON_OPACITY = 0.6
const MAX_CARD_NUMBER_LENGTH = 16

export interface AddCardProps {
  route
}

export const CashierAddCard: React.FunctionComponent<AddCardProps> = ({ route }) => {
  const navigation = useNavigation()
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCVV] = useState('')
  const [errorMsgForCardNumber, setErrorMsgForCardNumber] = useState('')
  const [errorMsgForExpiry, setErrorMsgForExpiry] = useState('')
  const [errorMsgForCVV, setErrorMsgForCVV] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
  }
  const handleCardNumberTextChange = (text) => {
    if (/^\d*$/.test(text)) {
      setCardNumber(text)
    }
    setErrorMsgForCardNumber('')
  }
  const handleExpiryTextChanges = (text) => {
    setExpiry(text)
    setErrorMsgForExpiry('')
  }
  const handleCVVChanges = (text) => {
    setCVV(text)
    setErrorMsgForCVV('')
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Add Card'} />
      <View style={styles.AddAmountContainer}>
        <Text style={styles.AddAmountText}>Amount to be added</Text>
        <Text style={styles.AddAmountValue}>₹1,500</Text>
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardView}
      >
        <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <BetterInput
              placeholder={'Card Number'}
              keyboardType={'numbers-and-punctuation'}
              maxLength={MAX_CARD_NUMBER_LENGTH}
              returnKeyType={'done'}
              descriptiveText="Enter your credit/debit card number"
              isError={errorMsgForCardNumber}
              errorText={errorMsgForCardNumber}
              value={cardNumber}
              autoFocus={true}
              onChangeText={handleCardNumberTextChange}
            />
            <View style={styles.CVVContainer}>
              <View style={styles.ExpiryInputContainer}>
                <BetterInput
                  placeholder={'Expiry'}
                  placeholderStyle={styles.PlaceholderStyle}
                  keyboardType={'numbers-and-punctuation'}
                  value={expiry}
                  returnKeyType={'next'}
                  descriptiveText="MM/YY"
                  isError={errorMsgForExpiry}
                  errorText={errorMsgForExpiry}
                  autoFocus={false}
                  onChangeText={handleExpiryTextChanges}
                />
              </View>
              <View style={styles.CVVInputContainer}>
                <BetterInput
                  placeholder={'CVV'}
                  placeholderStyle={styles.PlaceholderStyle}
                  keyboardType={'numbers-and-punctuation'}
                  value={cvv}
                  returnKeyType={'done'}
                  isError={errorMsgForCVV}
                  rightIcon={<InfoIcon height={14} width={14}/>}
                  errorText={errorMsgForCVV}
                  onChangeText={handleCVVChanges}
                  autoFocus={false}
                />
              </View>
            </View>
            <View style={styles.CVVSecureTextConteiner}>
              <Lock height={16} width={16}/>
              <Text style={styles.CVVSecureText}>
                Your CVV will not be saved
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={ACTIVE_BUTTON_OPACITY}
              style={styles.Button}
              onPress={() => {
                navigation.goBack()
                Keyboard.dismiss()
              }}
            >
              <Text style={styles.ButtonText}>SAVE CARD & PROCEED</Text>
            </TouchableOpacity>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
