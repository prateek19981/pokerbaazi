import { useEffect, useState } from 'react'
import { Errs } from '../oauth-errors'
import { UpdatePass } from '../types/legacy-user/update-pass'
import { updatePassword } from '../legacy-user'

export function useUpdatePassword() {
  const [apiStatus, setStatus] = useState<boolean>(null)
  const [creds, setCreds] = useState<UpdatePass>(null)
  const [apiError, setApiErr] = useState<Errs | Error>(null)

  useEffect(() => {
    // call the back end API
    if (!creds)
      return

    updatePassword(creds).subscribe({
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
