import { useEffect, useState, useRef } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import {
  addLoginEvent,
  addRegisterEvent,
  countryCode,
  FlowType,
  getSignInParams,
  getSignUpParams,
  MfaType,
  trackCustomEvent,
  TRACK_EVENTS,
  enableBiometricsOnLogin,
  trackEventCleverTap
} from '@utils'

import { MfaHelper } from '../../services/firebase-oauth/types/others/mfa-helper'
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

/**
 * This will return respective hook, on the basis of flow type
 * returns sendOTP and signInWithOtp in case of flow type = SIGN_IN_OTP
 * otherwise it will return setCreds function
 **/
export const useOauthHook = (flowType: FlowType): { sendOTP?, signInWithOTP?, signUpWithOTP?, handleSubmit?, update? } => {
  const rootStore = useStores()
  const {
    signInCreds,
    signInSendOtp: sendOTP,
    signInOtp: signInWithOTP,
    signUpOtp,
    sendOtpLegacyUser,
    initLegacyUser,
    updateActivateLegacyUser,
  } = rootStore.AuthStore

  // const activateLegacyUser = useActivateLegacyUser()

  switch (flowType) {
    case FlowType.SignInOtp:
      return ({ sendOTP, signInWithOTP })
    case FlowType.SignInCredential:
      return ({ handleSubmit: signInCreds })
    case FlowType.SignUpOTP:
      return ({ handleSubmit: signUpOtp })
    case FlowType.ActivateLegacyUser:
      return ({ sendOTP: sendOtpLegacyUser, handleSubmit: initLegacyUser, update: updateActivateLegacyUser })
    default:
      throw new Error(`Flow type: ${flowType} not supported`)
  }
}

export const useGuestOTPHook = (flowType, mfaType, creds, phoneNo, inviteCode, userInfo?) => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const navigation = useNavigation()
  const isMounted = useIsMounted()
  const rootStore = useStores()

  const { sendOTP, signInWithOTP, update, handleSubmit } = useOauthHook(flowType)

  const onEnableBiometrics = async () => {
    rootStore.BiometricsStore.onEnableBiometrics()
  }

  const addAuthEventTracker = () => {
    switch (flowType) {
      case FlowType.SignInOtp:
        addLoginEvent('signUpInMethods.signInPhoneNumber').then(() => {})
        break
      case FlowType.SignInCredential:
        addLoginEvent('signUpInMethods.signInCredentials').then(() => {})
        break
      case FlowType.SignUpOTP:
        addRegisterEvent('signUpInMethods.signUpNormal', creds.extras['sign_up_code']).then(() => {})
        break
      case FlowType.ActivateLegacyUser:
        addLoginEvent('signUpInMethods.signInCredentials').then(() => {})
        break
      case FlowType.SignINTrueCaller:
        addLoginEvent('signUpInMethods.signInTrueCaller').then(() => {})
    }
  }

  const getCustomMfaPayload = (otp: string): MfaHelper => {
    return {
      'mfa_code': otp,
      'mfa_channels': {
        'phno': {
          'number': phoneNo,
          'country_code': countryCode,
        },
      },
    }
  }

  const submit = async (otp: string) => {
    setLoading(true)
    const signUpParams = await getSignUpParams()
    if (inviteCode) {
      signUpParams['sign_up_code'] = inviteCode
    }
    const phoneDetails = {
      "number": phoneNo,
      "country_code": countryCode
    }
    let method: any = () => {}
    if (mfaType === MfaType.CustomMfa) {
      switch (flowType) {
        case FlowType.SignInOtp:
          method = signInWithOTP.bind(this, {
            'custom_mfa': getCustomMfaPayload(otp),
            'otp_provider': 'custom',
            'extras': await getSignInParams(),
          })
          break
        case FlowType.SignInCredential:
          method = handleSubmit.bind(this, { ...creds, 'custom_mfa': otp })
          break
        case FlowType.SignUpOTP:
          method = handleSubmit.bind(this, { ...creds, 'custom_mfa': getCustomMfaPayload(otp), 'extras': signUpParams, 'phno': phoneDetails })
          break
        case FlowType.ActivateLegacyUser:
          method = update.bind(this, creds, userInfo, otp, await getSignInParams())
          break
      }
    } else {
      // Firebase MFA
    }
    const apiStatus = await method()
    if (typeof apiStatus === 'boolean' && apiStatus) {
      // Sign in / sign up operation success, Redirect user to dashboard
      trackCustomEvent(TRACK_EVENTS.OTP_VERIFICATION_SUCCESSFUL, rootStore.AuthStore)
      const isLoginSuccess = await rootStore.AuthStore.login()
      if (isLoginSuccess) {
        if (flowType === FlowType.SignInCredential) {
          await rootStore.AuthStore.saveCredentials(creds.userKey, creds.pass)
        } else if (flowType === FlowType.SignInOtp) {
          await rootStore.AuthStore.saveMobile(phoneNo)
        }
        addAuthEventTracker()
        const { biometricsConfig } = rootStore.AppStaticConfigStore
        biometricsConfig?.enabled && enableBiometricsOnLogin(onEnableBiometrics)
      } else {
        navigation.goBack()
      }
    } else if (apiStatus) {
      setLoading(false)
      trackCustomEvent(TRACK_EVENTS.OTP_VERIFICATION_UNSUCCESSFUL, rootStore.AuthStore)
      trackEventCleverTap(TRACK_EVENTS.OTP_VERIFICATION_UNSUCCESSFUL, rootStore.AuthStore)
      const handledErrors = [101 /* Invalid OTP entered */, ERROR_CODES.OTP_EXPIRED, ERROR_CODES.OTP_LIMIT_EXCEED]
      if (apiStatus?.errCode && !handledErrors.includes(apiStatus.errCode)) {
        // Show error message and redirect back user to parent screen
        navigation.goBack()
      }
    }
  }

  const resendOtp = async () => {
    setLoading(true)
    let method: any = () => {}
    if (mfaType === MfaType.CustomMfa) {
      switch (flowType) {
        case FlowType.SignInOtp:
          method = sendOTP.bind(this, phoneNo, countryCode)
          break
        case FlowType.SignUpOTP:
          method = sendOTP.bind(this, phoneNo, countryCode, false)
          break
        case FlowType.SignInCredential:
          method = handleSubmit.bind(this, { ...creds })
          break
        case FlowType.ActivateLegacyUser:
          method = sendOTP.bind(this, {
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
    await method()
    isMounted && setLoading(false)
  }

  return { submit, resendOtp, isLoading }
}
