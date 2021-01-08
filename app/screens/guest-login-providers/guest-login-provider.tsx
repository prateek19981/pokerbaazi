import * as React from 'react'
import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { useNavigation } from '@react-navigation/native'
import { useSignInProvider } from '../../services/firebase-oauth/react-hooks'
import { USER_NOT_FOUND } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { FlowType, getMessage, getSignInParams, MfaType } from '@utils'
import { SocialLogin } from '../../components/social-login/social-login'

const BUTTON_ACTIVE_OPACITY = 0.6
const MAX_LENGTH = 10

export interface GuestLoginProviderProps {
}

export const GuestLoginProvider: React.FunctionComponent<GuestLoginProviderProps> = (props) => {
  const rootStore = useStores()
  const [isLoading, setIsLoading] = useState(false)
  const [provider, setProvider] = useState('')
  const { addSnackbar } = rootStore.ToasterStore

  const { apiError, apiStatus, creds, setCreds } = useSignInProvider()
  const navigation = useNavigation()

  // This will show the toast message during errors
  useEffect(() => {
    if (!!apiError && 'errCode' in apiError) {
      if (apiError.errCode === USER_NOT_FOUND.errCode) {
        addSnackbar('User not found', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        addSnackbar(getMessage(apiError.errCode), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
    } else if (apiError) {
      console.log("Error in sign provider", apiError)
      addSnackbar("Server error", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
    }
    setIsLoading(false)
  }, [apiError])

  // This is used for login with providers
  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign in success. MFA not required. Redirecting user to dashboard
        await rootStore.AuthDetails.login()
        if (!unmounted) setIsLoading(false)
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'CUSTOM_MFA') {
        setIsLoading(false)
        navigation.navigate('GuestOneTimePassword', {
          phoneNo: apiStatus.userInfo.phno,
          flowType: FlowType.SignInProvider,
          mfaType: MfaType.CustomMfa,
          creds,
        })
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'FIREBASE_MFA') {
        setIsLoading(false)
        navigation.navigate('GuestOneTimePassword', {
          phoneNo: apiStatus.userInfo.phno,
          flowType: FlowType.SignInProvider,
          mfaType: MfaType.FirebaseMfa,
          creds,
        })
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  // This is called when we click on providers button
  const signIn = async (fireBaseToken: string, provider: 'google' | 'facebook', user) => {
    setIsLoading(true)
    setProvider(provider)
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
