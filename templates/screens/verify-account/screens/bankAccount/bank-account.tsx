import * as React from 'react'
import { useRef, useState } from 'react'

import {
  InteractionManager,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { useFocusEffect } from '@react-navigation/native'

import { CardView, InputComponent } from '../../../../components'
import styles from './bank-account-styles'
import BankCard from './assets/bank-card.svg'
import VerifiedSign from './assets/verified-sign.svg'

export interface BankAccountScreenProps {
}

export const BankAccount: React.FunctionComponent<BankAccountScreenProps> = (props => {
  const [accountNumber, setAccountNumber] = useState('')
  const [ifscNumber, setIfscNumber] = useState('')
  const [bankName, setBankName] = useState('')
  const accountNumberRef = useRef(null)
  const ifscNumberRef = useRef(null)
  const bankNameRef = useRef(null)
  const [bankAccount, setBankAccount] = useState(false)

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        accountNumberRef.current && accountNumberRef.current.focus()
      })

      return () => task.cancel()
    }, []),
  )

  let content = (
    <CardView style={styles.Form}>
      <View style={styles.CardTextContainer}>
        <BankCard/>
        <Text style={styles.AccountDetails}>Enter your Bank Account Details</Text>
      </View>
      <View style={styles.InputContainer}>
        <InputComponent
          placeholder={'Account Number'}
          value={accountNumber}
          returnKeyType={'next'}
          customContainerStyle={styles.LoginPosition}
          onChangeText={text => {
            setAccountNumber(text)
          }}
          reference={accountNumberRef}
          onSubmitEditing={() => ifscNumberRef.current.focus()}
        />

        <InputComponent
          placeholder={'IFSC Number'}
          value={ifscNumber}
          returnKeyType={'next'}
          customContainerStyle={styles.LoginPosition}
          onChangeText={text => {
            setIfscNumber(text)
          }}
          reference={ifscNumberRef}
          onSubmitEditing={() => bankNameRef.current.focus()}
        />
        <InputComponent
          placeholder={'Bank Name'}
          value={bankName}
          returnKeyType={'next'}
          customContainerStyle={styles.LoginPosition}
          onChangeText={text => {
            setBankName(text)
          }}
          reference={bankNameRef}
          onSubmitEditing={() => Keyboard.dismiss()}
        />
      </View>
      <TouchableOpacity
        onPress={() => {
        }}
        style={styles.SubmitButtonContainer}
        activeOpacity={0.6}
      >
        <Text style={styles.SubmitText}>SUBMIT</Text>
      </TouchableOpacity>
    </CardView>
  )

  if (bankAccount) {
    content = (
      <>
        <View style={styles.VerifiedBankContainer}>
          <View style={styles.VerifyCardTextContainer}>
            <View style={styles.VerifyCardTextView}>
              <BankCard/>
              <Text style={styles.AccountDetails}>Bank Account Details</Text>
            </View>
            <VerifiedSign/>
          </View>

          <View style={styles.BankAccountDetailsContainer}>
            <View>
              <Text style={styles.BankAccountDetailsTextOne}>Account Number</Text>
              <Text style={styles.BankAccountDetailsTextTwo}>1561017043123</Text>
            </View>
            <View style={styles.IfscView}>
              <Text style={styles.BankAccountDetailsTextOne}>IFSC</Text>
              <Text style={styles.BankAccountDetailsTextTwo}>ICIC0001651</Text>
            </View>
            <View style={styles.BankNameView}>
              <Text style={styles.BankAccountDetailsTextOne}>Bank Name</Text>
              <Text style={styles.BankAccountDetailsTextTwo}>ICICI</Text>
            </View>
          </View>
        </View>

        <View style={styles.NoteContainer}>
          <View style={styles.NoteView}>
            <Text style={styles.NoteText}>Note:</Text>
            <Text style={styles.NoteContentText}>
              To change your bank details, kindly send in your new
            </Text>
          </View>
          <Text style={styles.NoteContentText}>
            bank details along with the cancelled cheque/passbook copy to
          </Text>
          <Text style={styles.NoteContentText}>cashier@pokerbaazi.com</Text>
        </View>
      </>
    )
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={120}
      style={styles.Flex}
    >
      <ScrollView contentContainerStyle={styles.ScrollableContainer} style={styles.Root}>
        {content}
      </ScrollView>
    </KeyboardAvoidingView>
  )
})
