import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { GameList } from '../../../components/game-list/game-list'
import { CashGamesGroupList } from '../../../models/home-cash-games/home-cash-games-list'

interface FreerollGamesListProps {
  navigation: any
}

export const FreerollsGamesList: React.FunctionComponent<FreerollGamesListProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { isLoading, filteredList, fetch, subscribe, clearList } = store.HomeCashGamesGroups

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const timer = useRef(null)

  const self = useRef({
    isLoading,
    isRefreshing,
    unsubscribe: null,
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing

  const onPress = useRef((item) => {
    const { isLoading, isRefreshing } = self

    if (!isLoading || !isRefreshing) {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  }).current

  const onRefresh = useRef(async () => {
    try {
      setRefreshing(true)
      await fetch('practiceGame')
    } finally {
      setRefreshing(false)
    }
  }).current

  useEffect(() => {
    if (store.PokerTables.isTransitionComplete) {
      store.PokerTables.setTransitionComplete(false)
    }
  }, [])

  useEffect(() => {
    return () => {
      clearList()
    }
  }, [clearList])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      self.unsubscribe = await subscribe('practiceGame')

      // fix: transition animation
      timer.current = setTimeout(() => {
        setMount(true)
      }, 200)
    })

    return () => {
      task.cancel()
      clearTimeout(timer.current)
      if (self.unsubscribe) {
        self.unsubscribe()
      }
    }
  }, [self, subscribe])

  const isPlaceholderVisible = !isMount || isLoading

  return (
    <GameList
      isLoading={isLoading}
      isRefreshing={isRefreshing}
      isPlaceholderVisible={isPlaceholderVisible}
      list={filteredList}
      onRefresh={onRefresh}
      onItemPress={onPress}
    />
  )
})
