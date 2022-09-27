import React, { useEffect, useReducer, useRef, useState } from 'react'
import { InteractionManager, Keyboard, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, LoadProgress, Button, CustomText } from '@components'
import { colors, Icon } from '@theme'
import { validate } from '@utils'
import { useStores } from '@models'

import PanCard from '../pan/assets/pan-card.svg'
import BankCard from './assets/bank-card.svg'
import UnderProcess from '../pan/assets/under-process.svg'

import { styles } from './bank-account.styles'

export interface BankAccountScreenProps {}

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

const screenId = 'BANK_ACCOUNT'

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

export const BankAccount: React.FunctionComponent<BankAccountScreenProps> = observer(() => {
  const store = useStores()

  const { kycRemainingSteps, account } = store.UserStore

  const cAccountNumberRef = useRef(null)
  const ifscNumberRef = useRef(null)
  const bankNameRef = useRef(null)
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [confirmAccountError, setConfirmAccountError] = useState('')

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      accountNumber: '',
      cAccountNumber: '',
      ifscNumber: '',
      bankName: '',
    },
    inputValidities: {
      accountNumber: '',
      cAccountNumber: '',
      ifscNumber: '',
      bankName: '',
    },
  })

  const getDetails = async () => {
    await store.UserStore.getProfileDetails(screenId, ['account_detail'])
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        const { kycRemainingStep } = await store.UserStore.getKycRemainingSteps()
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
    await store.UserStore.postAccountDetails(screenId, payload)
    await store.UserStore.getKycRemainingSteps()
    setIsLoading(false)
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (!/[^a-z0-9]/gi.test(text)) {
      dispatch({ type: FORM_INPUT_UPDATE, value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setConfirmAccountError(formState.inputValues.accountNumber && formState.inputValues.cAccountNumber && formState.inputValues.accountNumber !== formState.inputValues.cAccountNumber ? 'Account number does not match' : '')
    }, 2000)

    return () => {
      clearTimeout(timer)
    }
  }, [formState.inputValues.accountNumber, formState.inputValues.cAccountNumber])

  const disabledButton = () => {
    return !formState.inputValues.accountNumber || !formState.inputValues.cAccountNumber || formState.inputValues.accountNumber !== formState.inputValues.cAccountNumber || !formState.inputValues.ifscNumber || !formState.inputValues.bankName || isLoading
  }

  const buttonDisabled = disabledButton()

  let content = (
    <>
      <CardView style={styles.Form}>
        <View style={styles.CardTextContainer}>
          <BankCard />
          <CustomText style={styles.AccountDetails}>Enter your Bank Account Details</CustomText>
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
            onSubmitEditing={() => cAccountNumberRef.current && cAccountNumberRef.current.focus()}
            editable={!isLoading}
            keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
            maxLength={20}
            // autoFocus={true}
          />

          <BetterInput
            placeholder={'Confirm Account Number'}
            value={formState.inputValues.cAccountNumber}
            returnKeyType={'next'}
            onChangeText={textChangeHandler.bind(null, 'cAccountNumber')}
            isError={confirmAccountError || formState.inputValidities.cAccountNumber}
            errorText={confirmAccountError || formState.inputValidities.cAccountNumber}
            ref={cAccountNumberRef}
            onSubmitEditing={() => ifscNumberRef.current && ifscNumberRef.current.focus()}
            editable={!isLoading}
            keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
            maxLength={20}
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
            disabled={buttonDisabled}
            buttonStyle={styles.NextButtonContainer}
            titleStyle={styles.SubmitText}
            onPress={onSubmit}
            loading={isLoading}
          />
        </View>
      </CardView>
      <View style={styles.NoteTextView}>
        <CustomText style={styles.NoteText}>
          Note:{' '}
          <CustomText style={styles.NoteText}>
            Account holder name of the bank and the name mentioned in your profile should be the same
          </CustomText>{' '}
        </CustomText>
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
                <CustomText style={styles.PanTextOne}>Your bank account is being verified</CustomText>
                <CustomText style={styles.PanTextTwo}>Account No: {kycRemainingSteps.docDetails.bankDetails.accountNumber}</CustomText>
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
              <CustomText style={styles.AccountDetails}>Bank Account Details</CustomText>
            </View>
            <Icon name={'checkbox-checked'} size={30} color={colors.palette.green22} />
          </View>

          <View style={styles.BankAccountDetailsContainer}>
            <View>
              <CustomText style={styles.BankAccountDetailsTextOne}>Account Number</CustomText>
              <CustomText style={styles.BankAccountDetailsTextTwo}>{account.accountNumber}</CustomText>
            </View>
            <View style={styles.IfscView}>
              <CustomText style={styles.BankAccountDetailsTextOne}>IFSC</CustomText>
              <CustomText style={styles.BankAccountDetailsTextTwo}>{account.ifscCode}</CustomText>
            </View>
            <View style={styles.BankNameView}>
              <CustomText style={styles.BankAccountDetailsTextOne}>Bank Name</CustomText>
              <CustomText style={styles.BankAccountDetailsTextTwo}>{account.bankName}</CustomText>
            </View>
          </View>
        </CardView>

        <View style={styles.NoteContainer}>
          <View style={styles.NoteView}>
            <CustomText style={styles.NoteText}>Note:</CustomText>
            <CustomText style={styles.NoteContentText}>To change your bank details, kindly send in your new</CustomText>
          </View>
          <CustomText style={styles.NoteContentText}>bank details along with the cancelled cheque/passbook copy to</CustomText>
          <CustomText style={styles.NoteContentText}>config.SUPPORT_CONFIG.EMAIL_ID</CustomText>
        </View>
      </>
    )
  }

  return (
    <KeyboardAvoidingView style={styles.Container} behavior={Platform.OS === 'ios' ? 'padding' : null} keyboardVerticalOffset={64} key={store.isAppMinimized}>
      {isLoadingProfileDetails ? (<LoadProgress visible={true} containerStyle={styles.Loader}/>)
        : <ScrollView keyboardShouldPersistTaps={'handled'}>{content}</ScrollView>}
    </KeyboardAvoidingView>
  )
})
