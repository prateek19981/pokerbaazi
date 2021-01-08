import { useRef, useState } from 'react'
import { Errs } from '../oauth-errors'
import { Observable } from 'rxjs'
import { sendOtp, signInOtp } from '../sign-in-otp'
import { SignInOtp } from '../types/sign-in/sign-in-otp'
import { SignUpFlowTypes } from '../api-types'

export function useSignInOTP() {
  const [apiStatus, setStatus] = useState<SignUpFlowTypes>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)
  const signIn = useRef<(code: string) => Observable<boolean>>(null)

  const sendOTP = (phoneNo) => {

    // Clearing exising apiStatus
    setStatus(null)

    sendOtp(phoneNo).subscribe({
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
        setApiErr(err)
      },
      next(val) {
        if (val) setStatus(val)
      },
    })
  }

  return { apiStatus, apiError, sendOTP, signInWithOTP }
}
