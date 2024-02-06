import React, { useRef } from 'react'
import { ScreenHeader } from '@components'
import { PokerTvTopNavigator } from '../../navigation/poker-tv-navigator'
import { styles } from './poker-tv-home.styles'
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
      <ScreenHeader showBackButton={false} containerStyle={styles.HeaderStyle} />
      <PokerTvTopNavigator getHomeScreenData={ getHomeScreenData} {...props} />
    </>
  )
}
