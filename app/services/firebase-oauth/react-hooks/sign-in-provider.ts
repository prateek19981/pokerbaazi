import { useEffect, useState } from 'react'
import { SignUpFlowTypes } from '../api-types'
import { Errs } from '../oauth-errors'
import { SignInProviders } from '../types/sign-in/sign-in-providers'
import { signInProviders } from '../signup-in-providers'

/**
 * User Sign In provider Hook
 * manages the Sign in Flow state
 * Can be reused by other functional components
 * triggers api call when setCreds function called
 * set the apiStatus and apiError after api call
 * these variables will be used to render the UI respectively
 * @author yogesh chatutrvedi [Yogesh.chaturvedi@moonshinetechnoloy.com]
 * */
export function useSignInProvider() {
  const [apiStatus, setStatus] = useState<SignUpFlowTypes>(null)
  const [creds, setCreds] = useState<SignInProviders>(null)
  const [apiError, setApiErr] = useState<Error | Errs>(null)

  useEffect(() => {
    // call the back end API
    if (!creds) return

    // Clearing exising apiStatus
    setStatus(null)

    signInProviders(creds).subscribe({
      error(err) {
        // console.log(err.errCode, err.errMessage, err)
        setApiErr(err)
      },
      next(val) {
        setStatus(val)
      },
    })
  }, [creds])

  return { apiStatus, creds, apiError, setCreds }
}
