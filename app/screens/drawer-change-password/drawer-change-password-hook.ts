import { useEffect, useRef, useState } from 'react'

import { useStores } from '@models'
import { getSignInParams } from '@utils'
import { translate } from '@translate'

import { INVALID_TOKEN, OTP_VALIDATION, PASSWORD_VALIDATION } from '../../services/firebase-oauth/oauth-errors/err-codes'

const screenId = 'ChangePassword'
export function useIsMounted() {
  const isMounted = useRef(false)
  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
    }
  }, [])
  return isMounted.current
}

export const useUpdatePassword = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const rootStore = useStores()
  const { toggleOTPDialog, setOtpError } = rootStore.OtpStore
  const { changePassword } = rootStore.AuthStore

  const submitDetails = async (uuid, currentPassword, newPassword, otp) =>{
    // const isMounted = useIsMounted()
    setLoading(true)
    const signInParams = await getSignInParams()
    const firebaseIdToken = await rootStore.AuthStore.getFirebaseIdToken()
    const apiStatus = await changePassword({
      'uuid': uuid,
      'otp': otp,
      'password': newPassword,
      'old_password': currentPassword,
      'fingerprint_id': signInParams.device_fingerprint,
      'firebase_token': firebaseIdToken
    })
    if (typeof apiStatus === 'boolean' && apiStatus) {
      // change password success
      toggleOTPDialog(screenId, false)
      setTimeout(() => rootStore.AuthStore.logout(), 500)
      setLoading(false)
    } else if (apiStatus) {
      const handledErrors = [422006 /* forgotPasswordWrongOtp */, 422123 /* otpVerificationExceeded */, 422124/* Otp otpExpired */, 401002/* Invalid Token */]
      if (apiStatus && !handledErrors.includes(apiStatus)) {
        // Show error message and redirect back user to parent screen
        if (apiStatus && apiStatus === INVALID_TOKEN.errCode) {
          toggleOTPDialog(screenId, false)
          rootStore.AuthStore.logout()
          return
        }
        setLoading(false)
        setOtpError(true)
        return
      }
      toggleOTPDialog(screenId, false)
      setLoading(false)
    }
    // isMounted &&
    setLoading(false)

    /* setCreds({
      'uuid': uuid,
      'otp': otp,
      'password': newPassword,
      'old_password': currentPassword,
      'fingerprint_id': signInParams.device_fingerprint,
      'firebase_token': firebaseIdToken
    }) */
  }

  return { isLoading, submitDetails }
}
