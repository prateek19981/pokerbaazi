import * as React from 'react'
import { useEffect } from 'react'
import { styles } from './guest-auto-logout.styles'
import { InternetAutoLogout } from '@components'
// import { useNavigation } from '@react-navigation/native'
// import { useStores } from '@models'
// import { observer } from 'mobx-react-lite'

export interface GuestAutoLogoutProps {}

export const GuestAutoLogout: React.FunctionComponent<GuestAutoLogoutProps> = () => {

  // const navigation = useNavigation()
  // const rootStore = useStores()
  //
  // if (rootStore.redirectRoute !== 'GuestAutoLogout') {
  //   navigation.navigate(rootStore.redirectRoute)
  //   return null
  // }

  return (<InternetAutoLogout/>)
}
