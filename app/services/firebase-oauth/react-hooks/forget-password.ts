import { useEffect, useState } from 'react'
import { Errs } from '../oauth-errors'
import { forgetPassword } from '../legacy-user'
import { ForgetPassword } from '../types/legacy-user/forget-password'

export function useForgetPassword() {
  const [apiStatus, setStatus] = useState<boolean>(null)
  const [creds, setCreds] = useState<ForgetPassword>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  useEffect(() => {
    // call the back end API
    if (!creds)
      return

    forgetPassword(creds).subscribe({
      error(err) {
        setApiErr(err)
      },
      next(val) {
        setStatus(val)
      }
    })
  }, [creds])

  return { apiStatus, creds, apiError, setCreds }

}
