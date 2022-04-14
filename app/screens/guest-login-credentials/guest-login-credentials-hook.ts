import { useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { addLoginEvent, Device, FlowType, getSignInParams, isEmail, MfaType, enableBiometricsOnLogin } from '@utils'
import { ActivateLegacy } from '../../services/firebase-oauth/types/legacy-user/acitvate-legacy'

export const useLoginCredentials = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const store = useStores()
  const navigation = useNavigation()

  const onEnableBiometrics = async () => {
    store.BiometricsStore.onEnableBiometrics()
  }

  const submitLoginDetails = async (emailUsername: string, password: string) => {
    setLoading(true)
    let keyType: 'email' | 'username'
    if (isEmail(emailUsername)) {
      keyType = 'email'
    } else {
      keyType = 'username'
    }

    const signInParams = await getSignInParams()
    const creds = {
      userKey: emailUsername,
      pass: password,
      key_type: keyType,
      extras: { ...signInParams },
    }
    try {
      const apiStatus = await store.AuthStore.signInCreds(creds)
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign in success. MFA not required. Redirecting user to dashboard
        const isLoginSuccess = await store.AuthStore.login()
        if (isLoginSuccess) {
          await store.AuthStore.saveCredentials(creds.userKey, creds.pass)
          addLoginEvent('signUpInMethods.signInCredentials').then(() => {})
          const { biometricsConfig } = store.AppStaticConfigStore
          biometricsConfig?.enabled && enableBiometricsOnLogin(onEnableBiometrics)
        } else {
          setLoading(false)
        }
      } else {
        if (apiStatus && typeof apiStatus === 'object') {
          if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
            navigation.navigate(Device.isSchool ? 'PokerSchoolGuestOneTimePassword' : 'GuestOneTimePassword', {
              creds,
              apiStatus,
              phoneNo: apiStatus.userInfo?.phno?.number,
              flowType: FlowType.SignInCredential,
              mfaType: MfaType.CustomMfa,
            })
          } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
            navigation.navigate(Device.isSchool ? 'PokerSchoolGuestOneTimePassword' : 'GuestOneTimePassword', {
              creds,
              apiStatus,
              phoneNo: apiStatus.userInfo?.phno?.number,
              flowType: FlowType.SignInCredential,
              mfaType: MfaType.CustomMfa,
            })
          } else if ('errCode' in apiStatus) {
            if (apiStatus.errCode === 124) {
              // phoneNotVerified
              const activateCreds: ActivateLegacy = {
                key_type: creds.key_type,
                userKey: creds.userKey,
                pass: creds.pass,
              }
              navigation.navigate(Device.isSchool ? 'PokerSchoolGuestActivateLegacyUser' : 'GuestActivateLegacyUser', { activateCreds })
            } else if (apiStatus.errCode === 422089) {
              navigation.navigate(Device.isSchool ? 'PokerSchoolGuestPasswordExpired' : 'GuestPasswordExpired', { userKey: creds.userKey, keyType: creds['key_type'] })
            }
          }
        }
        setLoading(false)
      }
    } catch (apiError) {
      setLoading(false)
    }
  }

  return { isLoading, submitLoginDetails }
}
