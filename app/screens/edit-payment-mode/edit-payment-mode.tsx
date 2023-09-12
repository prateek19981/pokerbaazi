import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Keyboard } from 'react-native'
import { makeStyles } from './edit-payment-mode.styles'
import { useTheme } from '@theme'
import {
  BetterInput,
  CustomButton,
  CustomKeyboardAvoidingView,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  ScreenHeader,
} from '@components'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { KycDocStatus, KycPaymentMethods, KycScreenComponentKey, SNACKBAR_STATUS } from '@constants'
import { Device, TRACK_EVENTS, getAppInstanceId, trackEventCleverTap } from '@utils'

import { CashierBankAccount } from './components/cashier-withdraw-bank-account'

interface CashierEditPaymentModeProps {
  navigation: any
  route: {
    params: {
      selectedMode: string,
      editing: boolean
    }
  }
}

function validateUPI(upi) {
  // UPI format: alphanumeric characters, dots, and @ symbol allowed
  // const upiRegex = /[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}/
  const upiRegex = /^[a-zA-Z0-9.-_]{2,80}@[a-zA-Z._]{2,20}$/

  // Length should be between 5 and 50 characters
  // if (upi.length < 5 || upi.length > 50) {
  //   return false
  // }

  // Check against the regex pattern
  if (!upi.match(upiRegex)) {
    return false
  }

  return true
}

const screenId = 'PaymentModeChange'

export const CashierEditPaymentMode: React.FunctionComponent<CashierEditPaymentModeProps> = observer((props) => {
  const { navigation } = props
  const { selectedMode, editing = true } = props.route.params
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [upiError, setUpiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [associatedUpi, setAssociatedUpi] = useState('')
  const [buttonDisabled, setButtonDisabled] = useState(true)
  const store = useStores()
  const { kycInfo } = store.UserStore

  const bankAccountRef = useRef(null)
  const { upiStatus, upi, accountNumber, bankName, ifscCode } =
    kycInfo[KycScreenComponentKey.BANK]

  const verifiedUpi = upiStatus === KycDocStatus.SUCCESS ? upi : ''
  const [upiValue, setUpiValue] = useState(verifiedUpi)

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
    fetchUpi()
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
    // trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_SUBMITTED, store.AuthStore, {
    //   status: documentStatus,
    // })
    const kycResponse = await store.UserStore.verifyUpi(screenId, payload)
    if (kycResponse) {
      await store.UserStore.getKycRemainingSteps()
      store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: kycResponse.message }, { translate: false })
      navigation.pop()
    }
    setIsLoading(false)
  }

  const onProceed = async () => {
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_EDIT_CLICK, store.AuthStore, {
      payment_mode: selectedMode
    }, true, true)
    if (selectedMode === KycPaymentMethods.BANK) {
      setIsLoading(true)
      const result = await bankAccountRef.current?.onEditSubmit()
      setIsLoading(false)
      if (result) {
        navigation.pop()
      }
      return
    }
    onEditSubmit()
  }

  const onEditbank = useCallback(() => {
    if (selectedMode === KycPaymentMethods.BANK) {
      unsavedChanges.current = true
      setButtonDisabled(bankAccountRef.current?.disableSubmit())
    }
  }, [])

  const isUpi = selectedMode === KycPaymentMethods.UPI

  const title = isUpi ? 'Enter UPI ID' : "Enter Bank Account Details"
  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={`${editing ? 'Edit' : 'Add'} Payment Mode`} />
      <CustomKeyboardAvoidingView behavior={'padding'} style={styles.ContentContainer} >
      <CustomScrollView>

        <CustomText style={styles.Heading}>{title}</CustomText>

        {selectedMode === KycPaymentMethods.UPI ? (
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
        ) : (
          <CashierBankAccount
            ref={bankAccountRef}
            defaultFormState={{
              inputValues: {
                accountNumber,
                cAccountNumber: accountNumber,
                ifscNumber: ifscCode,
                bankName,
              },
              inputValidities: {
                accountNumber: '',
                cAccountNumber: '',
                ifscNumber: '',
                bankName: '',
              },
            }}
            onEditFields={onEditbank}
          />
        )}
      </CustomScrollView>
      </CustomKeyboardAvoidingView>

      <CustomButton
        testID={'withdraw-payment-mode-change-default-button'}
        onPress={onProceed}
        title={isLoading ? 'Verifying your details' : 'Save'}
        type="solid"
        isLoading={isLoading}
        style={styles.WithdrawButton}
        titleStyle={styles.WithdrawButtonText}
        disabled={isLoading || buttonDisabled}
        disabledContainerStyle={styles.ButtonDisabledContainer}
      />
    </CustomView>
  )
})
