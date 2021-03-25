import { useState } from 'react'
import { Errs } from '../oauth-errors'
import { sendOtp, signInOtp, signUpOtp } from '../signup-in-otp'
import { SignUpFlowTypes } from '../api-types'
import { SignUpOtp } from '../types/sign-up/sign-up-otp'

export function useSignUpOTP() {
  const [apiStatus, setStatus] = useState<SignUpFlowTypes>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  const sendOTP = (phoneNo, countryCode) => {

    // Clearing exising apiStatus
    setStatus(null)

    sendOtp(phoneNo, countryCode, false).subscribe({
      error(err) {
        setApiErr(err)
      },
      next(val) {
        setStatus(val)
      },
    })
  }

  const signUpWithOTP = (payload: SignUpOtp) => {
    signUpOtp(payload).subscribe({
      error(err) {
        setApiErr(err)
      },
      next(val) {
        if (val) setStatus(val)
      },
    })
  }

  return { apiStatus, apiError, sendOTP, signUpWithOTP }
}
