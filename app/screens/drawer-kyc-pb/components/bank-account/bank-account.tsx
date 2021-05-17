import * as React from 'react'
import { useEffect, useReducer, useRef, useState } from 'react'
import {
  InteractionManager,
  Keyboard,
  KeyboardAvoidingView, Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { Button } from 'react-native-elements'

import { BetterInput, CardView, LoadProgress, useToaster } from '@components'
import { colors, Icon } from '@theme'
import { validate } from '@utils'

import PanCard from '../pan/assets/pan-card.svg'
import BankCard from './assets/bank-card.svg'
import UnderProcess from '../pan/assets/under-process.svg'

import { styles } from './bank-account.styles'

import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

export interface BankAccountScreenProps {}

const REQUIRED_MESSAGE = 'Field is required'
const CODE_LENGTH = { min: 9, max: 20 }

const accountConstraints = {
  accountNumber: {
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid account number',
    },
    format: {
      pattern: "^\\d+$",
      message: "^Invalid account number"
    }
  },
  ifscNumber: {
    format: {
      pattern: "^[A-Z]{4}[0][A-Z0-9]{6}$",
      message: "^Invalid IFSC number"
    }
  },
  bankName: {
    length: {
      minimum: 3,
      maximum: 50,
      message: '^Invalid bank name',
    },
    format: {
      pattern: "^[a-zA-Z]+$",
      message: "^Invalid bank name"
    }
  },
}

const ScreenID = 'BANKACCOUNT'

const FORM_INPUT_UPDATE = 'INPUT_UPDATE'

const formReducer = (state, action) => {
  if (action.type === FORM_INPUT_UPDATE) {
    const updatedValues = {
      ...state.inputValues,
      [action.input]: action.value,
    }
    const updatedValidities = {
      ...state.inputValidities,
      [action.input]: action.errorMsg,
    }
    return {
      ...state,
      inputValues: updatedValues,
      inputValidities: updatedValidities,
    }
  }
}

export const BankAccount: React.FunctionComponent<BankAccountScreenProps> = observer(props => {
  const rootStore = useStores()

  const ifscNumberRef = useRef(null)
  const bankNameRef = useRef(null)
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      accountNumber: '',
      ifscNumber: '',
      bankName: '',
    },
    inputValidities: {
      accountNumber: '',
      ifscNumber: '',
      bankName: '',
    },
  })

  const {
    postAcccountDetails, getKycRemainingSteps, kycRemainingSteps, getProfileDetails, account
  } = rootStore.UserStore

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserStore)

  const getDetails = async () => {
    await getProfileDetails(ScreenID, ['account_detail'])
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        const { kycRemainingStep } = await getKycRemainingSteps(ScreenID)
        if (kycRemainingStep === 0) await getDetails()
        setIsLoadingProfileDetails(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const errors = validate(accountConstraints, { accountNumber: formState.inputValues.accountNumber, ifscNumber: formState.inputValues.ifscNumber, bankName: formState.inputValues.bankName })

    if (errors && (errors.accountNumber || errors.ifscNumber || errors.bankName)) {
      for (const error in errors) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      return
    }

    const payload = {
      'acc_no': formState.inputValues.accountNumber,
      'ifsc_code': formState.inputValues.ifscNumber,
      'bank_name': formState.inputValues.bankName
    }

    setIsLoading(true)
    await postAcccountDetails(ScreenID, payload)
    await getKycRemainingSteps(ScreenID)
    setIsLoading(false)
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (!/[^a-z0-9]/gi.test(text)) {
      dispatch({ type: FORM_INPUT_UPDATE, value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
    }
  }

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
            value={formState.inputValues.accountNumber}
            returnKeyType={'next'}
            containerStyle={styles.LoginPosition}
            onChangeText={textChangeHandler.bind(null, 'accountNumber')}
            isError={formState.inputValidities.accountNumber}
            errorText={formState.inputValidities.accountNumber}
            onSubmitEditing={() => ifscNumberRef.current && ifscNumberRef.current.focus()}
            editable={!isLoading}
            keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
            maxLength={20}
            // autoFocus={true}
          />

          <BetterInput
            placeholder={'IFSC Number'}
            value={formState.inputValues.ifscNumber}
            returnKeyType={'next'}
            containerStyle={styles.LoginPosition}
            onChangeText={textChangeHandler.bind(null, 'ifscNumber')}
            isError={formState.inputValidities.ifscNumber}
            errorText={formState.inputValidities.ifscNumber}
            ref={ifscNumberRef}
            onSubmitEditing={() => bankNameRef.current && bankNameRef.current.focus()}
            editable={!isLoading}
            maxLength={11}
            keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
          />

          <BetterInput
            placeholder={'Bank Name'}
            value={formState.inputValues.bankName}
            returnKeyType={'next'}
            containerStyle={styles.LoginPosition}
            onChangeText={textChangeHandler.bind(null, 'bankName')}
            isError={formState.inputValidities.bankName}
            errorText={formState.inputValidities.bankName}
            ref={bankNameRef}
            onSubmitEditing={() => Keyboard.dismiss()}
            editable={!isLoading}
            maxLength={40}
            keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
          />
        </View>
        <View style={styles.SubmitButtonContainer}>
          <Button
            title='SUBMIT'
            type='solid'
            raised={true}
            disabled={!formState.inputValues.accountNumber || !formState.inputValues.ifscNumber || !formState.inputValues.bankName || isLoading}
            buttonStyle={styles.NextButtonContainer}
            titleStyle={styles.SubmitText}
            onPress={onSubmit}
            loading={isLoading}
          />
        </View>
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

  if (kycRemainingSteps.docDetails.bankDetails.documentStatus === 'review') {
    content = (
      <View>
        <CardView style={styles.UnderProcessPanCardView}>
          <View style={styles.UnderProcessVerifiedContainer}>
            <View style={styles.PanIconTextView}>
              <PanCard />
              <View style={styles.PanTextView}>
                <Text style={styles.PanTextOne}>Your bank account is being verified</Text>
                <Text style={styles.PanTextTwo}>Account No: {kycRemainingSteps.docDetails.bankDetails.accountNumber}</Text>
              </View>
            </View>
            <UnderProcess />
          </View>
        </CardView>
      </View>
    )
  }

  if (kycRemainingSteps.docDetails.bankDetails.documentStatus === 'success') {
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
              <Text style={styles.BankAccountDetailsTextTwo}>{account.accountNumber}</Text>
            </View>
            <View style={styles.IfscView}>
              <Text style={styles.BankAccountDetailsTextOne}>IFSC</Text>
              <Text style={styles.BankAccountDetailsTextTwo}>{account.ifscCode}</Text>
            </View>
            <View style={styles.BankNameView}>
              <Text style={styles.BankAccountDetailsTextOne}>Bank Name</Text>
              <Text style={styles.BankAccountDetailsTextTwo}>{account.bankName}</Text>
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
    <KeyboardAvoidingView style={styles.Container} behavior={Platform.OS === 'ios' ? 'padding' : null} keyboardVerticalOffset={64} key={rootStore.isAppMinimized}>
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView keyboardShouldPersistTaps={'handled'}>{content}</ScrollView>}
    </KeyboardAvoidingView>
  )
})
