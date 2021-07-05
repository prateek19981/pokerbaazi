import {
  useSignInCred,
  useSignInOTP,
  useSignInProvider,
  useSignUpOTP,
  useSignUpProvider,
} from '../../services/firebase-oauth/react-hooks'
import {
  addLoginEvent,
  addRegisterEvent,
  countryCode,
  FlowType,
  getLoginMethod,
  getMessage,
  getSignInParams,
  MfaType,
} from '@utils'
import { useEffect, useState } from 'react'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { useStores } from '@models'
import { MFA_FAILED } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useNavigation } from '@react-navigation/native'
import { MfaHelper } from '../../services/firebase-oauth/types/others/mfa-helper'
import { useActivateLegacyUser } from '../../services/firebase-oauth/react-hooks/activate-legacy-user'
import { translate } from '@translate'

/**
 * This will return respective hook, on the basis of flow type
 * returns sendOTP and signInWithOtp in case of flow type = SIGN_IN_OTP
 * otherwise it will return setCreds function
 **/
export const useOauthHook = (flowType: FlowType): { apiStatus, apiError, setCreds?, sendOTP?, signInWithOTP?, signUpWithOTP?, update? } => {

  const signInOtp = useSignInOTP()
  const signInCred = useSignInCred()
  const signUpCred = useSignUpOTP()
  const signInProvider = useSignInProvider()
  const signUpProvider = useSignUpProvider()
  const activateLegacyUser = useActivateLegacyUser()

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
    case FlowType.ActivateLegacyUser:
      return activateLegacyUser
    default:
      throw new Error(`Flow type: ${flowType} not supported`)
  }
}

export const useGuestOTPHook = (flowType, mfaType, creds, phoneNo, userInfo?) => {
  const [isLoading, setIsloading] = useState<boolean>(false)
  const navigation = useNavigation()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  const { setCreds, apiStatus, apiError, sendOTP, signInWithOTP, signUpWithOTP, update } = useOauthHook(flowType)

  const addAuthEventTracker = () => {
    switch (flowType) {
      case FlowType.SignInOtp:
        addLoginEvent('signUpInMethods.signInPhoneNumber').then(() => {})
        break
      case FlowType.SignInCredential:
        addLoginEvent('signUpInMethods.signInCredentials').then(() => {})
        break
      case FlowType.SignInProvider:
        addLoginEvent(getLoginMethod(creds.provider)).then(() => {})
        break
      case FlowType.SignUpCredential:
        addRegisterEvent('signUpInMethods.signUpNormal', creds.extras["sign_up_code"]).then(() => {})
        break
      case FlowType.SignUpProvider:
        addRegisterEvent(getLoginMethod(creds.provider)).then(() => {})
        break
      case FlowType.ActivateLegacyUser:
        addLoginEvent('signUpInMethods.signInCredentials').then(() => {})
        break
    }
  }

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign in / sign up opertation success, Redirect user to dashboard
        const isLoginSuccess = await rootStore.AuthDetails.login()
        if (isLoginSuccess) {
          if (flowType === FlowType.SignInCredential) {
            await rootStore.AuthDetails.saveCredentials(creds.userKey, creds.pass)
          }
          addAuthEventTracker()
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
      } else if (apiError?.errCode && apiError.errCode === 422124) {
        // Otp expired
        addSnackbar(translate('accountApi.otpExpired'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else if (apiError?.errCode && apiError.errCode === 422123) {
        // Otp verification exceeded
        addSnackbar(translate('accountApi.otpVerificationExceeded'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        // Show error message and redirect back user to parent screen
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        navigation.goBack()
      }
    }
    setIsloading(false)
  }, [apiError])

  const getCustomMfaPayload = (otp: string): MfaHelper => {
    return {
      'mfa_code': otp,
      'mfa_channels': {
        'phno': {
          'number': phoneNo,
          'country_code': countryCode
        }
      }
    }
  }

  const submit = async (otp: string) => {
    setIsloading(true)
    if (mfaType === MfaType.CustomMfa) {
      switch (flowType) {
        case FlowType.SignInOtp:
          signInWithOTP({
            'custom_mfa': getCustomMfaPayload(otp),
            'otp_provider': 'custom',
            "extras": await getSignInParams()
          })
          break
        case FlowType.SignInCredential:
          setCreds({ ...creds, 'custom_mfa': otp })
          break
        case FlowType.SignUpCredential:
        case FlowType.SignInProvider:
        case FlowType.SignUpProvider:
          setCreds({ ...creds, 'custom_mfa': getCustomMfaPayload(otp) })
          break
        case FlowType.ActivateLegacyUser:
          update(creds, userInfo, otp, await getSignInParams())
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
          sendOTP(phoneNo, countryCode)
          break
        case FlowType.SignUpCredential:
        case FlowType.SignInCredential:
        case FlowType.SignInProvider:
        case FlowType.SignUpProvider:
          setCreds({ ...creds })
          break
        case FlowType.ActivateLegacyUser:
          sendOTP({
            'transaction_key': userInfo.transaction_key,
            'nonce': userInfo.nonce,
            'user_id': userInfo.user_id,
            'phno': phoneNo,
          })
          break
      }
    } else {
      // Firebase MFA
    }
  }

  return { submit, resendOtp, isLoading }
}
