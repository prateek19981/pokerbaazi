import React, { useCallback, useEffect, useRef, useState } from "react"
import { observer } from "mobx-react-lite"

import { GenericErrorLottie, TourneyList } from "@components"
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

  const { list, isFailed, registeredTourneyList } = store.HomeTourneysListStore
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const showBanners = store.AppStaticConfigStore.practiceGamesConfig?.showBanners && !store.AppStaticConfigStore.playStoreHideDetails

  const fetchTourneyList = useRef(async (isRefreshing = false) => {
    const loaderSetter = isRefreshing ? setRefreshing : setIsLoading
    loaderSetter(true)
    const isSuccess = await store.HomeTourneysListStore.fetchTourneys(LOBBY_TYPE.PRACTICE_GAME, true)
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
    store.AuthStore.authenticateOGE(false, false)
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
              isPlaceholderVisible={isLoading}
              banners={showBanners ? store?.AppConfigStore?.freeRollList : []}
              listType={GAME_LIST_TYPE.FREE_ROLL}
              registeredTourneyList={registeredTourneyList}
              lobbyType={LOBBY_TYPE.PRACTICE_GAME}
            />)
      }
    </>
  )
})
