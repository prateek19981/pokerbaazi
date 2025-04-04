import React, { useEffect, useRef } from 'react'
import { PokerTvTopNavigator } from '../../navigation/poker-tv-navigator'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface PokerTvHomeProps {
  route: {
    params: {
      tab?: string
    }
  }
  params: {
    tab?: string
  }
}

export const PokerTvHome = observer((props: PokerTvHomeProps) => {
  const store = useStores()
  const getHomeScreenData = useRef(async (section = '') => {
    await store.PokerTvStore.fetchPokerTvHomeData(section, store.AppStateStore.appLanguage)
  }).current

  useEffect(() => {
    if (store?.PokerTvStore.showPokerTvTransitionFirstTime){
      store?.PokerTvStore?.setShowPokerTvTransition?.(true)
    }
  }, [])

  return (
    <PokerTvTopNavigator getHomeScreenData={getHomeScreenData} {...props} />
  )
}
)