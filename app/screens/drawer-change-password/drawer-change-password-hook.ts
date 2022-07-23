import { useEffect, useRef, useState } from 'react'

import { useStores } from '@models'
import { getSignInParams } from '@utils'

import { ERROR_CODES } from '../../services/account-api/network/api-error-code'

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
  const store = useStores()

  const [isLoading, setLoading] = useState<boolean>(false)

  const submitDetails = async (uuid, currentPassword, newPassword, otp) => {
    // const isMounted = useIsMounted()
    setLoading(true)
    const signInParams = await getSignInParams()
    const firebaseIdToken = await store.AuthStore.getFirebaseIdToken()
    const apiStatus = await store.AuthStore.changePassword({
      'uuid': uuid,
      'otp': otp,
      'password': newPassword,
      'old_password': currentPassword,
      'fingerprint_id': signInParams.device_fingerprint,
      'firebase_token': firebaseIdToken
    })
    if (typeof apiStatus === 'boolean' && apiStatus) {
      // change password success
      store.OtpStore.toggleOTPDialog(screenId, false)
      setTimeout(() => store.AuthStore.logout(), 500)
      setLoading(false)
    } else if (apiStatus) {
      const handledErrors = [
        ERROR_CODES.OTP_INCORRECT,
        ERROR_CODES.OTP_LIMIT_EXCEED,
        ERROR_CODES.OTP_EXPIRED,
        ERROR_CODES.INVALID_TOKEN,
      ]
      if (apiStatus && !handledErrors.includes(apiStatus)) {
        // Show error message and redirect back user to parent screen
        if (apiStatus && apiStatus === ERROR_CODES.INVALID_TOKEN) {
          store.OtpStore.toggleOTPDialog(screenId, false)
          store.AuthStore.logout()
          return
        }
        setLoading(false)
        store.OtpStore.setOtpError(true)
        return
      }
      store.OtpStore.toggleOTPDialog(screenId, false)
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
