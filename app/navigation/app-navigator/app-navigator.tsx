import React, { useEffect } from 'react'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { SwitchTabsNavigator } from '../home-navigator/switch-tabs-navigator'
import { AppLaunchStackNavigator } from '../home-navigator/app-launch-stack-navigator'

const SwitchStackNavigator = observer((props) => {
  const store = useStores()

  if (store.AppStateStore.appLaunchChecksComplete) {
    return <SwitchTabsNavigator {...props} />
  }

  return <AppLaunchStackNavigator {...props} />
})

export const RootNavigator = SwitchStackNavigator
