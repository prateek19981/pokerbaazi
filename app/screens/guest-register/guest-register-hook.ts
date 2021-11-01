import { useEffect, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'

import { addRegisterEvent, countryCode, FlowType, getMessage, getSignUpParams, MfaType, TRACK_EVENTS, trackCustomEventHansel } from '@utils'
import { useStores } from '@models'

export function useIsMounted() {
  const isMounted = useRef(false);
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
  const [validationErrors, setValidationErrors] = useState({})
  const store = useStores()
  const { signUpOtp } = store.AuthStore
  const isMounted = useIsMounted()

  const handleSignUpOtp = async (options: any) => {
    const creds = options
    setLoading(true)
    // Resetting validation errors
    setValidationErrors({})
    const apiStatus = await signUpOtp(options)
    if (typeof apiStatus === 'boolean' && apiStatus) {
      const isLoginSuccess = await store.AuthStore.login()
      if (isLoginSuccess) {
        addRegisterEvent('signUpInMethods.signUpNormal', creds.extras['sign_up_code']).then(() => {})
      }
    } else if (apiStatus && typeof apiStatus === 'object' && !('errCode' in apiStatus)) {
      if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
        navigation.navigate('GuestOneTimePassword', {
          creds,
          phoneNo: creds.phno.number,
          flowType: FlowType.SignUpOTP,
          mfaType: MfaType.CustomMfa,
        })
      } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
        navigation.navigate('GuestOneTimePassword', {
          creds,
          phoneNo: creds.phno.number,
          flowType: FlowType.SignUpOTP,
          mfaType: MfaType.FirebaseMfa,
        })
      }
    } else if ('errCode' in apiStatus) {
      const apiError = apiStatus
      if (apiError?.errCode === 422126 || apiError?.errCode === 422125) {
        // DEVICE_ALREADY_GOT_REFER_BENEFITS, REFER_FROM_SAME_DEVICE
        creds.extras['bypass_refer_check'] = true
        handleSignUpOtp({ ...creds })
      } else {
        apiError?.validationErrors && setValidationErrors(apiError.validationErrors)
      }
    }
    if (isMounted) setLoading(false)
  }

  const submitDetails = async (phoneNumber, username, inviteCode?) => {
    const signUpParams = await getSignUpParams(inviteCode)
    handleSignUpOtp({
      'username': username,
      'phno': { 'number': Number(phoneNumber), 'country_code': countryCode },
      'extras': { ...signUpParams },
    })
  }

  return { isLoading, submitDetails, validationErrors }
}
