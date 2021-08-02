import { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'

import { addRegisterEvent, countryCode, FlowType, getMessage, getSignUpParams, MfaType, TRACK_EVENTS, trackCustomEventHansel } from '@utils'
import { useStores } from '@models'
import { SNACKBAR_STATUS, SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'

import { DEVICE_ALREADY_GOT_REFER_BENEFITS, REFER_FROM_SAME_DEVICE, USER_ALREADY_EXIST } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useSignUpOTP } from '../../services/firebase-oauth/react-hooks'

export const useRegisterHook = () => {
  const navigation = useNavigation()
  const { apiError, apiStatus, creds, setCreds } = useSignUpOTP()
  const [isLoading, setLoading] = useState<boolean>(false)
  const [validationErrors, setValidationErrors] = useState({})
  const store = useStores()
  const { showSnackbar } = store.ToasterStore

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (typeof apiStatus === 'boolean' && apiStatus) {
        const isLoginSuccess = await store.AuthStore.login()
        if (isLoginSuccess) {
          addRegisterEvent('signUpInMethods.signUpNormal', creds.extras["sign_up_code"]).then(() => {})
        }
        if (!unmounted) setLoading(false)
      } else if (apiStatus && typeof apiStatus === 'object') {
        if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          setLoading(false)
          navigation.navigate('GuestOneTimePassword', {
            creds,
            phoneNo: creds.phno.number,
            flowType: FlowType.SignUpCredential,
            mfaType: MfaType.CustomMfa,
          })
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          setLoading(false)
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
      trackCustomEventHansel(TRACK_EVENTS.USER_REGISTRATION_FAILED, apiError)
      if ('errCode' in apiError && apiError.errCode === USER_ALREADY_EXIST.errCode) {
        if (apiError.data && apiError.data.length !== 0) {
          const error = {}
          apiError.data.forEach(field => {
            if (field === 'username') {
              error['username'] = 'This username is already taken. Try a different one'
            } else if (field === 'phno') {
              error['phno'] = 'Mobile no. already registered. Please try to log in'
            } else {
              showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: getMessage(apiError) }, { translate: false, priority: ToasterPriority.HIGH })
            }
          })
          setValidationErrors(error)
        } else {
          showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: getMessage(apiError) }, { translate: false, priority: ToasterPriority.HIGH })
        }
      } else if (
        'errCode' in apiError && (apiError.errCode === DEVICE_ALREADY_GOT_REFER_BENEFITS.errCode ||
        apiError.errCode === REFER_FROM_SAME_DEVICE.errCode)
      ) {
        showSnackbar({ status: SNACKBAR_STATUS.REQUESTED, error: getMessage(apiError) }, { translate: false, priority: ToasterPriority.HIGH })
        creds?.extras['sign_up_code'] && delete creds.extras.sign_up_code
        setCreds({ ...creds })
      } else {
        showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: getMessage(apiError) }, { translate: false, priority: ToasterPriority.HIGH })
      }
    }
    setLoading(false)
  }, [apiError])

  const submitDetails = async (phoneNumber, username, inviteCode?) => {
    setLoading(true)
    // Resetting validation errors
    setValidationErrors({})
    const signUpParams = await getSignUpParams(inviteCode)
    setCreds({
      'username': username,
      'phno': { 'number': Number(phoneNumber), 'country_code': countryCode },
      'extras': { ...signUpParams },
    })
  }

  return { isLoading, submitDetails, validationErrors }
}
