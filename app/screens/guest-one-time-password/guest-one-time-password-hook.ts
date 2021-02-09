import {
  useSignInCred,
  useSignInOTP,
  useSignInProvider,
  useSignUpCred,
  useSignUpProvider,
} from '../../services/firebase-oauth/react-hooks'
import { FlowType, getMessage, MfaType } from '@utils'
import { useEffect, useState } from 'react'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { useStores } from '@models'
import { MFA_FAILED } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useNavigation } from '@react-navigation/native'

/**
 * This will return respective hook, on the basis of flow type
 * returns sendOTP and signInWithOtp in case of flow type = SIGN_IN_OTP
 * otherwise it will return setCreds function
 **/
export const useOauthHook = (flowType: FlowType): { apiStatus, apiError, setCreds?, sendOTP?, signInWithOTP? } => {

  const signInOtp = useSignInOTP()
  const signInCred = useSignInCred()
  const signUpCred = useSignUpCred()
  const signInProvider = useSignInProvider()
  const signUpProvider = useSignUpProvider()

  switch (flowType) {
    case FlowType.SignInOtp:
      return signInOtp
    case FlowType.SignInCredential:
      return signInCred
    case FlowType.SignInProvider:
      return signInProvider
    case FlowType.SignUpCredential:
      return signUpCred
    case FlowType.SignUpProvider:
      return signUpProvider
    default:
      throw new Error(`Flow type: ${flowType} not supported`)
  }
}

export const useGuestOTPHook = (flowType, mfaType, creds, phoneNo) => {
  const [isLoading, setIsloading] = useState<boolean>(false)
  const navigation = useNavigation()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  const { setCreds, apiStatus, apiError, sendOTP, signInWithOTP } = useOauthHook(flowType)

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign in / sign up opertation success, Redirect user to dashboard
        await rootStore.AuthDetails.login()
        if (flowType === FlowType.SignInCredential) {
          await rootStore.AuthDetails.saveCredentials(creds.userKey, creds.pass)
        }
        if (!unmounted) setIsloading(false)
      } else {
        setIsloading(false)
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      if (apiError?.errCode && apiError.errCode === MFA_FAILED.errCode) {
        // Invalid OTP entered
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        // Show error message and redirect back user to parent screen
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        // console.log("Error in sign in credentials", JSON.stringify(apiError))
        navigation.goBack()
      }
    }
    setIsloading(false)
  }, [apiError])

  const getCustomMfaPayload = (otp: string): any => {
    return {
      'mfa_code': otp,
      'mfa_channels': [{
        'key_type': 'phno',
        'key': phoneNo,
      }],
    }
  }

  const submit = (otp: string) => {
    setIsloading(true)
    if (mfaType === MfaType.CustomMfa) {
      switch (flowType) {
        case FlowType.SignInOtp:
          signInWithOTP({ 'custom_mfa': getCustomMfaPayload(otp), 'otp_provider': 'custom' })
          break
        case FlowType.SignInCredential:
          setCreds({ ...creds, 'custom_mfa': otp })
          break
        case FlowType.SignInProvider:
        case FlowType.SignUpCredential:
        case FlowType.SignUpProvider:
          setCreds({ ...creds, 'custom_mfa': getCustomMfaPayload(otp) })
          break
      }
    } else {
      // Firebase MFA
    }
  }

  const resendOtp = () => {
    setIsloading(true)
    if (mfaType === MfaType.CustomMfa) {
      switch (flowType) {
        case FlowType.SignInOtp:
          sendOTP(phoneNo)
          break
        case FlowType.SignInCredential:
        case FlowType.SignInProvider:
        case FlowType.SignUpCredential:
        case FlowType.SignUpProvider:
          setCreds({ ...creds })
          break
      }
    } else {
      // Firebase MFA
    }
  }

  return { submit, resendOtp, isLoading }
}
