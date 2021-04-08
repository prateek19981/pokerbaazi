import { useState } from 'react'
import { Errs } from '../oauth-errors'
import { sendOtp, signInOtp, signUpOtp } from '../signup-in-otp'
import { SignUpFlowTypes } from '../api-types'
import { SignUpOtp } from '../types/sign-up/sign-up-otp'
import { checkUser } from '../signup-in-creds'
import { CheckUser } from '../types/others/check-user'
import { USER_ALREADY_EXIST } from '../oauth-errors/err-codes'

export function useSignUpOTP() {
  const [apiStatus, setStatus] = useState<SignUpFlowTypes>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  const sendOTP = (payload: SignUpOtp, countryCode) => {

    // Clearing exising apiStatus
    setStatus(null)
    const checkUserPayload: CheckUser = {
      phno: String(payload.phno.number),
      email: payload.email,
      username: payload.username
    }
    checkUser(checkUserPayload).subscribe({
      error(err) {
        setApiErr(err)
      },
      next(val) {
        if (val) {
          setApiErr(USER_ALREADY_EXIST)
        } else {
          sendOtp(payload.phno.number, countryCode, false).subscribe({
            error(err) {
              setApiErr(err)
            },
            next(val) {
              setStatus(val)
            },
          })
        }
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
