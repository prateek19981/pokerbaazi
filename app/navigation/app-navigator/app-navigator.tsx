import React, { useEffect } from 'react'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { SwitchTabsNavigator } from '../home-navigator/switch-tabs-navigator'
import { AppLaunchStackNavigator } from '../home-navigator/app-launch-stack-navigator'
import { configureModalCallbacks } from '@baazi-games/rn-components-swipe-modal/src/swipe-modal'

const SwitchStackNavigator = observer((props) => {
  const store = useStores()

  configureModalCallbacks({
    onOpen: store.AppStateStore.onModalOpen,
    onClose: store.AppStateStore.onModalClose
  })

  if (store.AppStateStore.appLaunchChecksComplete) {
    return <SwitchTabsNavigator {...props} />
  }

  return <AppLaunchStackNavigator {...props} />
})

export const RootNavigator = SwitchStackNavigator
