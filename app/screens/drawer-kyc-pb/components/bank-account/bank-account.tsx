import * as React from 'react'
import { useRef, useState } from 'react'

import { Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { BetterInput, CardView } from '../../../../components'
import { styles } from './bank-account.styles'
import BankCard from './assets/bank-card.svg'
import { colors, Icon } from '@theme'

export interface BankAccountScreenProps {}

export const BankAccount: React.FunctionComponent<BankAccountScreenProps> = props => {
  const [accountNumber, setAccountNumber] = useState('')
  const [ifscNumber, setIfscNumber] = useState('')
  const [bankName, setBankName] = useState('')
  const ifscNumberRef = useRef(null)
  const bankNameRef = useRef(null)
  const [bankAccount, setBankAccount] = useState(false)

  let content = (
    <>
      <CardView style={styles.Form}>
        <View style={styles.CardTextContainer}>
          <BankCard />
          <Text style={styles.AccountDetails}>Enter your Bank Account Details</Text>
        </View>
        <View style={styles.InputContainer}>
          <BetterInput
            placeholder={'Account Number'}
            value={accountNumber}
            returnKeyType={'next'}
            containerStyle={styles.LoginPosition}
            onChangeText={text => {
              setAccountNumber(text)
            }}
            onSubmitEditing={() => ifscNumberRef.current.focus()}
          />

          <BetterInput
            placeholder={'IFSC Number'}
            value={ifscNumber}
            returnKeyType={'next'}
            containerStyle={styles.LoginPosition}
            onChangeText={text => {
              setIfscNumber(text)
            }}
            ref={ifscNumberRef}
            onSubmitEditing={() => bankNameRef.current.focus()}
          />

          <BetterInput
            placeholder={'Bank Name'}
            value={ifscNumber}
            returnKeyType={'next'}
            containerStyle={styles.LoginPosition}
            onChangeText={text => {
              setIfscNumber(text)
            }}
            ref={ifscNumberRef}
            onSubmitEditing={() => bankNameRef.current.focus()}
          />
        </View>
        <TouchableOpacity onPress={() => {}} style={styles.SubmitButtonContainer} activeOpacity={0.6}>
          <Text style={styles.SubmitText}>SUBMIT</Text>
        </TouchableOpacity>
      </CardView>
      <View style={styles.NoteTextView}>
        <Text style={styles.NoteText}>
          Note:{' '}
          <Text style={{ ...styles.NoteText, color: colors.palette.redD5 }}>
            Account holder name of the bank and the name mentioned in your profile should be the same
          </Text>{' '}
        </Text>
      </View>
    </>
  )

  if (bankAccount) {
    content = (
      <>
        <CardView style={styles.VerifiedBankContainer}>
          <View style={styles.VerifyCardTextContainer}>
            <View style={styles.VerifyCardTextView}>
              <BankCard />
              <Text style={styles.AccountDetails}>Bank Account Details</Text>
            </View>
            <Icon name={'checkbox-checked'} size={30} color={colors.palette.green22} />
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
        </CardView>

        <View style={styles.NoteContainer}>
          <View style={styles.NoteView}>
            <Text style={styles.NoteText}>Note:</Text>
            <Text style={styles.NoteContentText}>To change your bank details, kindly send in your new</Text>
          </View>
          <Text style={styles.NoteContentText}>bank details along with the cancelled cheque/passbook copy to</Text>
          <Text style={styles.NoteContentText}>support@pokerbaazi.com</Text>
        </View>
      </>
    )
  }

  return (
    <ScrollView contentContainerStyle={styles.ContentContainer} style={styles.Container}>
      {content}
    </ScrollView>
  )
}
