import React, { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { BetterInput, CardView, CustomSafeAreaView, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, Device } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { styles } from '../cashier-add-card/cashier-add-card.styles'

export interface AddUpiProps {
  route?: any
}

const ScreenId = 'Cashier.AddUpi'

export const CashierAddUpi: React.FunctionComponent<AddUpiProps> = observer((props) => {
  const { onDeposit = () => {} } = props.route?.params || {}
  const rootStore = useStores()
  const navigation = useNavigation()
  const [vpa, setVpa] = useState('')
  const [errorMsgForVPA, setErrorMsgForVPA] = useState('')
  const {
    amount,
    addNewUpi,
    updateNewUpiStatus,
    updateSelectedPaymentMethod,
    depositCash,
    isDepositingCash,
    setSelectedUpiApp
  } = rootStore.PaymentStore

  const paymentThroughUpi = () => {
    updateNewUpiStatus(true)
    updateSelectedPaymentMethod('upi')
    setSelectedUpiApp({})
    onDeposit()
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    if (/^[\w.-]+@[\w.-]+$/.test(vpa)) {
      addNewUpi(vpa)
      // updateNewUpiStatus(true)
      // navigation.goBack()
      paymentThroughUpi()
    } else {
      setErrorMsgForVPA('Invalid UPI ID!')
    }
  }

  const handleUpiTextChange = (text) => {
    errorMsgForVPA && setErrorMsgForVPA('')
    setVpa(text)
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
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
      <ScrollView style={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
        <CardView style={styles.Form}>
          <BetterInput
            placeholder={'Enter UPI ID'}
            keyboardType={'email-address'}
            returnKeyType={'done'}
            descriptiveText=""
            isError={errorMsgForVPA}
            errorText={errorMsgForVPA}
            value={vpa}
            autoFocus={true}
            onChangeText={handleUpiTextChange}
          />
          <TouchableOpacity style={styles.Button} onPress={onSubmit}>
            <Text style={styles.ButtonText}>PROCEED</Text>
          </TouchableOpacity>
        </CardView>
      </ScrollView>
    </CustomSafeAreaView>
  )
})
