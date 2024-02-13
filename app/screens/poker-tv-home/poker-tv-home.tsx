import React, { useRef } from 'react'
import { PokerTvTopNavigator } from '../../navigation/poker-tv-navigator'
import { useStores } from '@models'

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

export const PokerTvHome = (props: PokerTvHomeProps) => {
  const store = useStores()
  const getHomeScreenData = useRef(async (section = '') => {
    await store.PokerTvStore.fetchPokerTvHomeData(section, store.AppStateStore.appLanguage)
  }).current

  return (
    <>
      <PokerTvTopNavigator getHomeScreenData={ getHomeScreenData} {...props} />
    </>
  )
}
