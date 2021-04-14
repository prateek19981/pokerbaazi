import * as React from 'react'
import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { useNavigation } from '@react-navigation/native'
import { useSignInProvider } from '../../services/firebase-oauth/react-hooks'
import {
  EMAIL_NOT_VERIFIED,
  PHONE_NOT_VERIFIED,
  USER_NOT_FOUND,
} from '../../services/firebase-oauth/oauth-errors/err-codes'
import { addLoginEvent, FlowType, getLoginMethod, getMessage, getSignInParams, MfaType } from '@utils'
import { SocialLogin } from '../../components/social-login/social-login'
import { ActivateLegacy } from '../../services/firebase-oauth/types/legacy-user/acitvate-legacy'
import { Sentry } from '@services'

const BUTTON_ACTIVE_OPACITY = 0.6
const MAX_LENGTH = 10

export interface GuestLoginProviderProps {
}

export const GuestLoginProvider: React.FunctionComponent<GuestLoginProviderProps> = (props) => {
  const rootStore = useStores()
  const [isLoading, setIsLoading] = useState(false)
  const [provider, setProvider] = useState('')
  const [user, setUser] = useState(null)
  const { addSnackbar } = rootStore.ToasterStore

  const { apiError, apiStatus, creds, setCreds } = useSignInProvider()
  const navigation = useNavigation()

  // This will show the toast message during errors
  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === USER_NOT_FOUND.errCode) {
        navigation.navigate('GuestRegisterMoreDetails', {
          provider: creds.provider,
          firebaseToken: creds.firebase_token,
          phoneNumber: user.phoneNumber,
          email: user.email,
        })
      } else if ('errCode' in apiError && apiError.errCode === EMAIL_NOT_VERIFIED.errCode) {
        addSnackbar('Email is not verified, please login using mobile number/credentials', SnackbarStatus.ERROR, true, SnackbarDuration.LONG)
        navigation.navigate('GuestLoginCredentials')
      } else if ('errCode' in apiError && apiError.errCode === PHONE_NOT_VERIFIED.errCode) {
        addSnackbar("Phone number is not verified, Please verify once.", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        const activateCreds: ActivateLegacy = {
          'firebase_token': creds.firebase_token,
          'provider': creds.provider,
        }
        navigation.navigate('GuestActivateLegacyUser', { activateCreds })
      } else {
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        // console.log("Error in sign in credentials", JSON.stringify(apiError))
      }
      Sentry.log('Authentication - Login Provider:  error = ' + JSON.stringify(apiError))
    }
    setIsLoading(false)
  }, [apiError])

  // This is used for login with providers
  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (apiStatus && typeof apiStatus === 'object') {
        if ('status' in apiStatus) {
          await rootStore.AuthDetails.saveFirebaseToken(apiStatus.customToken)
          // Sign in success. MFA not required. Redirecting user to dashboard
          await rootStore.AuthDetails.login()
          addLoginEvent(getLoginMethod(provider)).then(() => {})
          if (!unmounted) setIsLoading(false)
        } else if (apiStatus.mfa_flow === 'CUSTOM_MFA') {
          setIsLoading(false)
          navigation.navigate('GuestOneTimePassword', {
            phoneNo: apiStatus.userInfo.phno.number,
            flowType: FlowType.SignInProvider,
            mfaType: MfaType.CustomMfa,
            creds,
          })
        } else if (apiStatus.mfa_flow === 'FIREBASE_MFA') {
          setIsLoading(false)
          navigation.navigate('GuestOneTimePassword', {
            phoneNo: apiStatus.userInfo.phno.number,
            flowType: FlowType.SignInProvider,
            mfaType: MfaType.FirebaseMfa,
            creds,
          })
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  // This is called when we click on providers button
  const signIn = async (fireBaseToken: string, provider: 'google' | 'facebook', user) => {
    setIsLoading(true)
    setProvider(provider)
    setUser(user)
    const signInParams = await getSignInParams()
    setCreds(
      {
        'firebase_token': fireBaseToken,
        'provider': provider,
        'extras': { ...signInParams },
      },
    )
  }

  return (
    <SocialLogin onProcess={signIn}
      isLoadingGoogle={provider === 'google' && isLoading}
      isLoadingFacebook={provider === 'facebook' && isLoading}
    />
  )
}
