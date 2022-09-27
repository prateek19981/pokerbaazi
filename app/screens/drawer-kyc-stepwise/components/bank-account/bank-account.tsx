import React, { useEffect, useReducer, useRef, useState } from 'react'
import { Keyboard, Platform, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomButton, CustomImage, CustomText } from '@components'
import { images, trackCustomEventFirebase, TRACK_EVENTS, validate, getAppInstanceId, Device } from '@utils'
import { useStores } from '@models'
import { DIALOG_STATE, SNACKBAR_STATUS } from '@constants'
import {
  bankAccountConstraints,
  bankAccountDefaultForm,
  BankButtonAndErrorText,
  BonusReleaseDocType,
  formReducer,
  KycDocStatus,
  KycScreenComponentKey,
} from '../../kyc-constants'
import { SuccessInfo } from '../success-info/success-info'
import { KycFooter } from '../kyc-footer/kyc-footer'

import { styles } from './bank-account.styles'

const screenId = 'KycBankAccount'

interface BankAccountProps {
  isSelectedKycType?: boolean
  releaseDocument?: string
  isEditable?: boolean
}

export const BankAccount: React.FunctionComponent<BankAccountProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()

  const { releaseDocument = '', isEditable = false } = props || {}
  const { kycInfo, account } = store.UserStore
  const { documentStatus, documentComment } = kycInfo[KycScreenComponentKey.BANK]

  const cAccountNumberRef = useRef(null)
  const ifscNumberRef = useRef(null)
  const bankNameRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)
  const [confirmAccountError, setConfirmAccountError] = useState('')
  const [formState, dispatch] = useReducer(formReducer, bankAccountDefaultForm)

  useEffect(() => {
    if (isEditable) {
      for (const key in bankAccountDefaultForm.inputValues) {
        const value = account[key === 'ifscNumber' ? 'ifscCode' : key]
        dispatch({ value, errorMsg: '', input: key })
      }
    }
  }, [isEditable])
  const hasValidValues = () => {
    let isValid = true
    const errors = validate(
      bankAccountConstraints,
      {
        accountNumber: formState.inputValues.accountNumber,
        cAccountNumber: formState.inputValues.cAccountNumber,
        ifscNumber: formState.inputValues.ifscNumber,
        bankName: formState.inputValues.bankName
      }
    )

    if (errors && (errors.accountNumber || errors.cAccountNumber || errors.ifscNumber || errors.bankName)) {
      for (const error in errors) {
        dispatch({ value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      isValid = false
    }
    return isValid
  }

  const resetForm = () => {
    for (const key in bankAccountDefaultForm.inputValues) {
      dispatch({ value: bankAccountDefaultForm.inputValues[key], errorMsg: '', input: key })
    }
  }

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons }, { translate: false })
  }

  const { buttonText, errorText } = BankButtonAndErrorText(isEditable ? KycDocStatus.UPDATE : documentStatus)

  const onSuccess = () => {
    trackCustomEventFirebase(TRACK_EVENTS.KYC_BANK_DETAILS_ENTERED, store.AuthStore,
      {
        clicked_item_text: buttonText
      }
    )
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

  const onEditSubmit = async () => {
    Keyboard.dismiss()
    if (!hasValidValues()) return null
    const { accountNumber, ifscNumber, bankName } = formState.inputValues
    const payload = {
      doc_type: 'bank',
      acc_no: accountNumber,
      ifsc_code: ifscNumber,
      bank_name: bankName,
      app_instance_id: await getAppInstanceId(),
      app_type: Device.appType
    }
    setIsLoading(true)
    trackCustomEventFirebase(TRACK_EVENTS.KYC_BANK_DETAILS_STARTED, store.AuthStore,
      {
        clicked_item_text: buttonText
      }
    )
    const kycResponse = await store.UserStore.initKyc(screenId, payload)
    if (kycResponse) {
      if (kycResponse.message) {
        store.ToasterStore.showSnackbar(
          { status: SNACKBAR_STATUS.ERROR, error: kycResponse.message },
          { translate: false }
        )
      }
      const { account: data = {} } = await store.UserStore.getProfileDetails(screenId, ['account_detail'])
      if (accountNumber === data?.accountNumber && bankName === data?.bankName && ifscNumber === data?.ifscCode) {
        onSuccess()
      } else {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.verificationFailed',
        })
      }
    }
    setIsLoading(false)
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    if (!hasValidValues()) return null

    const payload = {
      doc_type: 'bank',
      acc_no: formState.inputValues.accountNumber,
      ifsc_code: formState.inputValues.ifscNumber,
      bank_name: formState.inputValues.bankName,
      app_instance_id: await getAppInstanceId(),
      app_type: Device.appType
    }

    setIsLoading(true)
    trackCustomEventFirebase(TRACK_EVENTS.KYC_BANK_DETAILS_STARTED, store.AuthStore,
      {
        clicked_item_text: buttonText
      }
    )
    const kycResponse = await store.UserStore.initKyc(screenId, payload)
    if (kycResponse) {
      if (kycResponse.message) {
        store.ToasterStore.showSnackbar(
          { status: SNACKBAR_STATUS.ERROR, error: kycResponse.message },
          { translate: false }
        )
      }
      await store.UserStore.getProfileDetails(screenId, ['personal_info', 'address_proof', 'pan_detail', 'account_detail'])
      resetForm()
    }
    const kyc = await store.UserStore.getKycRemainingSteps()
    const { pan, address, bankDetails } = kyc?.docDetails || {}
    if (
      (
        pan?.documentStatus === KycDocStatus.SUCCESS &&
        address?.documentStatus === KycDocStatus.SUCCESS &&
        bankDetails?.documentStatus === KycDocStatus.SUCCESS &&
        releaseDocument === BonusReleaseDocType.KYC
      ) || (
        bankDetails?.documentStatus === KycDocStatus.SUCCESS &&
        releaseDocument === BonusReleaseDocType.BANK
      )
    ) {
      navigation.navigate('PanVerifySuccessBonus', { releaseDocument })
    }
    setIsLoading(false)
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (!/[^a-z0-9]/gi.test(text)) {
      dispatch({ value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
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

  const SuccessScreen = () => {
    return (
      <SuccessInfo
        title={'Bank Details'}
        data={[
          { label: 'Account Number', value: account?.accountNumber || 'NA' },
          { label: 'IFSC Code', value: account?.ifscCode || 'NA' },
          { label: 'Bank Name', value: account?.bankName || 'NA' },
        ]}
      />
    )
  }

  const disableSubmit = () => {
    let flag =
      !formState.inputValues.accountNumber ||
      !formState.inputValues.cAccountNumber ||
      (formState.inputValues.accountNumber !== formState.inputValues.cAccountNumber) ||
      !formState.inputValues.ifscNumber ||
      !formState.inputValues.bankName ||
      isLoading
    if (isEditable) {
      flag = flag || formState.inputValues.accountNumber === account.accountNumber
    }
    return flag
  }

  const buttonDisabled = disableSubmit()

  return (
    <View style={styles.Container}>
      <View style={styles.Container}>
        {KycDocStatus.SUCCESS === documentStatus && !isEditable ? (
          <SuccessScreen />
        ) : (
          <CardView style={styles.CardViewContainer}>
            <View style={styles.CardTextContainer}>
              <CustomImage source={images['image_kyc_form_bank_icon']} style={styles.BankLogo} />

              <CustomText style={styles.AccountDetails}>Enter your Bank Account Details</CustomText>
            </View>
            <View style={styles.InputContainer}>
              <BetterInput
                placeholder={'Account Number'}
                value={formState.inputValues.accountNumber}
                returnKeyType={'next'}
                onChangeText={textChangeHandler.bind(null, 'accountNumber')}
                isError={formState.inputValidities.accountNumber}
                errorText={formState.inputValidities.accountNumber}
                onSubmitEditing={() => cAccountNumberRef.current && cAccountNumberRef.current.focus()}
                editable={!isLoading}
                keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
                maxLength={20}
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

            <View style={styles.NoteTextView}>
              <CustomText style={styles.NoteText}>
                Note:{' '}
                <CustomText style={styles.NoteText}>
                  Account holder name of the bank and the name mentioned in your profile should be the same
                </CustomText>{' '}
              </CustomText>
            </View>

            <View style={styles.SubmitButtonContainer}>
              {!documentComment
                ? !errorText ? null : <CustomText style={styles.ErrorCommentText}>{errorText}</CustomText>
                : <CustomText style={styles.ErrorCommentText}>{documentComment}</CustomText>
              }
              <CustomButton
                title={buttonText}
                isLoading={isLoading}
                disabled={buttonDisabled}
                containerStyle={styles.NextButtonContainer}
                disabledContainerStyle={styles.NextButtonDisabledContainer}
                titleStyle={styles.SubmitText}
                disabledTitleStyle={styles.SubmitTextDisabled}
                onPress={isEditable ? onEditSubmit : onSubmit}
              />
            </View>

          </CardView>
        )}
      </View>
      {documentStatus === KycDocStatus.PENDING && <CustomText style={styles.NoteManuallyVerifyText}>Our team will manually verify within 24 hours</CustomText>}
      <KycFooter/>
    </View>
  )
})
