import { useEffect, useState } from 'react'
import { PHONE_NOT_VERIFIED, USER_NOT_FOUND } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useSignInOTP } from '../../services/firebase-oauth/react-hooks'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { countryCode, FlowType, getMessage, getPhoneNumberWithCountryCode, MfaType } from '@utils'
import { ActivateLegacy } from '../../services/firebase-oauth/types/legacy-user/acitvate-legacy'
import { useActivateLegacyUser } from '../../services/firebase-oauth/react-hooks/activate-legacy-user'
import { ActivateSendOtp } from '../../services/firebase-oauth/types/legacy-user/activate-send-otp'
import { ActivateLegacyReponse } from '../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'
import { Sentry } from '@services'

export const useActivateLegacyUserHook = (creds) => {
  const { apiStatus, apiError, init, sendOTP, update } = useActivateLegacyUser()
  const [mobile, setMobile] = useState('')
  const [isLoading, setIsloading] = useState<boolean>(false)
  const [loadingInit, setLoadingInit] = useState<boolean>(false)
  const [initFailed, setInitFailed] = useState<boolean>(false)
  const [initCreds, setInitCreds] = useState<any>()
  const [userInfo, setUserInfo] = useState<ActivateLegacyReponse>()
  const navigation = useNavigation()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  const submitDetails = (phoneNumber) => {
    setIsloading(true)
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
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        setIsloading(false)
      }
      Sentry.log('Authentication - Activate : user key = ' + initCreds?.userKey + ', error = ' + JSON.stringify(apiError))
    }
  }, [apiError])

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      setIsloading(false)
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
