import { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { countryCode, FlowType, MfaType } from '@utils'
import { ActivateLegacy } from '../../../services/firebase-oauth/types/legacy-user/acitvate-legacy'
import { ActivateSendOtp } from '../../../services/firebase-oauth/types/legacy-user/activate-send-otp'
import { ActivateLegacyReponse } from '../../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'
import { DEFAULT_MFA, SERVER_MFA_SUPPORT } from '../../../services/firebase-oauth/config'

export const useActivateLegacyUserHook = (creds: ActivateLegacy): {
  isLoading: boolean
  userInfo: ActivateLegacyReponse | undefined
  submitDetails: (phoneNumber: string) => Promise<void>
  loadingInit: boolean
  initActivateLegacyUser: (credentials: ActivateLegacy) => void
} => {
  const [mobile, setMobile] = useState('')
  const [isLoading, setLoading] = useState<boolean>(false)
  const [loadingInit, setLoadingInit] = useState<boolean>(false)
  const [initFailed, setInitFailed] = useState<boolean>(false)
  const [initCreds, setInitCreds] = useState<ActivateLegacy>()
  const [userInfo, setUserInfo] = useState<ActivateLegacyReponse>()
  const navigation = useNavigation()
  const rootStore = useStores()
  const { sendOtpLegacyUser, initLegacyUser } = rootStore.AuthStore

  const submitDetails = async (phoneNumber: string): Promise<void> => {
    setLoading(true)
    const payload: ActivateSendOtp = {
      'phno': phoneNumber,
      'user_id': userInfo?.user_id || '',
      'nonce': userInfo?.nonce || '',
      'transaction_key': userInfo?.transaction_key || ''
    }
    setMobile(phoneNumber)
    // sendOTP(payload)
    const apiStatus = await sendOtpLegacyUser(payload)
    if (apiStatus && apiStatus === 45444) {
      // Transaction timed out, initiating transaction again
      setInitFailed(true)
      // eslint-disable-next-line @typescript-eslint/no-use-before-define,no-use-before-define
      init(initCreds as ActivateLegacy)
    } else if (apiStatus && typeof apiStatus === 'object') {
      if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
        setLoading(false)
        navigation.navigate('GuestOneTimePassword', {
          flowType: FlowType.ActivateLegacyUser,
          mfaType: MfaType.CustomMfa,
          phoneNo: phoneNumber,
          userInfo: {
            ...userInfo,
            phno: { 'number': phoneNumber, 'country_code': countryCode }
          },
          creds
        })
      } else {
        setLoading(false)
        navigation.navigate('GuestOneTimePassword', {
          flowType: FlowType.ActivateLegacyUser,
          mfaType: MfaType.FirebaseMfa,
          phoneNo: phoneNumber,
          userInfo,
          creds
        })
      }
    } else {
      setLoading(false)
    }
  }
  const init = async (credentials: ActivateLegacy): Promise<void> => {
    const apiStatus = await initLegacyUser(credentials)
    if (apiStatus.status === 'ok') {
      setUserInfo(apiStatus.data)
      setLoadingInit(false)
      if (initFailed) submitDetails(mobile)
      setInitFailed(false)
    } else if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
      navigation.navigate('GuestOneTimePassword', {
        flowType: FlowType.ActivateLegacyUser,
        mfaType: MfaType.CustomMfa,
        phoneNo: apiStatus.data.phno.number,
        userInfo: {
          ...userInfo,
          phno: { 'number': apiStatus.data.phno.number, 'country_code': apiStatus.data.phno.country_code }
        },
        credentials
      })
    } else {
      navigation.navigate('GuestOneTimePassword', {
        flowType: FlowType.ActivateLegacyUser,
        mfaType: MfaType.FirebaseMfa,
        phoneNo: apiStatus.data.phno.number,
        userInfo,
        credentials
      })
    }
    if (apiStatus && apiStatus === 45444) {
      // Transaction timed out, initiating transaction again
      setInitFailed(true)
      init(initCreds as ActivateLegacy)
    }
    setLoading(false)
  }

  const initActivateLegacyUser = (credentials: ActivateLegacy): void => {
    setLoadingInit(true)
    setInitCreds(credentials)
    setInitFailed(false)
    init(credentials)
  }

  return { isLoading, loadingInit, submitDetails, initActivateLegacyUser, userInfo }
}
