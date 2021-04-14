import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { FlowType, getMessage, getSignInParams, isEmail, MfaType } from '@utils'
import { useSignInCred } from '../../services/firebase-oauth/react-hooks'
import {
  INVALID_CREDENTIALS,
  PASSWORD_EXPIRED,
  PHONE_NOT_VERIFIED,
  USER_NOT_FOUND,
} from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { ActivateLegacy } from '../../services/firebase-oauth/types/legacy-user/acitvate-legacy'
import { useUpdatePassword } from '../../services/firebase-oauth/react-hooks/update-password'
import { Sentry } from '@services'

export const useUpdateExpiredPassword = () => {
  const [isLoading, setIsloading] = useState<boolean>(false)
  const { apiError, apiStatus, creds, setCreds } = useUpdatePassword()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore
  const navigation = useNavigation()

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      setIsloading(false)
      if (apiStatus) {
        if (typeof apiStatus === 'boolean') {
          navigation.navigate('GuestResetPasswordSuccess')
          if (!unmounted) setIsloading(false)
        } else {
          addSnackbar('Password update failed, Server error', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === INVALID_CREDENTIALS.errCode) {
        addSnackbar('Invalid current password', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
      Sentry.log('Authentication - Password Expired: user key = ' + creds?.userKey + ', error = ' + JSON.stringify(apiError))
    }
    setIsloading(false)
  }, [apiError])

  const submitDetails = async (userKey, keyType, currentPassword, newPassword) => {
    setIsloading(true)
    const signInParams = await getSignInParams()
    setCreds({
      "userKey": userKey,
      "pass": currentPassword,
      "new_pass": newPassword,
      "key_type": keyType,
    })
  }

  return { isLoading, submitDetails }
}
