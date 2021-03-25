import { useEffect, useState } from 'react'
import { SignUpFlowTypes } from '../api-types'
import { SignInCredentials } from '../types/sign-in/sign-in-credentials'
import { Errs } from '../oauth-errors'
import { signInCreds } from '../signup-in-creds'

/**
 * User Sign In credential Hook
 * manages the Sign in Flow state
 * Can be reused by other functional components
 * triggers api call when setCreds function called
 * set the apiStatus and apiError after api call
 * these variables will be used to render the UI respectively
 * @author yogesh chatutrvedi [Yogesh.chaturvedi@moonshinetechnoloy.com]
 * */
export function useSignInCred() {
  const [apiStatus, setStatus] = useState<SignUpFlowTypes>(null)
  const [creds, setCreds] = useState<SignInCredentials>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  // read the value from mobx state tree here
  // if the user exist set the status to DONE

  useEffect(() => {
    // call the back end API
    if (!creds)
      return

    signInCreds(creds).subscribe({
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
