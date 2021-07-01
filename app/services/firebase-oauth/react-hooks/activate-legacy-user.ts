import { useEffect, useState } from 'react'
import { ActivateLegacyUserStatus, signInMfaRequiredType, SignUpFlowTypes } from '../api-types'
import { SignInCredentials } from '../types/sign-in/sign-in-credentials'
import { Errs } from '../oauth-errors'
import { initActivateLegacyUser, sendOtpActivateLegacyUser, updateActivateLegacyUser } from '../legacy-user'
import { ActivateLegacy } from '../types/legacy-user/acitvate-legacy'
import { ActivateLegacyReponse } from '../types/legacy-user/activate-legacy-reponse'
import { ActivateUpdate } from '../types/legacy-user/activate-update'
import { ActivateSendOtp } from '../types/legacy-user/activate-send-otp'

export function useActivateLegacyUser() {
  const [apiStatus, setStatus] = useState<ActivateLegacyUserStatus>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  const init = (payload: ActivateLegacy) => {
    initActivateLegacyUser(payload).subscribe({
      error(err) {
        setApiErr(err)
      },
      next(val) {
        setStatus({ initStatus: 'INIT_SUCCESS', userInfo: val })
      },
    })
  }

  const sendOTP = (payload: ActivateSendOtp) => {
    sendOtpActivateLegacyUser(payload).subscribe({
      error(err) {
        setApiErr(err)
      },
      next(val) {
        setStatus(val)
      },
    })
  }

  const update = (creds, userInfo, otp: string, extras?) => {
    const payload: ActivateUpdate = {
      'userKey': creds.userKey,
      'pass': creds.pass,
      'key_type': creds.key_type,
      'mfa_code': otp,
      'nonce': userInfo.nonce,
      'transaction_key': userInfo.transaction_key,
      'user_id': userInfo.user_id,
      'mfa_channels': {
        'phno': {
          'number': userInfo.phno.number,
          'country_code': userInfo.phno.country_code,
        },
        'email': userInfo.email,
      },
    }
    if (extras) payload.extras = extras
    updateActivateLegacyUser(payload).subscribe({
      error(err) {
        // console.error(err.errCode, err.errMessage)
        setApiErr(err)
      },
      next(val) {
        setStatus(val)
      },
    })
  }

  return { apiStatus, apiError, init, sendOTP, update }

}
