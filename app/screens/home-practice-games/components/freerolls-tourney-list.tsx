import React, { useCallback, useEffect, useRef, useState } from "react"
import { observer } from "mobx-react-lite"

import { GenericErrorLottie, TinyCarouselReanimated, TourneyList } from "@components"
import { useStores } from "@models"
import { translate } from "@translate"
import { images } from "@utils"

import { GAME_LIST_TYPE, LOBBY_TYPE } from "@constants"
import { useFocusEffect } from "@react-navigation/native"

interface FreerollsTourneyListProps {
  navigation: any
}

export const FreerollsTourneyList: React.FunctionComponent<FreerollsTourneyListProps> = observer((props) => {
  const store = useStores()

  const { list, isFailed } = store.HomeTourneysListStore
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const fetchTourneyList = useRef(async (isRefreshing = false) => {
    const loaderSetter = isRefreshing ? setRefreshing : setIsLoading
    loaderSetter(true)
    const isSuccess = await store.HomeTourneysListStore.fetchTourneys(LOBBY_TYPE.PRACTICE_GAME)
    if (isSuccess) {
      loaderSetter(false)
    }
  }).current

  const onTourneyRefresh = useRef(() => {
    fetchTourneyList(true)
  }).current

  useFocusEffect(useCallback(() => { // Why to use useFocusEffect here
    if (store.isLobbyConnected) {
      fetchTourneyList(false)
    }
  }, [store.isLobbyConnected]))

  useEffect(() => {
    if (store.isLobbyConnected) {
      fetchTourneyList(false)
    }
  }, [store.isLobbyConnected])

  useEffect(() => {
    return () => {
      store.HomeTourneysListStore.clearList()
    }
  }, [])

  const HeaderComponent = useCallback(() => {
    if (!store.AppStaticConfigStore.playStoreHideDetails && store?.AppConfigStore?.tournamentList?.length) {
      return (
        <TinyCarouselReanimated tournamentBanners={store?.AppConfigStore?.tournamentList} from={GAME_LIST_TYPE.FREE_ROLL} showHowToPlay={true}/>
      )
    } else {
      return null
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
          onPress={fetchTourneyList}
          isLottie={false}
          isImage={true}
        />
          : (
            <TourneyList
              tabFocused={props.navigation.isFocused()}
              tourneyList={list}
              onRefresh={onTourneyRefresh}
              isRefreshing={isRefreshing}
              isPlaceholderVisible={isLoading && !list?.length}
              HeaderComponent={HeaderComponent}
              listType={GAME_LIST_TYPE.FREE_ROLL}
            />)
      }
    </>
  )
})
