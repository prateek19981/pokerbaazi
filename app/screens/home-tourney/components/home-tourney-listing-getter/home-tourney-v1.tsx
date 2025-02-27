import { ForwardedRef, forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { TourneyComponentProps, TourneyComponentRef } from '../../home-tourney.props'
import { LobbyType } from '../../use-tourney-list'

export const HomeTourneyV1 = observer(forwardRef((props: TourneyComponentProps, ref: ForwardedRef<TourneyComponentRef>) => {

  const store = useStores()
  const isFocused = useIsFocused()
  const onlyRegistered = [LobbyType.TOURNAMENT_REGISTERED, LobbyType.FREE_ROLL_REGISTERED].includes(props.listType)

  const { setRefreshing, setIsLoading } = props

  const fetchTourneyList = useRef(async (refresh = false) => {
    const loaderSetter = refresh ? setRefreshing : setIsLoading
    loaderSetter(true)
    if (onlyRegistered) {
      await store.HomeTourneysListStore.fetchRegisteredTourney(props.lobbyType)
    } else {
      await store.HomeTourneysListStore.fetchTourneys(props.lobbyType, true)
    }
    loaderSetter(false)
  }).current

  useEffect(() => {
    if (store.isLobbyConnected && isFocused) {
      fetchTourneyList(false)
    }
  }, [store.isLobbyConnected, isFocused])

  useEffect(() => {
    store.AuthStore.authenticateOGE(false, false)
    return (): void => {
      store.HomeTourneysListStore.clearList()
    }
  }, [])

  useImperativeHandle(ref, () => ({ fetchTourneyList }))

  return null
}))
