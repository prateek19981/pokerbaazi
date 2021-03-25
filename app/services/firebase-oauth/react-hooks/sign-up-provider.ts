import { useEffect, useState } from "react"
import { SignUpFlowTypes } from "../api-types"
import { SignInCredentials } from "../types/sign-in/sign-in-credentials"
import { Errs } from "../oauth-errors"
import { signInCreds } from "../signup-in-creds"
import { SignInProviders } from "../types/sign-in/sign-in-providers"
import { signInProviders, signUpProviders } from "../signup-in-providers"
import { SignUpProviders } from "../types/sign-up/sign-up-providers"

/**
 * User Sign Up provider Hook
 * manages the Sign up Flow state
 * Can be reused by other functional components
 * triggers api call when setCreds function called
 * set the apiStatus and apiError after api call
 * these variables will be used to render the UI respectively
 * @author yogesh chatutrvedi [Yogesh.chaturvedi@moonshinetechnoloy.com]
 * */
export function useSignUpProvider() {
  const [apiStatus, setStatus] = useState<SignUpFlowTypes>(null)
  const [creds, setCreds] = useState<SignUpProviders>(null)
  const [apiError, setApiErr] = useState<any>(null)

  useEffect(() => {
    // call the back end API
    if (!creds)
      return

    signUpProviders(creds).subscribe({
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
