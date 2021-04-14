import { useEffect, useState } from 'react'
import { PHONE_NOT_VERIFIED, USER_NOT_FOUND } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useSignInOTP } from '../../services/firebase-oauth/react-hooks'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { countryCode, FlowType, getMessage, getPhoneNumberWithCountryCode, MfaType } from '@utils'
import { Sentry } from '@services'

export const useLoginMobile = () => {
  const { apiStatus, apiError, sendOTP, signInWithOTP } = useSignInOTP()
  const [mobile, setMobile] = useState('')
  const [isLoading, setIsloading] = useState<boolean>(false)
  const navigation = useNavigation()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === PHONE_NOT_VERIFIED.errCode) {
        addSnackbar("Phone number is not verified, Please login with credential once", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        navigation.navigate('GuestLoginCredentials')
      } else {
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
      Sentry.log('Authentication - Login Mobile: user key = ' + mobile + ', error = ' + JSON.stringify(apiError))
    }
    setIsloading(false)
  }, [apiError])

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      setIsloading(false)
      if (apiStatus && typeof apiStatus === 'object' && 'mfa_flow' in apiStatus) {
        if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          navigation.navigate('GuestOneTimePassword', {
            flowType: FlowType.SignInOtp,
            mfaType: MfaType.CustomMfa,
            phoneNo: mobile,
          })
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          navigation.navigate('GuestOneTimePassword', {
            flowType: FlowType.SignInOtp,
            mfaType: MfaType.FirebaseMfa,
            phoneNo: mobile,
          })
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  const submitDetails = (phone) => {
    setIsloading(true)
    setMobile(phone)
    sendOTP(phone, countryCode)
  }

  return { isLoading, submitDetails }
}
