import React, { useEffect, useRef, useState } from 'react'
import { InteractionManager } from 'react-native'
import { observer } from 'mobx-react-lite'

import { TourneyList, GenericErrorLottie } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'

import { LobbyType } from '../../../models/constants'

interface FreerollsTourneyListProps {
  navigation: any
}

export const FreerollsTourneyList: React.FunctionComponent<FreerollsTourneyListProps> = observer((props) => {
  const store = useStores()

  const { isLoading, list, isFailed } = store.HomeTourneysListStore
  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const fetchData = useRef(async() => {
    await store.HomeTourneysListStore.fetchTourneys(LobbyType.practiceGame)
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
        await store.HomeTourneysListStore.fetchTourneys(LobbyType.practiceGame)
        setFetchingData(false)
      })
    }
    return () => {
      store.HomeTourneysListStore.clearList()
    }
  }, [store.isLobbyConnected])

  return (
    <>
      {isFailed
        ? <GenericErrorLottie
          detail={translate(`emptyStateMessages.noInternetAvailable`)}
          actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
          lottieSource={images['image_no_internet']}
          onPress={fetchData}
          isLottie={false}
          isImage={true}
        />
        : <TourneyList
          tabFocused={props.navigation.isFocused()}
          tourneyList={list}
          onRefresh={onRefresh}
          isRefreshing={isRefreshing}
          isPlaceholderVisible={isFetchingData || isLoading}
        />}
    </>
  )
})
