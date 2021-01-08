import { useEffect, useState } from 'react'
import { USER_NOT_FOUND } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useSignInOTP } from '../../services/firebase-oauth/react-hooks'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { FlowType, getMessage, getPhoneNumberWithCountryCode, MfaType } from '@utils'

export const useLoginMobile = () => {
  const { apiStatus, apiError, sendOTP, signInWithOTP } = useSignInOTP()
  const [mobile, setMobile] = useState('')
  const [isLoading, setIsloading] = useState<boolean>(false)
  const navigation = useNavigation()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  useEffect(() => {
    if (!!apiError && 'errCode' in apiError) {
      // If, user account not found, redirect it to signup flow
      if (apiError.errCode === USER_NOT_FOUND.errCode) {
        addSnackbar('User not found', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        addSnackbar(getMessage(apiError.errCode), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
    } else if (apiError) {
      console.log("Error in sign in using mobile number", apiError)
      addSnackbar("Server error", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
    }
    setIsloading(false)
  }, [apiError])

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      setIsloading(false)
      if (typeof apiStatus === 'boolean' && apiStatus) {
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'CUSTOM_MFA') {
        navigation.navigate('GuestOneTimePassword', {
          flowType: FlowType.SignInOtp,
          mfaType: MfaType.CustomMfa,
          phoneNo: getPhoneNumberWithCountryCode(mobile),
        })
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'FIREBASE_MFA') {
        navigation.navigate('GuestOneTimePassword', {
          flowType: FlowType.SignInOtp,
          mfaType: MfaType.FirebaseMfa,
          phoneNo: getPhoneNumberWithCountryCode(mobile),
        })
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  const submitDetails = (phone) => {
    setIsloading(true)
    setMobile(phone)
    sendOTP(getPhoneNumberWithCountryCode(phone))
  }

  return { isLoading, submitDetails }
}
