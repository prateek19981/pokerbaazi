import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Keyboard } from 'react-native'
import { makeStyles } from './edit-payment-mode.styles'
import { useTheme } from '@theme'
import { BetterInput, CustomButton, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { ACCOUNT_ERROR_STATES_ERROR_CODES, ACCOUNT_PENDING_ERROR_CODES, KYC_DOC_STATUS, KYC_PAYMENT_METHODS, SNACKBAR_STATUS } from '@constants'
import { Device, getAppInstanceId, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { PaymentMethodDetails } from '../payment-method-details'
import { PaymentStatusType } from '../payment-status/payment-status'

interface CashierEditPaymentModeProps {
  selectedMode: string
  editing?: boolean
  activeSlide?: number
  handelSlide?: FunctionType
  setLastAttemptStatusData?: FunctionType
  updateUnsavedChanges?: FunctionType
  formState: ObjectType
}

function validateUPI(upi) {
  const upiRegex = /^[a-zA-Z0-9._-]{2,80}@[a-zA-Z._]{2,20}$/

  if (!upi.match(upiRegex) || upi.includes('@paytm')) {
    return false
  }

  return true
}

const screenId = 'PaymentModeChange'

export const CashierEditPaymentMode: React.FunctionComponent<CashierEditPaymentModeProps> = observer((props) => {
  const { selectedMode, activeSlide, handelSlide = () => {}, setLastAttemptStatusData, updateUnsavedChanges = () => {}, formState } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [upiError, setUpiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [associatedUpi, setAssociatedUpi] = useState('')
  const [buttonDisabled, setButtonDisabled] = useState(true)
  const store = useStores()
  const { account } = store.UserStore

  const bankAccountRef = useRef(null)
  const { upiStatus, upi } = account

  const verifiedUpi = upiStatus === KYC_DOC_STATUS.SUCCESS ? upi : ''
  const [upiValue, setUpiValue] = useState(verifiedUpi || formState.upi)

  const [fetchingUpi, setFetchingUpi] = useState(false)

  const unsavedChanges = useRef(false)

  const fetchUpi = async () => {
    setFetchingUpi(true)
    const data = await store.UserStore.getUpiId()
    if (data?.upi) {
      setAssociatedUpi(data.upi)
    }
    setFetchingUpi(false)
  }

  useEffect(() => {
    if (activeSlide === 2) {
      fetchUpi()
    }
  }, [])

  const onTextChange = (text) => {
    const upi = text?.replace(/\s/g, '')
    const isValid = validateUPI(upi)
    if (!isValid) {
      setUpiError('Enter correct UPI ID')
    } else {
      setUpiError('')
    }
    setUpiValue(upi)
    if (!upi || !isValid) {
      setButtonDisabled(true)
    } else {
      setButtonDisabled(false)
    }
  }

  const onEditSubmit = async () => {
    Keyboard.dismiss()
    const payload = {
      doc_type: 'upi',
      upi: upiValue.toLowerCase() || verifiedUpi,
      set_default: true,
      app_instance_id: await getAppInstanceId(),
      app_type: Device.appType,
    }
    setIsLoading(true)
    const kycResponse = await store.UserStore.verifyUpi(screenId, payload, true)
    const isStatusPending = ACCOUNT_PENDING_ERROR_CODES.includes(kycResponse?.code)
    if (!kycResponse?.code || isStatusPending) {
      await store.WithDrawStore.getWithdrawData()
    }
    updateUnsavedChanges({ upi: payload.upi })
    if (isStatusPending) {
      handelSlide(3)
      setLastAttemptStatusData({ status: PaymentStatusType.PENDING, mode: 'upi' })
    } else if (ACCOUNT_ERROR_STATES_ERROR_CODES.includes(kycResponse.code)) {
      handelSlide(3)
      setLastAttemptStatusData({ status: PaymentStatusType.FAILED, mode: 'upi' })
    } else if (kycResponse.code || kycResponse?.error) {
      store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: kycResponse?.message }, { translate: false })
    } else {
      handelSlide(3)
      setLastAttemptStatusData({ status: PaymentStatusType.SUCCESS, mode: 'upi' })
    }
    setIsLoading(false)
  }

  const onProceedFunction = async () => {
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_EDIT_CLICK, store.AuthStore, { payment_mode: selectedMode }, true, true)
    if (selectedMode === KYC_PAYMENT_METHODS.BANK) {
      setIsLoading(true)
      await bankAccountRef.current?.onEditSubmit()
      setIsLoading(false)
      return
    }
    onEditSubmit()
  }

  const onEditBank = useCallback(() => {
    if (selectedMode === KYC_PAYMENT_METHODS.BANK) {
      unsavedChanges.current = true
      setButtonDisabled(bankAccountRef.current?.disableSubmit())
    }
  }, [])

  const isUpi = selectedMode === KYC_PAYMENT_METHODS.UPI

  const title = isUpi ? 'Enter UPI ID' : 'Enter Bank Account Details'
  return (
    <CustomView style={styles.Container}>
      <CustomText style={styles.Heading}>{title}</CustomText>

      {selectedMode === KYC_PAYMENT_METHODS.UPI ? (
        <CustomView style={styles.UpiContainer}>
          <BetterInput
            placeholder={'UPI ID'}
            value={upiValue}
            returnKeyType={'next'}
            placeholderStyle={styles.PlaceholderStyle}
            containerStyle={styles.BetterInputContainer}
            onChangeText={onTextChange}
            isError={upiError}
            errorText={upiError}
            errorTextStyle={styles.ErrorTextStyle}
            editable={!isLoading}
            isUnderline={false}
          />
          <CustomView style={styles.FetchingUpiContainer}>
            {associatedUpi && (
              <CustomTouchableOpacity
                testID="withdraw-payment-mode-associated-upi"
                onPress={() => {
                  onTextChange(associatedUpi)
                }}
                style={styles.UPISuggestionView}
              >
                <CustomText style={styles.UpiText}>{associatedUpi}</CustomText>
              </CustomTouchableOpacity>
            )}
            {fetchingUpi && <CustomText style={styles.FetchingUpi}>Fetching UPI Details...</CustomText>}
          </CustomView>
        </CustomView>
      ) : (
        <PaymentMethodDetails
          ref={bankAccountRef}
          defaultFormState={{
            inputValues: {
              accountNumber: formState.accountNumber,
              cAccountNumber: formState.accountNumber,
              ifscNumber: formState.ifscNumber,
            },
            inputValidities: {
              accountNumber: '',
              cAccountNumber: '',
              ifscNumber: '',
            },
          }}
          updateUnsavedChanges={updateUnsavedChanges}
          onEditFields={onEditBank}
          handelSlide={handelSlide}
          setLastAttemptStatusData={setLastAttemptStatusData}
        />
      )}

      <CustomView style={styles.ActionView}>
        <CustomButton
          onPress={() => handelSlide(0)}
          title={'BACK'}
          type="solid"
          style={styles.BackButton}
          disabled={isLoading}
          titleStyle={styles.BackButtonText}
        />
        <CustomButton
          onPress={onProceedFunction}
          title={'SAVE'}
          type="solid"
          isLoading={isLoading}
          style={styles.WithdrawButton}
          titleStyle={styles.WithdrawButtonText}
          disabled={isLoading || buttonDisabled}
          disabledContainerStyle={styles.ButtonDisabledContainer}
        />
      </CustomView>
    </CustomView>
  )
})
