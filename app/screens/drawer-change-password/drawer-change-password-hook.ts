import { useEffect, useState } from 'react'

import { useStores } from '@models'
import { getSignInParams } from '@utils'
import { translate } from '@translate'

import { INVALID_TOKEN, OTP_VALIDATION, PASSWORD_VALIDATION } from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '@constants'
import { useChangePassword } from '../../services/firebase-oauth/react-hooks/change-password'

const screenId = 'ChangePassword'
export const useUpdatePassword = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const { apiError, apiStatus, setCreds } = useChangePassword()
  const rootStore = useStores()
  const { showSnackbar } = rootStore.ToasterStore
  const { toggleOTPDialog, setOtpError } = rootStore.OtpStore

  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (apiStatus) {
        if (typeof apiStatus === 'boolean') {
          showSnackbar({ status: SnackbarStatus.SUCCESS, error: 'accountApi.changePasswordSuccess' })
          toggleOTPDialog(screenId, false)
          setTimeout(() => rootStore.AuthStore.logout(), 500)
          if (!unmounted) setLoading(false)
        } else {
          toggleOTPDialog(screenId, false)
          setLoading(false)
          showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.changePasswordFailed' })
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === 422036) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.changePasswordInvalidCurrentPassword' })
      } else if ('errCode' in apiError && apiError.errCode === 422037) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.samePassword' })
      } else if ('errCode' in apiError && apiError.errCode === OTP_VALIDATION.errCode) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.forgotPasswordWrongOtp' })
        setLoading(false)
        setOtpError(true)
        return
      } else if ('errCode' in apiError && apiError.errCode === 422123) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.otpVerificationExceeded' })
        setLoading(false)
        setOtpError(true)
        return
      } else if ('errCode' in apiError && apiError.errCode === 422124) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.otpExpired' })
        setLoading(false)
        setOtpError(true)
        return
      } else if ('errCode' in apiError && apiError.errCode === INVALID_TOKEN.errCode) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.authTokenExpired' })
        toggleOTPDialog(screenId, false)
        rootStore.AuthStore.logout()
        return
      } else if ('errCode' in apiError && apiError.errCode === PASSWORD_VALIDATION.errCode) {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.invalidNewPassword' })
      } else {
        showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.changePasswordFailed' })
      }
    }
    toggleOTPDialog(screenId, false)
    setLoading(false)
  }, [apiError])

  const submitDetails = async (uuid, currentPassword, newPassword, otp) => {
    setLoading(true)
    const signInParams = await getSignInParams()
    const firebaseIdToken = await rootStore.AuthStore.getFirebaseIdToken()
    setCreds({
      'uuid': uuid,
      'otp': otp,
      'password': newPassword,
      'old_password': currentPassword,
      'fingerprint_id': signInParams.device_fingerprint,
      'firebase_token': firebaseIdToken
    })
  }

  return { isLoading, submitDetails }
}
