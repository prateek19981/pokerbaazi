import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { addLoginEvent, FlowType, getMessage, getSignInParams, isEmail, MfaType } from '@utils'
import { useSignInCred } from '../../services/firebase-oauth/react-hooks'
import { PASSWORD_EXPIRED, PHONE_NOT_VERIFIED } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import { ActivateLegacy } from '../../services/firebase-oauth/types/legacy-user/acitvate-legacy'

export const useLoginCredentials = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const { apiError, apiStatus, creds, setCreds } = useSignInCred()
  const store = useStores()
  const { showSnackbar } = store.ToasterStore
  const navigation = useNavigation()

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign in success. MFA not required. Redirecting user to dashboard
        const isLoginSuccess = await store.AuthStore.login()
        if (isLoginSuccess) {
          await store.AuthStore.saveCredentials(creds.userKey, creds.pass)
          addLoginEvent('signUpInMethods.signInCredentials').then(() => {})
        }
        if (!unmounted) setLoading(false)
      } else if (apiStatus && typeof apiStatus === 'object') {
        if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          setLoading(false)
          navigation.navigate('GuestOneTimePassword', {
            creds,
            apiStatus,
            phoneNo: apiStatus.userInfo?.phno?.number,
            flowType: FlowType.SignInCredential,
            mfaType: MfaType.CustomMfa,
          })
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          setLoading(false)
          navigation.navigate('GuestOneTimePassword', {
            creds,
            apiStatus,
            phoneNo: apiStatus.userInfo?.phno?.number,
            flowType: FlowType.SignInCredential,
            mfaType: MfaType.CustomMfa,
          })
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === PHONE_NOT_VERIFIED.errCode) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: "Phone number is not verified, Please verify once." }, { translate: false, priority: ToasterPriority.HIGH })
        const activateCreds: ActivateLegacy = {
          'key_type': creds.key_type,
          'userKey': creds.userKey,
          'pass': creds.pass,
        }
        navigation.navigate('GuestActivateLegacyUser', { activateCreds })
      } else if ('errCode' in apiError && apiError.errCode === PASSWORD_EXPIRED.errCode) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: "Password is expired, Please change your password." }, { translate: false, priority: ToasterPriority.HIGH })
        navigation.navigate('GuestPasswordExpired', { userKey: creds.userKey, keyType: creds['key_type'] })
      } else {
        showSnackbar({ status: SnackbarStatus.ERROR, error: getMessage(apiError) }, { translate: false, priority: ToasterPriority.HIGH })
      }
    }
    setLoading(false)
  }, [apiError])

  const submitDetails = async (emailUsername: string, password: string) => {
    setLoading(true)
    let keyType: 'email' | 'username'
    if (isEmail(emailUsername)) {
      keyType = 'email'
    } else {
      keyType = 'username'
    }

    const signInParams = await getSignInParams()
    setCreds({
      "userKey": emailUsername,
      "pass": password,
      "key_type": keyType,
      "extras": { ...signInParams },
    })
  }

  return { isLoading, submitDetails }
}
