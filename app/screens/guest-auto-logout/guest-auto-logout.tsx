import * as React from 'react'
import { useEffect } from 'react'
import { styles } from './guest-auto-logout.styles'
import { InternetAutoLogout } from '@components'

export interface GuestAutoLogoutProps {}

export const GuestAutoLogout: React.FunctionComponent<GuestAutoLogoutProps> = () => {
  return (<InternetAutoLogout/>)
}
