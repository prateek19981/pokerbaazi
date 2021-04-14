import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { addLoginEvent, FlowType, getLoginMethod, getMessage, getSignInParams, isEmail, MfaType } from '@utils'
import { useSignInCred } from '../../services/firebase-oauth/react-hooks'
import {
  PASSWORD_EXPIRED,
  PHONE_NOT_VERIFIED,
  USER_NOT_FOUND,
} from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { ActivateLegacy } from '../../services/firebase-oauth/types/legacy-user/acitvate-legacy'
import { Sentry } from '@services'

export const useLoginCredentials = () => {
  const [isLoading, setIsloading] = useState<boolean>(false)
  const { apiError, apiStatus, creds, setCreds } = useSignInCred()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore
  const navigation = useNavigation()

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (apiStatus && typeof apiStatus === 'object') {
        if ('status' in apiStatus) {
          // Sign in success. MFA not required. Redirecting user to dashboard
          await rootStore.AuthDetails.login()
          await rootStore.AuthDetails.saveCredentials(creds.userKey, creds.pass)
          await rootStore.AuthDetails.saveFirebaseToken(apiStatus.customToken)
          addLoginEvent('signUpInMethods.signInCredentials').then(() => {})
          if (!unmounted) setIsloading(false)
        } else if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          setIsloading(false)
          navigation.navigate('GuestOneTimePassword', {
            creds,
            apiStatus,
            phoneNo: apiStatus.userInfo?.phno?.number,
            flowType: FlowType.SignInCredential,
            mfaType: MfaType.CustomMfa,
          })
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          setIsloading(false)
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
        addSnackbar("Phone number is not verified, Please verify once.", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        const activateCreds: ActivateLegacy = {
          'key_type': creds.key_type,
          'userKey': creds.userKey,
          'pass': creds.pass,
        }
        navigation.navigate('GuestActivateLegacyUser', { activateCreds })
      } else if ('errCode' in apiError && apiError.errCode === PASSWORD_EXPIRED.errCode) {
        addSnackbar("Password is expired, Please change your password.", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        navigation.navigate('GuestPasswordExpired', { userKey: creds.userKey, keyType: creds['key_type'] })
      } else {
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
      Sentry.log('Authentication - Login credentials: user key = ' + creds?.userKey + ', error = ' + JSON.stringify(apiError))
    }
    setIsloading(false)
  }, [apiError])

  const submitDetails = async (emailUsername: string, password: string) => {
    setIsloading(true)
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
