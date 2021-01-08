import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { FlowType, getMessage, getSignInParams, isEmail, MfaType } from '@utils'
import { useSignInCred } from '../../services/firebase-oauth/react-hooks'
import { USER_NOT_FOUND } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'

export const useLoginCredentials = () => {
  const [isLoading, setIsloading] = useState<boolean>(false)
  const { apiError, apiStatus, creds, setCreds } = useSignInCred()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore
  const navigation = useNavigation()

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (typeof apiStatus === 'boolean' && apiStatus) {
        // Sign in success. MFA not required. Redirecting user to dashboard
        await rootStore.AuthDetails.login()
        await rootStore.AuthDetails.saveCredentials(creds.userKey, creds.pass)
        if (!unmounted) setIsloading(false)
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'CUSTOM_MFA') {
        setIsloading(false)
        navigation.navigate('GuestOneTimePassword', {
          creds,
          apiStatus,
          phoneNo: `+${apiStatus.userInfo.phno}`,
          flowType: FlowType.SignInCredential,
          mfaType: MfaType.CustomMfa,
        })
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'FIREBASE_MFA') {
        setIsloading(false)
        navigation.navigate('GuestOneTimePassword', {
          creds,
          apiStatus,
          phoneNo: apiStatus.userInfo.phno,
          flowType: FlowType.SignInCredential,
          mfaType: MfaType.CustomMfa,
        })
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (!!apiError && 'errCode' in apiError) {
      // If, user account not found, redirecting to signup flow
      if (apiError.errCode === USER_NOT_FOUND.errCode) {
        addSnackbar('User not found', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        addSnackbar(getMessage(apiError.errCode), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
    } else if (apiError) {
      addSnackbar("Server error", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      console.log("Error in sign in credentials", apiError)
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
