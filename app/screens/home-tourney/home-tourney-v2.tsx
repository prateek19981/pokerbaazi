import { useIsFocused } from '@react-navigation/native'
import { FC, ForwardedRef, forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

import { TourneyComponentProps, TourneyComponentRef } from './home-tourney.props'
import { useRegisteredTourneyGraphQL, useTourneyListGraphQL } from './use-tourney-list'

export const HomeTourneyV2: FC<TourneyComponentProps> = forwardRef((props, ref: ForwardedRef<TourneyComponentRef>) => {

  const { listType, setRefreshing, setIsLoading } = props
  const isFocused = useIsFocused()

  const onlyRegistered = ['TOURNAMENT_REGISTERED', 'FREE_ROLL_REGISTERED'].includes(listType)

  const { data, fetchTourneys } = onlyRegistered ? useRegisteredTourneyGraphQL(listType) : useTourneyListGraphQL(listType)

  const fetchTourneyList = useRef(async (refresh: boolean) => {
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
