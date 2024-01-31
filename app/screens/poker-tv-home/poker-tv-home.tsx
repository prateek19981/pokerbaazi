import React, { useEffect, useRef } from 'react'
import { ScreenHeader, CustomView } from '@components'
import { PokerTvTopNavigator } from '../../navigation/poker-tv-navigator'
import { styles } from './poker-tv-home.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface PokerTvHomeProps {
  route: {
    params: {
      tab?: string,
    }
  }
}

export const PokerTvHome = (props: PokerTvHomeProps) => {
  const store = useStores()

  const getHomeScreenData = useRef(async (section = '') => {
    await store.PokerTvStore.fetchPokerHomeData('', store.AppStateStore.appLanguage)
  }).current

  return (
    <>
      <ScreenHeader showBackButton={false} containerStyle={styles.HeaderStyle} />
      <PokerTvTopNavigator getHomeScreenData={ getHomeScreenData} {...props} />
    </>
  )
}
