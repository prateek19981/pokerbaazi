import React, { useEffect } from 'react'
import { NativeModules } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Hansel } from '@services'

export const HanselComponent: React.FunctionComponent<any> = observer(() => {
  const store = useStores()
  const hanselScreenName = store.NavigationState.currentRouteName

  useEffect(() => {
    NativeModules.HanselRn.onUnsetScreen()
    NativeModules.HanselRn.onSetScreen(hanselScreenName)
    Hansel.trackEvent('page_load', { pageName: hanselScreenName })
  }, [hanselScreenName])

  return null
})
