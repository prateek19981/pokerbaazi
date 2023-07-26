import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useReducer, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CheckBox, CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { TRACK_EVENTS, validate, getAppInstanceId, Device, trackEventCleverTap } from '@utils'
import {
  DIALOG_STATE,
  SNACKBAR_STATUS,
  bankAccountConstraints,
  bankAccountDefaultForm,
  BankButtonAndErrorText,
  BonusReleaseDocType,
  formReducer,
  KycDocStatus,
  KycScreenComponentKey,
} from '@constants'
import { useStores } from '@models'

import { makeStyles } from './cashier-bank-account-v2.styles'
import { useTheme } from '@theme'

const screenId = 'KycBankAccount'

interface BankAccountProps {
  isSelectedKycType?: boolean
  releaseDocument?: string
  isEditable?: boolean
  defaultFormState?: any
}

export const CashierBankAccount = observer(forwardRef((props: BankAccountProps, ref) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isEditable = false, defaultFormState, onEditFields } = props || {}
  const { kycInfo, account } = store.UserStore
  const { documentStatus } = kycInfo[KycScreenComponentKey.BANK]

  const cAccountNumberRef = useRef(null)
  const ifscNumberRef = useRef(null)
  const bankNameRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)
  const [confirmAccountError, setConfirmAccountError] = useState('')
  const [formState, dispatch] = useReducer(formReducer, defaultFormState ?? bankAccountDefaultForm)

  const hasValidValues = () => {
    let isValid = true
    const errors = validate(bankAccountConstraints, {
      accountNumber: formState.inputValues.accountNumber,
      cAccountNumber: formState.inputValues.cAccountNumber,
      ifscNumber: formState.inputValues.ifscNumber,
      bankName: formState.inputValues.bankName,
    })

    if (errors && (errors.accountNumber || errors.cAccountNumber || errors.ifscNumber || errors.bankName)) {
      for (const error in errors) {
        dispatch({ value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      isValid = false
    }
    return isValid
  }

  // const resetForm = () => {
  //   for (const key in bankAccountDefaultForm.inputValues) {
  //     dispatch({ value: bankAccountDefaultForm.inputValues[key], errorMsg: '', input: key })
  //   }
  //   setConfirmAccountError('')
  // }

  const resetForm = () => {
    for (const key in defaultFormState.inputValues) {
      dispatch({ value: defaultFormState.inputValues[key], errorMsg: '', input: key })
    }
    setConfirmAccountError('')
  }

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons }, { translate: false })
  }

  const { buttonText, errorText } = BankButtonAndErrorText(isEditable ? KycDocStatus.UPDATE : documentStatus)

  const onSuccess = () => {
    openDialog(
      'Update Bank Success',
      'All your pending withdrawal requests will be credited to your previous bank account unless reverted',
      null,
      DIALOG_STATE.SUCCESS,
      [
        {
          actionText: 'OKAY',
          action: () => {},
        },
      ],
    )
  }

  const onEditSubmit = async (data?: any) => {
    Keyboard.dismiss()
    if (!data && (!hasValidValues() || confirmAccountError)) return null
    const { accountNumber, ifscNumber, bankName } = formState.inputValues
    const payload = {
      doc_type: 'bank',
      acc_no: accountNumber,
      ifsc_code: ifscNumber,
      bank_name: bankName?.trim(),
      set_default: true,
      app_instance_id: await getAppInstanceId(),
      app_type: Device.appType,
    }
    setIsLoading(true)
    trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_SUBMITTED, store.AuthStore, {
      status: documentStatus,
    })
    const kycResponse = await store.UserStore.initKyc(screenId, data || payload)
    if (kycResponse) {
      if (kycResponse.message) {
        store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: kycResponse.message }, { translate: false })
        await store.UserStore.getKycRemainingSteps()
        return true
      }
      setIsLoading(false)
    } else {
      setIsLoading(false)
      return false
    }
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (!/[^a-z0-9]/gi.test(text)) {
      dispatch({ value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
    }
  }

  const textChangeHandlerForBankName = (inputIdentifier, text) => {
    if (!/[^a-z0-9 ]/gi.test(text)) {
      dispatch({ value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
    }
  }

  const bankAccountChangeHandler = (inputIdentifier, text) => {
    if (!/[^0-9]/gi.test(text)) {
      dispatch({ value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setConfirmAccountError(
        formState.inputValues.accountNumber &&
          formState.inputValues.cAccountNumber &&
          formState.inputValues.accountNumber !== formState.inputValues.cAccountNumber
          ? 'Account number does not match'
          : '',
      )
    }, 2000)

    return () => {
      clearTimeout(timer)
    }
  }, [formState.inputValues.accountNumber, formState.inputValues.cAccountNumber])

  useEffect(() => {
    onEditFields()
  }, [formState.inputValues.accountNumber, formState.inputValues.cAccountNumber, formState.inputValues.ifscNumber, formState.inputValues.bankName])

  const disableSubmit = () => {
    let flag =
      !formState.inputValues.accountNumber ||
      !formState.inputValues.cAccountNumber ||
      formState.inputValues.accountNumber !== formState.inputValues.cAccountNumber ||
      !formState.inputValues.ifscNumber ||
      !formState.inputValues.bankName ||
      isLoading
    if (isEditable) {
      flag = flag || formState.inputValues.accountNumber === account.accountNumber
    }
    return flag
  }

  // const buttonDisabled = disableSubmit()

  const getContainerStyle = useCallback((error, type) => {
    switch (type) {
      case 'placeholder':
        if (error) return styles.ErrorPlaceholderStyle
        return styles.PlaceholderStyle
      default:
        if (error) return styles.ErrorInputContainer
        return styles.BetterInputContainer
    }
  }, [])

  useImperativeHandle(ref, () => ({ onEditSubmit, resetForm, disableSubmit }))

  return (
    <View style={styles.Container}>
                <BetterInput
                  placeholder={'Account Number'}
                  value={formState.inputValues.accountNumber}
                  returnKeyType={'next'}
                  placeholderStyle={getContainerStyle(formState.inputValidities.accountNumber, 'placeholder')}
                  containerStyle={getContainerStyle(formState.inputValidities.accountNumber, '')}
                  onChangeText={bankAccountChangeHandler.bind(null, 'accountNumber')}
                  isError={formState.inputValidities.accountNumber}
                  errorText={formState.inputValidities.accountNumber}
                  errorTextStyle={styles.ErrorTextStyle}
                  onSubmitEditing={() => cAccountNumberRef.current && cAccountNumberRef.current.focus()}
                  editable={!isLoading}
                  maxLength={20}
                  keyboardType='number-pad'
                  isUnderline={false}
                />

                <BetterInput
                  placeholder={'Confirm Account Number'}
                  value={formState.inputValues.cAccountNumber}
                  returnKeyType={'next'}
                  placeholderStyle={getContainerStyle(formState.inputValidities.cAccountNumber, 'placeholder')}
                  containerStyle={getContainerStyle(formState.inputValidities.cAccountNumber, '')}
                  onChangeText={bankAccountChangeHandler.bind(null, 'cAccountNumber')}
                  isError={confirmAccountError || formState.inputValidities.cAccountNumber}
                  errorText={confirmAccountError || formState.inputValidities.cAccountNumber}
                  errorTextStyle={styles.ErrorTextStyle}
                  ref={cAccountNumberRef}
                  onSubmitEditing={() => ifscNumberRef.current && ifscNumberRef.current.focus()}
                  editable={!isLoading}
                  maxLength={20}
                  keyboardType='number-pad'
                  isUnderline={false}
                />

                <BetterInput
                  placeholder={'IFSC Number'}
                  value={formState.inputValues.ifscNumber}
                  returnKeyType={'next'}
                  placeholderStyle={getContainerStyle(formState.inputValidities.ifscNumber, 'placeholder')}
                  containerStyle={getContainerStyle(formState.inputValidities.ifscNumber, '')}
                  onChangeText={textChangeHandler.bind(null, 'ifscNumber')}
                  isError={formState.inputValidities.ifscNumber}
                  errorText={formState.inputValidities.ifscNumber}
                  errorTextStyle={styles.ErrorTextStyle}
                  ref={ifscNumberRef}
                  onSubmitEditing={() => bankNameRef.current && bankNameRef.current.focus()}
                  editable={!isLoading}
                  maxLength={11}
                  isUnderline={false}
                />

                <BetterInput
                  ref={bankNameRef}
                  placeholder={'Bank Name'}
                  value={formState.inputValues.bankName}
                  returnKeyType={'next'}
                  placeholderStyle={getContainerStyle(formState.inputValidities.bankName, 'placeholder')}
                  containerStyle={getContainerStyle(formState.inputValidities.bankName, '')}
                  onChangeText={textChangeHandlerForBankName.bind(null, 'bankName')}
                  isError={formState.inputValidities.bankName}
                  errorText={formState.inputValidities.bankName}
                  errorTextStyle={styles.ErrorTextStyle}
                  onSubmitEditing={() => Keyboard.dismiss()}
                  editable={!isLoading}
                  isUnderline={false}
                  allowSpacedValue={true}
                />
    </View>
  )
}))
