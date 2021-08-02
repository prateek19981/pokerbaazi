import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { getMessage, getSignInParams } from '@utils'
import { INVALID_CREDENTIALS } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import { useForgetPassword } from '../../services/firebase-oauth/react-hooks/forget-password'
import { translate } from '@translate'

export const useResetPassword = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const { apiError, apiStatus, setCreds } = useForgetPassword()
  const store = useStores()
  const { showSnackbar } = store.ToasterStore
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
          showSnackbar({ status: SnackbarStatus.ERROR, error: 'Password reset failed, Server error' }, { translate: false, priority: ToasterPriority.HIGH })
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === INVALID_CREDENTIALS.errCode) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'Invalid current password' }, { translate: false, priority: ToasterPriority.HIGH })
      } else if ('errCode' in apiError && apiError.errCode === 422123) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.otpVerificationExceeded' }, { priority: ToasterPriority.HIGH })
      } else if ('errCode' in apiError && apiError.errCode === 422123) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.otpExpired' }, { priority: ToasterPriority.HIGH })
      } else {
        showSnackbar({ status: SnackbarStatus.ERROR, error: getMessage(apiError) }, { translate: false, priority: ToasterPriority.HIGH })
      }
    }
    setLoading(false)
  }, [apiError])

  const submitDetails = async (uuid, password, otp) => {
    setLoading(true)
    const signInParams = await getSignInParams()
    setCreds({
      uuid,
      password,
      otp,
      'fingerprint_id': signInParams.device_fingerprint,
    })
  }

  return { isLoading, submitDetails }
}
