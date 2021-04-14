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
import { Sentry } from '@services'

export const useRegisterHook = () => {
  const navigation = useNavigation()
  const { apiError, apiStatus, creds, setCreds } = useSignUpOTP()
  const [isLoading, setIsloading] = useState<boolean>(false)
  const [validationErrors, setValidationErrors] = useState({})
  const rootStore = useStores()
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
      if ('errCode' in apiError && apiError.errCode === USER_ALREADY_EXIST.errCode) {
        if (apiError.data && apiError.data.length !== 0) {
          const error = {}
          apiError.data.forEach(field => {
            if (field === 'username') {
              error['username'] = 'Username already exists'
            } else if (field === 'email') {
              error['email'] = 'Email already exists'
            } else if (field === 'phno') {
              error['phno'] = 'Phone number already exists'
            } else if (field === 'firebase_id') {
              addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
            }
          })
          setValidationErrors(error)
        } else {
          addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        }
      } else {
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
      Sentry.log('Authentication - Register : user key = ' + creds?.username + ', error = ' + JSON.stringify(apiError))
    }
    setIsloading(false)
  }, [apiError])

  const submitDetails = async (phoneNumber, email, username, inviteCode?) => {
    setIsloading(true)
    // Resetting validation errors
    setValidationErrors({})
    const signUpParams = await getSignUpParams(inviteCode)
    setCreds({
      'email': email,
      'username': username,
      'phno': { 'number': Number(phoneNumber), 'country_code': countryCode },
      'extras': { ...signUpParams },
    })
  }

  return { isLoading, submitDetails, validationErrors }
}
