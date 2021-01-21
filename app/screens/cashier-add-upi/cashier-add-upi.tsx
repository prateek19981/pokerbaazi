import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { BetterInput, CardView, LoadProgress, ScreenHeader, useToaster } from '@components'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, fonts, Icon } from '@theme'
import Lock from './assets/lock.svg'
import InfoIcon from './assets/info.svg'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { types } from 'mobx-state-tree'
import { styles } from '../cashier-add-card/cashier-add-card.styles'

export interface AddUpiProps {}

const ScreenId = 'Cashier.AddUpi'

export const CashierAddUpi: React.FunctionComponent<AddUpiProps> = observer((props) => {
  const rootStore = useStores()
  const navigation = useNavigation()
  const [vpa, setVpa] = useState('')
  const [errorMsgForVPA, setErrorMsgForVPA] = useState('')
  useToaster(ScreenId, rootStore.PaymentStore)
  const {
    amount,
    addNewUpi,
    updateNewUpiStatus,
    updateSelectedPaymentMethod,
    depositCash,
    isDepositingCash
  } = rootStore.PaymentStore

  const paymentThroughUpi = () => {
    updateNewUpiStatus(true)
    updateSelectedPaymentMethod('upi')
    depositCash(ScreenId)
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    if (/^[\w.-]+@[\w.-]+$/.test(vpa)) {
      addNewUpi(vpa)
      // updateNewUpiStatus(true)
      // navigation.goBack()
      paymentThroughUpi()
    } else {
      setErrorMsgForVPA('Invalid VPA!')
    }
  }

  const handleUpiTextChange = (text) => {
    errorMsgForVPA && setErrorMsgForVPA('')
    setVpa(text)
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Add UPI'} />
      {isDepositingCash && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      )}
      <View style={styles.AddAmountContainer}>
        <Text style={styles.AddAmountText}>Amount to be added</Text>
        <Text style={styles.AddAmountValue}>₹{convertNumberToCommasKLC(amount, true)}</Text>
      </View>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <BetterInput
              placeholder={'Enter VPA'}
              keyboardType={'email-address'}
              returnKeyType={'done'}
              descriptiveText="VPA details will be saved securely"
              isError={errorMsgForVPA}
              errorText={errorMsgForVPA}
              value={vpa}
              autoFocus={true}
              onChangeText={handleUpiTextChange}
            />
            <TouchableOpacity style={styles.Button} onPress={onSubmit}>
              <Text style={styles.ButtonText}>SAVE UPI & PROCEED</Text>
            </TouchableOpacity>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
