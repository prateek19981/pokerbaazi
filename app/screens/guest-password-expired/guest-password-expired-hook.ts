import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { getMessage } from '@utils'
import { INVALID_CREDENTIALS } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '@constants'
import { useUpdatePassword } from '../../services/firebase-oauth/react-hooks/update-password'

export const useUpdateExpiredPassword = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const { apiError, apiStatus, setCreds } = useUpdatePassword()
  const store = useStores()
  const { addSnackbar } = store.ToasterStore
  const navigation = useNavigation()

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      setLoading(false)
      if (apiStatus) {
        if (typeof apiStatus === 'boolean') {
          navigation.navigate('GuestResetPasswordSuccess')
          if (!unmounted) setLoading(false)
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
    }
    setLoading(false)
  }, [apiError])

  const submitDetails = async (userKey, keyType, currentPassword, newPassword) => {
    setLoading(true)
    setCreds({
      "userKey": userKey,
      "pass": currentPassword,
      "new_pass": newPassword,
      "key_type": keyType,
    })
  }

  return { isLoading, submitDetails }
}
