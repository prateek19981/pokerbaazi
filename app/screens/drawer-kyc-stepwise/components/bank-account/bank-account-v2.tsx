import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CheckBox, CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { TRACK_EVENTS, validate, getAppInstanceId, Device, trackEventCleverTap, images } from '@utils'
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
  KycPaymentMethods,
} from '@constants'
import { useStores } from '@models'

import { SuccessInfo } from '../success-info/success-info'
import { KycFooter } from '../kyc-footer/kyc-footer'

import { makeStyles } from './bank-account.styles'
import Collapsible from 'react-native-collapsible'
import { useTheme } from '@theme'

import EditIcon from '../../assets/edit-icon.svg'

const screenId = 'KycBankAccount'

interface BankAccountProps {
  isSelectedKycType?: boolean
  releaseDocument?: string
  isEditable?: boolean
  selected: string
  onCollapse?: (value) => void
}

export const BankAccount: React.FunctionComponent<BankAccountProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { releaseDocument = '', isEditable = false, selected, onCollapse } = props || {}
  const { kycInfo, account } = store.UserStore
  const { documentStatus, upiStatus, documentComment, defaultMethod } = kycInfo[KycScreenComponentKey.BANK]

  const [isCollapsed, setCollapse] = useState(upiStatus !== KycDocStatus.SUCCESS || documentStatus === KycDocStatus.SUCCESS)
  const cAccountNumberRef = useRef(null)
  const ifscNumberRef = useRef(null)
  const bankNameRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)
  const [confirmAccountError, setConfirmAccountError] = useState('')
  const [formState, dispatch] = useReducer(formReducer, bankAccountDefaultForm)
  const [isDefault, setDefault] = useState(false)

  useEffect(() => {
    if (selected === KycPaymentMethods.UPI) {
      setCollapse(true)
    }
  }, [selected])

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
      bank_name: bankName?.trim(),
      set_default: isDefault,
      app_instance_id: await getAppInstanceId(),
      app_type: Device.appType,
    }
    setIsLoading(true)
    trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_SUBMITTED, store.AuthStore, {
      status: documentStatus,
    })
    const kycResponse = await store.UserStore.initKyc(screenId, payload)
    if (kycResponse) {
      if (!kycResponse.code && kycResponse.message) {
        store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: kycResponse.message }, { translate: false })
      }
      const { account: data = {} } = await store.UserStore.getProfileDetails(screenId, ['account_detail'])
      if (accountNumber === data?.accountNumber && bankName === data?.bankName && ifscNumber === data?.ifscCode) {
        onSuccess()
        setCollapse(true)
        onCollapse('')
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
      bank_name: formState.inputValues.bankName?.trim(),
      set_default: isDefault,
      app_instance_id: await getAppInstanceId(),
      app_type: Device.appType,
    }

    setIsLoading(true)
    trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_SUBMITTED, store.AuthStore, {
      status: documentStatus,
    })
    const kycResponse = await store.UserStore.initKyc(screenId, payload)
    if (kycResponse) {
      if (!kycResponse.code && kycResponse.message) {
        store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: kycResponse.message }, { translate: false })
      }
      await store.UserStore.getProfileDetails(screenId, ['personal_info', 'address_proof', 'pan_detail', 'account_detail'])
      resetForm()
      setCollapse(true)
      onCollapse('')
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
    const data = [
      { label: 'Account Number', value: account?.accountNumber || 'NA' },
      { label: 'IFSC Code', value: account?.ifscCode || 'NA' },
      { label: 'Bank Name', value: account?.bankName || 'NA' },
    ]
    return (
      <CustomView style={styles.SuccessContainer}>
        <CustomView >
          <CustomText style={styles.Title}>Bank Account</CustomText>
          {data.map(({ label, value }) => {
            return (
              <View key={`${label}`} style={styles.BankDetailItem}>
                <CustomText style={styles.LabelText}>{label}</CustomText>
                <CustomText style={styles.ValueText}>{value} {label === 'Account Number' && <CustomImage height={20} width={20} resizeMode='contain' style={styles.VerifyIcon} source={images['image_payment_verified']}/>}</CustomText>
              </View>
            )
          })}
        </CustomView>

        <CustomTouchableOpacity
          onPress={() => {
            setCollapse(!isCollapsed)
            onCollapse(KycPaymentMethods.BANK)
          }}
          style={styles.RowDirection}
          hitSlop={{ bottom: 10, top: 10, left: 10, right: 10 }}
        >
          <CustomText style={styles.EditText}>Edit </CustomText>
          <EditIcon />
        </CustomTouchableOpacity>
      </CustomView>
    )
  }
  const NormalHeader = () => {
    return (
      <CustomView style={styles.CardTextContainer}>
        <CustomText style={styles.Title}>Bank Account</CustomText>
        <CustomTouchableOpacity
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        onPress={() => {
          setCollapse(!isCollapsed)
          onCollapse(isCollapsed ? KycPaymentMethods.BANK : '')
        }}
        >
          <Icon
            name={!isCollapsed ? 'table-arrow-up' : 'table-arrow-down'}
            color={isDark ? colors.palette.white : colors.palette.black}
          />
        </CustomTouchableOpacity>
      </CustomView>
    )
  }

  const error = !documentComment && errorText ? errorText : documentComment
  return (
    <View style={styles.Container}>
      <View style={styles.Container}>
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
                  onChangeText={bankAccountChangeHandler.bind(null, 'accountNumber')}
                  isError={formState.inputValidities.accountNumber}
                  errorText={formState.inputValidities.accountNumber}
                  errorTextStyle={styles.ErrorTextStyle}
                  onSubmitEditing={() => cAccountNumberRef.current && cAccountNumberRef.current.focus()}
                  editable={!isLoading}
                  keyboardType={'number-pad'}
                  maxLength={20}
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
                  keyboardType={'number-pad'}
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
                  onChangeText={textChangeHandlerForBankName.bind(null, 'bankName')}
                  isError={formState.inputValidities.bankName}
                  errorText={formState.inputValidities.bankName}
                  errorTextStyle={styles.ErrorTextStyle}
                  ref={bankNameRef}
                  onSubmitEditing={() => Keyboard.dismiss()}
                  editable={!isLoading}
                  maxLength={40}
                  keyboardType={Device.isIOS ? 'default' : 'visible-password'}
                  isUnderline={false}
                  allowSpacedValue={true}
                />
              </View>

              <CustomView style={styles.CheckBoxContainer}>
                <CheckBox
                  checkedIcon={
                    <Icon name={'checkbox-checked'} size={20} color={colors.palette.green22} />
                  }
                  uncheckedIcon={
                    <Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.grey909} />
                  }
                  containerStyle={styles.Checkbox}
                  checked={isDefault}
                  onPress={() => {
                    setDefault(!isDefault)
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
