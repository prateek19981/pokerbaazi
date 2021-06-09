import { useEffect, useState } from 'react'
import { Errs } from '../oauth-errors'
import { changePassword } from '../legacy-user'
import { ChangePassword } from '../types/legacy-user/change-password'

export function useChangePassword() {
  const [apiStatus, setStatus] = useState<boolean>(null)
  const [creds, setCreds] = useState<ChangePassword>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  useEffect(() => {
    // call the back end API
    if (!creds)
      return

    changePassword(creds).subscribe({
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
