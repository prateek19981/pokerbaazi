import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { TourneyList, GenericErrorLottie } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'

import { GAME_LIST_TYPE, LOBBY_TYPE } from '@constants'
import { useIsFocused } from '@react-navigation/native'

interface FreerollsTourneyListProps {
  navigation: any
}

export const FreerollsTourneyList: React.FunctionComponent<FreerollsTourneyListProps> = observer((props) => {
  const store = useStores()
  const isFocused = useIsFocused()

  const { isLoading, list, isFailed } = store.HomeTourneysListStore
  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const fetchData = useRef(async() => {
    await store.HomeTourneysListStore.fetchTourneys(LOBBY_TYPE.PRACTICE_GAME)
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
    (async () => {
      if (store.isLobbyConnected && isFocused) {
        await store.HomeTourneysListStore.fetchTourneys(LOBBY_TYPE.PRACTICE_GAME)
        setFetchingData(false)
      }
    }) ()
  }, [store.isLobbyConnected, isFocused])

  useEffect(() => {
    return () => {
      store.HomeTourneysListStore.clearList()
    }
  }, [])

  return (
    <>
      {
        isFailed
          ? <GenericErrorLottie
          detail={translate(`emptyStateMessages.noInternetAvailable`)}
          actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
          lottieSource={images['image_no_internet']}
          onPress={fetchData}
          isLottie={false}
          isImage={true}
        />
          : (
            <TourneyList
              tabFocused={props.navigation.isFocused()}
              tourneyList={list}
              onRefresh={onRefresh}
              isRefreshing={isRefreshing}
              isPlaceholderVisible={isFetchingData || isLoading}
              banners={store?.AppConfigStore?.freeRollList}
              listType={GAME_LIST_TYPE.FREE_ROLL}
            />)
      }
    </>
  )
})
