import { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { countryCode, FlowType, getMessage, MfaType } from '@utils'
import { ActivateSendOtp } from '../../../services/firebase-oauth/types/legacy-user/activate-send-otp'
import { ActivateLegacyReponse } from '../../../services/firebase-oauth/types/legacy-user/activate-legacy-reponse'
import { DEFAULT_MFA, SERVER_MFA_SUPPORT } from '../../../services/firebase-oauth/config'

export const useActivateLegacyUserHook = (creds) => {
  const [mobile, setMobile] = useState('')
  const [isLoading, setLoading] = useState<boolean>(false)
  const [loadingInit, setLoadingInit] = useState<boolean>(false)
  const [initFailed, setInitFailed] = useState<boolean>(false)
  const [initCreds, setInitCreds] = useState<any>()
  const [userInfo, setUserInfo] = useState<ActivateLegacyReponse>()
  const navigation = useNavigation()
  const rootStore = useStores()
  const { showSnackbar } = rootStore.ToasterStore
  const { sendOtpLegacyUser, initLegacyUser } = rootStore.AuthStore

  const submitDetails = async (phoneNumber) => {
    setLoading(true)
    const payload: ActivateSendOtp = {
      'phno': phoneNumber,
      'user_id': userInfo.user_id,
      'nonce': userInfo.nonce,
      'transaction_key': userInfo.transaction_key,
    }
    setMobile(phoneNumber)
    // sendOTP(payload)
    const apiStatus = await sendOtpLegacyUser(payload)
    if (apiStatus && apiStatus === 45444) {
      // Transaction timed out, initiating transaction again
      setInitFailed(true)
      // eslint-disable-next-line @typescript-eslint/no-use-before-define
      init(initCreds)
    } else if (apiStatus && typeof apiStatus === 'object') {
      if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
        navigation.navigate('GuestOneTimePassword', {
          flowType: FlowType.ActivateLegacyUser,
          mfaType: MfaType.CustomMfa,
          phoneNo: phoneNumber,
          userInfo: {
            ...userInfo,
            phno: { 'number': userInfo.phno.number, 'country_code': userInfo.phno.country_code },
          },
          creds,
        })
      } else {
        navigation.navigate('GuestOneTimePassword', {
          flowType: FlowType.ActivateLegacyUser,
          mfaType: MfaType.FirebaseMfa,
          phoneNo: phoneNumber,
          userInfo,
          creds,
        })
      }
    } else {
      setLoading(false)
    }
  }
  const init = async (creds) => {
    const apiStatus = await initLegacyUser(creds)
    if (apiStatus.status === 'ok') {
      setUserInfo(apiStatus.data/* {
        'user_id': apiStatus.data.user_id,
        'nonce': apiStatus.data.nonce,
        'transaction_key': apiStatus.data.transaction_key,
      } */)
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
          phno: { 'number': apiStatus.data.phno.number, 'country_code': apiStatus.data.phno.country_code },
        },
        creds,
      })
    } else {
      navigation.navigate('GuestOneTimePassword', {
        flowType: FlowType.ActivateLegacyUser,
        mfaType: MfaType.FirebaseMfa,
        phoneNo: apiStatus.data.phno.number,
        userInfo,
        creds,
      })
    }
    if (apiStatus && apiStatus === 45444) {
      // Transaction timed out, initiating transaction again
      setInitFailed(true)
      init(initCreds)
    }
    setLoading(false)
  }

  const initActivateLegacyUser = async (creds) => {
    setLoadingInit(true)
    setInitCreds(creds)
    setInitFailed(false)
    init(creds)
  }

  return { isLoading, loadingInit, submitDetails, initActivateLegacyUser, userInfo }
}
