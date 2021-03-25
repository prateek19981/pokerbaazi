import { useState } from 'react'
import { Errs } from '../oauth-errors'
import { sendOtp, signInOtp } from '../signup-in-otp'
import { SignInOtp } from '../types/sign-in/sign-in-otp'
import { SignUpFlowTypes } from '../api-types'

export function useSignInOTP() {
  const [apiStatus, setStatus] = useState<SignUpFlowTypes>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  const sendOTP = (phoneNo, countryCode) => {

    // Clearing exising apiStatus
    setStatus(null)

    sendOtp(phoneNo, countryCode).subscribe({
      error(err) {
        setApiErr(err)
      },
      next(val) {
        setStatus(val)
      },
    })
  }

  const signInWithOTP = (payload: SignInOtp) => {
    signInOtp(payload).subscribe({
      error(err) {
        // console.log("Error in sign in with OTP", err, JSON.stringify(err))
        setApiErr(err)
      },
      next(val) {
        if (val) setStatus(val)
      },
    })
  }

  return { apiStatus, apiError, sendOTP, signInWithOTP }
}
