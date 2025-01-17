import { Logger } from '@baazi-games/rn-services-logger'
import { FC, ForwardedRef, forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { useIsFocused } from '@react-navigation/native'

import { TourneyComponentProps, TourneyComponentRef } from '../../home-tourney.props'
import { LobbyType, useRegisteredTourneyGraphQL, useTourneyListGraphQL } from '../../use-tourney-list'

export const HomeTourneyV2: FC<TourneyComponentProps> = forwardRef((props, ref: ForwardedRef<TourneyComponentRef>) => {

  const { listType, setRefreshing, setIsLoading, onError } = props
  const isFocused = useIsFocused()

  const onlyRegistered = [LobbyType.TOURNAMENT_REGISTERED, LobbyType.FREE_ROLL_REGISTERED].includes(listType)

  const { data, fetchTourneys } = onlyRegistered ? useRegisteredTourneyGraphQL(listType, onError) : useTourneyListGraphQL(listType, onError)

  const fetchTourneyList = useRef(async (refresh: boolean): Promise<void> => {
    const loaderSetter = refresh ? setRefreshing : setIsLoading
    loaderSetter(true)
    await fetchTourneys()
    loaderSetter(false)
  }).current

  useEffect(() => {
    if (isFocused) {
      fetchTourneyList(false)
    }
  }, [isFocused])

  useEffect(() => {
    if (data) {
      setIsLoading(false)
    }
  }, [data])

  useImperativeHandle(ref, () => ({ fetchTourneyList }))

  return null
})
