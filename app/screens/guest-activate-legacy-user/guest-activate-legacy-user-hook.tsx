import { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import { countryCode, FlowType, getMessage, MfaType } from '@utils'
import { useActivateLegacyUser } from '../../services/firebase-oauth/react-hooks/activate-legacy-user'
import { ActivateSendOtp } from '../../services/firebase-oauth/types/legacy-user/activate-send-otp'
import { ActivateLegacyReponse } from '../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'

export const useActivateLegacyUserHook = (creds) => {
  const { apiStatus, apiError, init, sendOTP } = useActivateLegacyUser()
  const [mobile, setMobile] = useState('')
  const [isLoading, setLoading] = useState<boolean>(false)
  const [loadingInit, setLoadingInit] = useState<boolean>(false)
  const [initFailed, setInitFailed] = useState<boolean>(false)
  const [initCreds, setInitCreds] = useState<any>()
  const [userInfo, setUserInfo] = useState<ActivateLegacyReponse>()
  const navigation = useNavigation()
  const rootStore = useStores()
  const { showSnackbar } = rootStore.ToasterStore

  const submitDetails = (phoneNumber) => {
    setLoading(true)
    const payload: ActivateSendOtp = {
      'phno': phoneNumber,
      'user_id': userInfo.user_id,
      'nonce': userInfo.nonce,
      'transaction_key': userInfo.transaction_key
    }
    setMobile(phoneNumber)
    sendOTP(payload)
  }

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === 45444) {
        // Transaction timed out, initiating transaction again
        setInitFailed(true)
        init(initCreds)
      } else {
        showSnackbar({ status: SnackbarStatus.ERROR, error: getMessage(apiError) }, { translate: false, priority: ToasterPriority.HIGH })
        setLoading(false)
      }
    }
  }, [apiError])

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      setLoading(false)
      if (apiStatus && typeof apiStatus === 'object') {
        if ('initStatus' in apiStatus && apiStatus.initStatus === 'INIT_SUCCESS') {
          setUserInfo(apiStatus.userInfo)
          setLoadingInit(false)
          if (initFailed) submitDetails(mobile)
          setInitFailed(false)
        } else if ('mfa_flow' in apiStatus && apiStatus.mfa_flow === 'CUSTOM_MFA') {
          navigation.navigate('GuestOneTimePassword', {
            flowType: FlowType.ActivateLegacyUser,
            mfaType: MfaType.CustomMfa,
            phoneNo: mobile,
            userInfo: { ...userInfo, phno: { 'number': mobile, 'country_code': countryCode } },
            creds
          })
        } else if ('mfa_flow' in apiStatus && apiStatus.mfa_flow === 'FIREBASE_MFA') {
          navigation.navigate('GuestOneTimePassword', {
            flowType: FlowType.ActivateLegacyUser,
            mfaType: MfaType.FirebaseMfa,
            phoneNo: mobile,
            userInfo,
            creds
          })
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  const initActivateLegacyUser = (creds) => {
    setLoadingInit(true)
    setInitCreds(creds)
    setInitFailed(false)
    init(creds)
  }

  return { isLoading, loadingInit, submitDetails, initActivateLegacyUser, userInfo }
}
