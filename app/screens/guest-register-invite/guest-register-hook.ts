import { useEffect, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'

import { addRegisterEvent, countryCode, Device, FlowType, getSignUpParams, MfaType, SignInMethods } from '@utils'
import { useStores } from '@models'

import { ERROR_CODES } from '../../services/account-api/network/api-error-code'

export function useIsMounted() {
  const isMounted = useRef(false)
  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
    }
  }, [])
  return isMounted?.current
}

export const useRegisterHook = () => {
  const navigation = useNavigation()
  const [isLoading, setLoading] = useState<boolean>(false)
  const [isSuccessful, setSuccessful] = useState<boolean>(false)
  const [validationErrors, setValidationErrors] = useState({})
  const store = useStores()
  const { signUpOtp } = store.AuthStore
  const isMounted = useIsMounted()

  const handleSignUpOtp = async (options: any, screenId) => {
    const creds = options
    setLoading(true)
    // Resetting validation errors
    setValidationErrors({})
    const apiStatus = await signUpOtp(options)
    if (typeof apiStatus === 'boolean' && apiStatus) {
      const isLoginSuccess = await store.AuthStore.login()
      if (isLoginSuccess) {
        setSuccessful(true)
        addRegisterEvent(SignInMethods.SignUpNormal, creds.extras['sign_up_code'], screenId)
      }
    } else if (apiStatus && typeof apiStatus === 'object' && !('errCode' in apiStatus)) {
      setSuccessful(true)
      if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
        navigation.navigate(Device.isSchool ? 'PokerSchoolGuestOneTimePassword' : 'GuestOneTimePassword', {
          creds,
          phoneNo: creds.phno.number,
          flowType: FlowType.SignUpOTP,
          mfaType: MfaType.CustomMfa,
        })
      } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
        navigation.navigate(Device.isSchool ? 'PokerSchoolGuestOneTimePassword' : 'GuestOneTimePassword', {
          creds,
          phoneNo: creds.phno.number,
          flowType: FlowType.SignUpOTP,
          mfaType: MfaType.FirebaseMfa,
        })
      }
    } else if ('errCode' in apiStatus) {
      const apiError = apiStatus
      setSuccessful(false)
      if ([ERROR_CODES.ALREADY_GOT_REFER_BENEFITS, ERROR_CODES.REFER_FROM_SAME_DEVICE].includes(apiError?.errCode)) {
        creds.extras['bypass_refer_check'] = true
        handleSignUpOtp({ ...creds }, screenId)
      } else {
        apiError?.validationErrors && setValidationErrors(apiError.validationErrors)
      }
    }
    if (isMounted) setLoading(false)
  }

  const submitSignUpDetails = async (phoneNumber, username, inviteCode, screenId) => {
    const signUpParams = await getSignUpParams(inviteCode)
    handleSignUpOtp({
      'username': username,
      'phno': { 'number': Number(phoneNumber), 'country_code': countryCode },
      'extras': { ...signUpParams },
    }, screenId)
  }

  return { isLoading, submitSignUpDetails, validationErrors, isSuccessful }
}
