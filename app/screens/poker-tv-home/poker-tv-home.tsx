import React, { useEffect } from 'react'
import { PokerTvTopNavigator } from '../../navigation/poker-tv-navigator'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import NetInfo from '@react-native-community/netinfo'
import { useFocusEffect } from '@react-navigation/core'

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
  const tab = props.route.params?.tab

  useEffect(() => {
    if (store?.PokerTvStore.showPokerTvTransitionFirstTime) {
      store?.PokerTvStore?.setShowPokerTvTransition?.(true)
    }
    const unsubscribe = NetInfo.addEventListener(state => {
      const hasInternet = (state.isConnected ?? false) && (state.isInternetReachable ?? true)
      store.PokerTvStore.setHasInternet(hasInternet)
    })

    return (): void => unsubscribe()
  }, [])

  useFocusEffect(() => {
    store.AudioPlayerStore.setPlaying(false)
    return (): void => {
      store.AudioPlayerStore.setPlaying()
    }
  })

  return (
    <PokerTvTopNavigator tab={tab} />
  )
}
)