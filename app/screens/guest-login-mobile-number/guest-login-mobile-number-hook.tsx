import { useEffect, useState } from 'react'
import { PHONE_NOT_VERIFIED } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useSignInOTP } from '../../services/firebase-oauth/react-hooks'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import { countryCode, FlowType, getMessage, MfaType } from '@utils'

export const useLoginMobile = () => {
  const { apiStatus, apiError, sendOTP } = useSignInOTP()
  const [mobile, setMobile] = useState('')
  const [isLoading, setLoading] = useState<boolean>(false)
  const navigation = useNavigation()
  const rootStore = useStores()
  const { showSnackbar } = rootStore.ToasterStore

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === PHONE_NOT_VERIFIED.errCode) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: "Phone number is not verified, Please login with credential once" }, { translate: false, priority: ToasterPriority.HIGH })
        navigation.navigate('GuestLoginCredentials')
      } else {
        showSnackbar({ status: SnackbarStatus.ERROR, error: getMessage(apiError) }, { translate: false, priority: ToasterPriority.HIGH })
      }
    }
    setLoading(false)
  }, [apiError])

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      setLoading(false)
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
    setLoading(true)
    setMobile(phone)
    sendOTP(phone, countryCode)
  }

  return { isLoading, submitDetails }
}
