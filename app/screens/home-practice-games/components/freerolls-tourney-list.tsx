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

  const { isLoading, list, isFailed } = store.HomeTourneysList

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const unsubscribe = useRef(null)

  const fetchData = useRef(async() => {
    await store.HomeTourneysList.fetch(LobbyType.practiceGame)
  }).current

  const onRefresh = useRef(async () => {
    try {
      setRefreshing(true)
      await fetchData()
    } finally {
      setRefreshing(false)
    }
  }).current

  useEffect(() => {
    if (store.isLobbyConnected) {
      InteractionManager.runAfterInteractions(async () => {
        unsubscribe.current = await store.HomeTourneysList.subscribe(LobbyType.practiceGame)
        setFetchingData(false)
      })
    } else {
      unsubscribe.current && unsubscribe.current()
    }
  }, [store.isLobbyConnected])

  useEffect(() => {
    return () => {
      unsubscribe.current && unsubscribe.current()
      store.HomeTourneysList.clearList()
    }
  }, [])

  return (
    <>
      {isFailed
        ? <InternetError onPress={fetchData} />
        : <TourneyList
          tourneyList={list.slice()}
          onRefresh={onRefresh}
          isRefreshing={isRefreshing}
          isPlaceholderVisible={isFetchingData || isLoading}
        />}
    </>
  )
})
