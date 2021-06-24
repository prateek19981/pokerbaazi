import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { getMessage, getSignInParams } from '@utils'
import {
  INVALID_TOKEN,
  OTP_VALIDATION,
  PASSWORD_VALIDATION,
} from '../../services/firebase-oauth/oauth-errors/err-codes'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { useChangePassword } from '../../services/firebase-oauth/react-hooks/change-password'
import { SnackbarStatusEnum } from '../../models/constants'
import { translate } from '@translate'

const ScreenID = 'ChangePassword'
export const useUpdatePassword = () => {
  const [isLoading, setIsloading] = useState<boolean>(false)
  const { apiError, apiStatus, creds, setCreds } = useChangePassword()
  const rootStore = useStores()
  const { addSnackbar } = rootStore.ToasterStore
  const navigation = useNavigation()
  const { toggleOTPDialog, setOtpError } = rootStore.OtpStore
  useEffect(() => {
    let unmounted = false
    ;(async () => {
      if (apiStatus) {
        if (typeof apiStatus === 'boolean') {
          addSnackbar(translate('accountApi.changePasswordSuccess'), SnackbarStatus.SUCCESS, true, SnackbarDuration.MEDIUM)
          toggleOTPDialog(ScreenID, false)
          setTimeout(() => rootStore.AuthDetails.logout(), 500)
          if (!unmounted) setIsloading(false)
        } else {
          toggleOTPDialog(ScreenID, false)
          setIsloading(false)
          addSnackbar(translate('accountApi.changePasswordFailed'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        }
      }
    })()
    return () => { unmounted = true }
  }, [apiStatus])

  useEffect(() => {
    if (apiError) {
      if ('errCode' in apiError && apiError.errCode === 422036) {
        addSnackbar(translate('accountApi.changePasswordInvalidCurrentPassword'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else if ('errCode' in apiError && apiError.errCode === 422037) {
        addSnackbar(translate('accountApi.samePassword'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else if ('errCode' in apiError && apiError.errCode === OTP_VALIDATION.errCode) {
        addSnackbar(translate('accountApi.forgotPaswordWrongOtp'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        setIsloading(false)
        setOtpError(true)
        return
      } else if ('errCode' in apiError && apiError.errCode === 422123) {
        addSnackbar(translate('accountApi.otpVerificationExceeded'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        setIsloading(false)
        setOtpError(true)
        return
      } else if ('errCode' in apiError && apiError.errCode === 422123) {
        addSnackbar(translate('accountApi.otpExpired'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        setIsloading(false)
        setOtpError(true)
        return
      } else if ('errCode' in apiError && apiError.errCode === INVALID_TOKEN.errCode) {
        addSnackbar(translate('authApi.authTokenExpired'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        toggleOTPDialog(ScreenID, false)
        rootStore.AuthDetails.logout()
        return
      } else if ('errCode' in apiError && apiError.errCode === PASSWORD_VALIDATION.errCode) {
        addSnackbar(translate('accountApi.invalidNewPassword'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      } else {
        addSnackbar(translate('accountApi.changePasswordFailed'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
      }
    }
    toggleOTPDialog(ScreenID, false)
    setIsloading(false)
  }, [apiError])

  const submitDetails = async (uuid, currentPassword, newPassword, otp) => {
    setIsloading(true)
    const signInParams = await getSignInParams()
    const firebaseIdToken = await rootStore.AuthDetails.getFirebaseIdToken()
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
