import React, { useEffect } from 'react'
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

export const PokerTvHome = observer((props: PokerTvHomeProps) => {
  const store = useStores()
  const { appLanguage } = store.AppStateStore

  const getHomeScreenData = async () => {
    await store.PokerTvStore.fetchPokerHomeData('', appLanguage)
  }

  useEffect(() => {
    getHomeScreenData()
  }, [appLanguage])

  return (
    <>
      <ScreenHeader showBackButton={false} containerStyle={styles.HeaderStyle} />
      <PokerTvTopNavigator {...props} />
    </>
  )
})
