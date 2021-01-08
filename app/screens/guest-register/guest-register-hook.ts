import { useSignUpCred } from '../../services/firebase-oauth/react-hooks'
import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { FlowType, getMessage, getPhoneNumberWithCountryCode, getSignUpParams, MfaType } from '@utils'
import { USER_ALREADY_EXIST } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { useNavigation } from '@react-navigation/native'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'

export const useRegisterHook = () => {
  const navigation = useNavigation()
  const { apiError, apiStatus, creds, setCreds } = useSignUpCred()
  const [isLoading, setIsloading] = useState<boolean>(false)
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (typeof apiStatus === 'boolean' && apiStatus) {
        await rootStore.AuthDetails.login()
        if (!unmounted) setIsloading(false)
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'CUSTOM_MFA') {
        setIsloading(false)
        navigation.navigate('GuestOneTimePassword', {
          creds,
          phoneNo: creds.phno,
          flowType: FlowType.SignUpCredential,
          mfaType: MfaType.CustomMfa,
        })
      } else if (typeof apiStatus === 'object' && !!apiStatus && apiStatus.mfa_flow === 'FIREBASE_MFA') {
        setIsloading(false)
        navigation.navigate('GuestOneTimePassword', {
          creds,
          phoneNo: creds.phno,
          flowType: FlowType.SignUpCredential,
          mfaType: MfaType.FirebaseMfa,
        })
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (!!apiError && 'errCode' in apiError) {
      if (apiError.errCode === USER_ALREADY_EXIST.errCode) {
        addSnackbar('User already exist', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        addSnackbar(getMessage(apiError.errCode), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
    } else if (apiError) {
      console.log("Error in sign up credentials", apiError)
      addSnackbar("Server error", SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
    }
    setIsloading(false)
  }, [apiError])

  // This will return random uuid of type 4, It will be used as password
  // Once server upgraded, this should be removed
  const getRandomUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0
      const v = c === 'x' ? r : (r & 0x3 | 0x8)
      return v.toString(16)
    })
  }

  const submitDetails = async (phoneNumber, email, username, inviteCode?) => {
    const signUpParams = await getSignUpParams(inviteCode)
    setIsloading(true)
    // FIXME: Need to remove name and password from payload, once server upgraded
    setCreds({
      email: email,
      name: '',
      username: username,
      pass: getRandomUUID(),
      phno: getPhoneNumberWithCountryCode(phoneNumber),
      extras: { ...signUpParams },
    })
  }

  return { isLoading, submitDetails }
}
