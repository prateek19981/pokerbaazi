import { useSignUpOTP } from '../../services/firebase-oauth/react-hooks'
import { useEffect, useState } from 'react'
import { useStores } from '@models'
import {
  addRegisterEvent,
  countryCode,
  FlowType, getLoginMethod,
  getMessage,
  getPhoneNumberWithCountryCode,
  getSignUpParams,
  MfaType,
} from '@utils'
import { USER_ALREADY_EXIST } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useNavigation } from '@react-navigation/native'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { SignUpOtp } from '../../services/firebase-oauth/types/sign-up/sign-up-otp'

export const useRegisterHook = () => {
  const navigation = useNavigation()
  const { apiError, apiStatus, sendOTP, signUpWithOTP } = useSignUpOTP()
  const [isLoading, setIsloading] = useState<boolean>(false)
  const rootStore = useStores()
  const [creds, setCreds] = useState<SignUpOtp>(null)
  const { addSnackbar } = rootStore.ToasterStore

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (apiStatus && typeof apiStatus === 'object') {
        if ('status' in apiStatus) {
          await rootStore.AuthDetails.saveFirebaseToken(apiStatus.customToken)
          await rootStore.AuthDetails.login()
          addRegisterEvent('signUpInMethods.signUpNormal', creds.extras["sign_up_code"]).then(() => {})
          if (!unmounted) setIsloading(false)
        } else if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          setIsloading(false)
          navigation.navigate('GuestOneTimePassword', {
            creds,
            phoneNo: creds.phno.number,
            flowType: FlowType.SignUpCredential,
            mfaType: MfaType.CustomMfa,
          })
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          setIsloading(false)
          navigation.navigate('GuestOneTimePassword', {
            creds,
            phoneNo: creds.phno.number,
            flowType: FlowType.SignUpCredential,
            mfaType: MfaType.FirebaseMfa,
          })
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      console.log("Error in sign up credentials", JSON.stringify(apiError))
    }
    setIsloading(false)
  }, [apiError])

  const submitDetails = async (phoneNumber, email, username, inviteCode?) => {
    setIsloading(true)
    const signUpParams = await getSignUpParams(inviteCode)
    const credentials = {
      'email': email,
      'username': username,
      'phno': { 'number': Number(phoneNumber), 'country_code': countryCode },
      'extras': { ...signUpParams },
    }
    setCreds(credentials)
    sendOTP(credentials, countryCode)
  }

  return { isLoading, submitDetails }
}
