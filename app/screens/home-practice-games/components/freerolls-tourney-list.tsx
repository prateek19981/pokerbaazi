import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { InteractionManager, StyleSheet, Vibration, View, ViewStyle } from 'react-native'
import { InternetError } from '../../../components/internet-error/internet-error'
import { LoadProgress } from '../../../components/load-progress/load-progress'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { TourneyList } from '../../../components/tourney-list/tourney-list'
import { LobbyType } from '../../../models/constants'

interface FreerollTourneyListProps {
  navigation: any
}

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

})

export const FreerollsTourneyList: React.FunctionComponent<FreerollTourneyListProps> = observer((props) => {
  const store = useStores()

  const { isLoading, list, fetch, subscribe, clearList, isTimeoutError } = store.HomeTourneysList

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

  const onRefresh = useRef(async () => {
    try {
      setRefreshing(true)
      await fetch(LobbyType.practiceGame)
    } finally {
      setRefreshing(false)
    }
  }).current

  useEffect(() => {
    return () => {
      clearList()
    }
  }, [clearList])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      self.unsubscribe = await subscribe(LobbyType.practiceGame)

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
    <TourneyList
      tourneyList={list.slice()}
      onRefresh={onRefresh}
      isRefreshing={isRefreshing}
      isPlaceholderVisible={isPlaceholderVisible}
    />
  )
})
