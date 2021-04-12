import { useEffect, useState } from 'react'
import { Errs } from '../oauth-errors'
import { sendOtp, signInOtp, signUpOtp } from '../signup-in-otp'
import { SignUpFlowTypes } from '../api-types'
import { SignUpOtp } from '../types/sign-up/sign-up-otp'

export function useSignUpOTP() {
  const [apiStatus, setStatus] = useState<SignUpFlowTypes>(null)
  const [creds, setCreds] = useState<SignUpOtp>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  // read the value from mobx state tree here
  // if the user exist set the status to DONE

  useEffect(() => {
    // call the back end API
    if (!creds)
      return

    signUpOtp(creds).subscribe({
      error(err) {
        // console.error(err.errCode, err.errMessage)
        setApiErr(err)
      },
      next(val) {
        setStatus(val)
      }
    })
  }, [creds])

  return { apiStatus, creds, apiError, setCreds }
}
