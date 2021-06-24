import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { getMessage, getSignInParams } from '@utils'
import { INVALID_CREDENTIALS } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { useForgetPassword } from '../../services/firebase-oauth/react-hooks/forget-password'
import { translate } from '@translate'

export const useResetPassword = () => {
  const [isLoading, setIsloading] = useState<boolean>(false)
  const { apiError, apiStatus, creds, setCreds } = useForgetPassword()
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
          addSnackbar('Password reset failed, Server error', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === INVALID_CREDENTIALS.errCode) {
        addSnackbar('Invalid current password', SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else if ('errCode' in apiError && apiError.errCode === 422123) {
        addSnackbar(translate('accountApi.otpVerificationExceeded'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else if ('errCode' in apiError && apiError.errCode === 422123) {
        addSnackbar(translate('accountApi.otpExpired'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        addSnackbar(getMessage(apiError), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
    }
    setIsloading(false)
  }, [apiError])

  const submitDetails = async (uuid, password, otp) => {
    setIsloading(true)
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
