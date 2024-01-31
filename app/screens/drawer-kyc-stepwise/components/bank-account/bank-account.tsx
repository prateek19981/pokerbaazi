import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CheckBox, CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { images, TRACK_EVENTS, validate, getAppInstanceId, Device, trackEventCleverTap } from '@utils'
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

import { SuccessInfo } from '../success-info/success-info'
import { KycFooter } from '../kyc-footer/kyc-footer'

import { makeStyles } from './bank-account.styles'
import Collapsible from 'react-native-collapsible'
import { colors, useTheme } from '@theme'

import EditIcon from '../../assets/edit-icon.svg'

const screenId = 'KycBankAccount'

interface BankAccountProps {
  isSelectedKycType?: boolean
  releaseDocument?: string
  isEditable?: boolean
}

export const BankAccount: React.FunctionComponent<BankAccountProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { releaseDocument = '', isEditable = false } = props || {}
  const { kycInfo, account } = store.UserStore
  const { documentStatus, documentComment } = kycInfo[KycScreenComponentKey.BANK]

  const cAccountNumberRef = useRef(null)
  const ifscNumberRef = useRef(null)
  const bankNameRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)
  const [confirmAccountError, setConfirmAccountError] = useState('')
  const [formState, dispatch] = useReducer(formReducer, bankAccountDefaultForm)
  const [isCollapsed, setCollapse] = useState(true)
  const [defaultMethod, setDefaultMethod] = useState(false)

  useEffect(() => {
    trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_STARTED, store.AuthStore, {
      status: documentStatus,
    })
  }, [])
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
      set_default: defaultMethod,
      app_instance_id: await getAppInstanceId(),
      app_type: Device.appType,
    }
    setIsLoading(true)
    trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_SUBMITTED, store.AuthStore, {
      status: documentStatus,
    })
    const kycResponse = await store.UserStore.initKyc(screenId, payload)
    if (kycResponse) {
      if (kycResponse.code && kycResponse.message) {
        store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: kycResponse.message }, { translate: false })
      }
      const { account: data = {} } = await store.UserStore.getProfileDetails(screenId, ['account_detail'])
      if (accountNumber === data?.accountNumber && bankName === data?.bankName && ifscNumber === data?.ifscCode) {
        setCollapse(true)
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
      app_type: Device.appType,
    }

    setIsLoading(true)
    trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_SUBMITTED, store.AuthStore, {
      status: documentStatus,
    })
    const kycResponse = await store.UserStore.initKyc(screenId, payload)
    if (kycResponse) {
      if (kycResponse.code && kycResponse.message) {
        store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: kycResponse.message }, { translate: false })
        setCollapse(true)
      }
      await store.UserStore.getProfileDetails(screenId, ['personal_info', 'address_proof', 'pan_detail', 'account_detail'])
      resetForm()
    }
    const kyc = await store.UserStore.getKycRemainingSteps()
    const { pan, address, bankDetails } = kyc?.docDetails || {}
    if (
      (pan?.documentStatus === KycDocStatus.SUCCESS &&
        address?.documentStatus === KycDocStatus.SUCCESS &&
        bankDetails?.documentStatus === KycDocStatus.SUCCESS &&
        releaseDocument === BonusReleaseDocType.KYC) ||
      (bankDetails?.documentStatus === KycDocStatus.SUCCESS && releaseDocument === BonusReleaseDocType.BANK)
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
      formState.inputValues.accountNumber !== formState.inputValues.cAccountNumber ||
      !formState.inputValues.ifscNumber ||
      !formState.inputValues.bankName ||
      isLoading
    if (isEditable) {
      flag = flag || formState.inputValues.accountNumber === account.accountNumber
    }
    return flag
  }

  const buttonDisabled = disableSubmit()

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

  const SuccessHeader = () => {
    return (
      <CustomView style={styles.SuccessContainer}>
        <CustomView>
          <CustomText style={styles.Title}>Bank Account</CustomText>

          <CustomView style={styles.RowDirection}>
            <CustomText style={styles.BankNameText}>{account?.bankName}</CustomText>
            <CustomImage height={20} width={20} source={require('../../assets/verified.webp')} />
            {/* <CustomText style={styles.SecureAccountNumber}>{'\u2B24'}</CustomText> */}
          </CustomView>
          <CustomText style={styles.Title}>{account?.accountNumber}</CustomText>
        </CustomView>
        { <CustomTouchableOpacity onPress={() => setCollapse(!isCollapsed)} style={styles.RowDirection}>
          <CustomText style={styles.EditText}>Edit </CustomText>
          <EditIcon />
        </CustomTouchableOpacity> }
      </CustomView>
    )
  }
  const NormalHeader = () => {
    return (
      <CustomView style={styles.CardTextContainer}>
        <CustomText style={styles.Title}>Bank Account</CustomText>
        <Icon
          name={!isCollapsed ? 'table-arrow-up' : 'table-arrow-down'}
          color={isDark ? colors.palette.white : colors.palette.black}
          onPress={() => setCollapse(!isCollapsed)}
        />
      </CustomView>
    )
  }

  const error = !documentComment && errorText ? errorText : documentComment
  return (
    <View style={styles.Container}>
      <View style={styles.Container}>
        {KycDocStatus.SUCCESS === documentStatus && !isEditable ? (
          <SuccessScreen />
        ) : (
          <CardView style={styles.CardViewContainer}>
            {KycDocStatus.SUCCESS === documentStatus && !isEditable && isCollapsed ? <SuccessHeader /> : <NormalHeader />}
            <Collapsible collapsed={isCollapsed}>
              <View style={styles.InputContainer}>
                <BetterInput
                  placeholder={'Account Number'}
                  value={formState.inputValues.accountNumber}
                  returnKeyType={'next'}
                  placeholderStyle={getContainerStyle(formState.inputValidities.accountNumber, 'placeholder')}
                  containerStyle={getContainerStyle(formState.inputValidities.accountNumber, '')}
                  onChangeText={textChangeHandler.bind(null, 'accountNumber')}
                  isError={formState.inputValidities.accountNumber}
                  errorText={formState.inputValidities.accountNumber}
                  errorTextStyle={styles.ErrorTextStyle}
                  onSubmitEditing={() => cAccountNumberRef.current && cAccountNumberRef.current.focus()}
                  editable={!isLoading}
                  keyboardType={Device.isIOS ? 'default' : 'visible-password'}
                  maxLength={20}
                  isUnderline={false}
                />

                <BetterInput
                  placeholder={'Confirm Account Number'}
                  value={formState.inputValues.cAccountNumber}
                  returnKeyType={'next'}
                  placeholderStyle={getContainerStyle(formState.inputValidities.cAccountNumber, 'placeholder')}
                  containerStyle={getContainerStyle(formState.inputValidities.cAccountNumber, '')}
                  onChangeText={textChangeHandler.bind(null, 'cAccountNumber')}
                  isError={confirmAccountError || formState.inputValidities.cAccountNumber}
                  errorText={confirmAccountError || formState.inputValidities.cAccountNumber}
                  errorTextStyle={styles.ErrorTextStyle}
                  ref={cAccountNumberRef}
                  onSubmitEditing={() => ifscNumberRef.current && ifscNumberRef.current.focus()}
                  editable={!isLoading}
                  keyboardType={Device.isIOS ? 'default' : 'visible-password'}
                  maxLength={20}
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
                  keyboardType={Device.isIOS ? 'default' : 'visible-password'}
                  isUnderline={false}
                />

                <BetterInput
                  placeholder={'Bank Name'}
                  value={formState.inputValues.bankName}
                  returnKeyType={'next'}
                  placeholderStyle={getContainerStyle(formState.inputValidities.bankName, 'placeholder')}
                  containerStyle={getContainerStyle(formState.inputValidities.bankName, '')}
                  onChangeText={textChangeHandler.bind(null, 'bankName')}
                  isError={formState.inputValidities.bankName}
                  errorText={formState.inputValidities.bankName}
                  errorTextStyle={styles.ErrorTextStyle}
                  ref={bankNameRef}
                  onSubmitEditing={() => Keyboard.dismiss()}
                  editable={!isLoading}
                  maxLength={40}
                  keyboardType={Device.isIOS ? 'default' : 'visible-password'}
                  isUnderline={false}
                />
              </View>

              <CustomView style={styles.CheckBoxContainer}>
                <CheckBox
                  checkedIcon={
                    <Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.grey909} />
                  }
                  uncheckedIcon={
                    <Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.grey909} />
                  }
                  containerStyle={styles.Checkbox}
                  checked={defaultMethod}
                  onPress={() => {
                    setDefaultMethod(!defaultMethod)
                  }}
                />
                <CustomText style={styles.CheckboxText}>Save this as default withdrawal account</CustomText>
              </CustomView>

              <View style={styles.NoteTextView}>
                <CustomText style={styles.NoteText}>
                  Note:{' '}
                  <CustomText style={styles.NoteText}>
                    Account holder name of the bank and the name mentioned in your profile should be the same
                  </CustomText>{' '}
                </CustomText>
              </View>

              <View style={styles.SubmitButtonContainer}>
                {/* {!documentComment ? (
                  !errorText ? null : (
                    <CustomText style={styles.ErrorCommentText}>{errorText}</CustomText>
                  )
                ) : (
                  <CustomText style={styles.ErrorCommentText}>{documentComment}</CustomText>
                )} */}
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
            </Collapsible>
          </CardView>
        )}
        {error ? <CustomView style={styles.NoteContainer}>
        <CustomImage height={25} width={25} source={require('../../assets/info-icon.webp')}/>
        <CustomText style={styles.ErrorNoteText}>{error}</CustomText>
      </CustomView> : null}

      </View>
      {documentStatus === KycDocStatus.PENDING && (
        <CustomText style={styles.NoteManuallyVerifyText}>Our team will manually verify within 24 hours</CustomText>
      )}
      <KycFooter />
    </View>
  )
})
