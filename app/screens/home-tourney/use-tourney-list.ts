import { useStores } from '@models'
import { Queries, useQuery } from '@services'
import { useEffect, useRef } from 'react'

import { TourneyTab } from './constants'

import { ApolloQueryResult } from '@apollo/client'

const tourneyStatuses = ['ANNOUNCED', 'STARTING_NEXT', 'STARTING_LATER', 'STARTED', 'LATE_REG', 'FINISHED']

type TourneyStatus = (typeof tourneyStatuses)[number] | 'REGISTERED'

interface TournamentListData {
  listTournaments?: {
    tournamentList?: {
      [key in TourneyStatus]?: TourneyType[]
    }
  }
}

interface UseTourneyListGraphQLType {
  data: TournamentListData | undefined
  fetchTourneys: () => Promise<ApolloQueryResult<TournamentListData>>
}

const QUERY_MAP = {
  TOURNAMENT: Queries.GET_TOURNEY_LIST,
  TOURNAMENT_REGISTERED: Queries.GET_TOURNEY_LIST,
  FREE_ROLL: Queries.GET_FREEROLL_LIST,
  FREE_ROLL_REGISTERED: Queries.GET_FREEROLL_LIST
}

type LobbyType = keyof typeof QUERY_MAP

export const useTourneyListGraphQL = (lobbyType: LobbyType): UseTourneyListGraphQLType => {
  const store = useStores()

  const { data, error, refetch } = useQuery(QUERY_MAP[lobbyType], {
    variables: { Tab: TourneyTab.ALL_NO_FILTER },
    errorPolicy: 'ignore',
    fetchPolicy: 'no-cache'
  })

  const fetchTourneys = useRef(async () => await refetch({ Tab: TourneyTab.ALL_NO_FILTER })).current

  useEffect(() => {
    const allTourneys: TourneyType[] = []
    const registeredTourneys: TourneyType[] = []

    if (data?.listTournaments?.tournamentList) {
      if (!store.AppStateStore.graphQLNGEListingEnabled) {
        tourneyStatuses.forEach((tourneyStatus) => {
          data.listTournaments.tournamentList[tourneyStatus]?.forEach((tourney: TourneyType) => {
            if (!tourney.isNGE) {
              allTourneys.push(tourney)
              if (tourneyStatus === 'REGISTERED') {
                registeredTourneys.push(tourney)
              }
            }
          })
        })
      } else {
        tourneyStatuses.forEach((tourneyStatus) => {
          if (data.listTournaments.tournamentList[tourneyStatus]) {
            allTourneys.push(...data.listTournaments.tournamentList[tourneyStatus])
          }
        })
        if (data?.listTournaments?.tournamentList?.REGISTERED) {
          registeredTourneys.push(...data.listTournaments.tournamentList.REGISTERED)
        }
      }
      allTourneys?.forEach((tourney: TourneyType) => {
        tourney.isFinalDay = !tourney.parentTournamentId && tourney.isMultiDay
        tourney.satelliteCount =
          allTourneys?.filter((findTourney: TourneyType) => findTourney.parentTournamentId === tourney.tourneyId).length || 0
      })
      store.HomeTourneysListStore.setRegisteredTourneyList(registeredTourneys)
      store.HomeTourneysListStore.setList(allTourneys)
    }
  }, [data, store.AppStateStore.graphQLNGEListingEnabled])

  useEffect(() => {
    if (error) {
      store.HomeTourneysListStore.setFailed(true)
    } else {
      store.HomeTourneysListStore.setFailed(false)
    }
  }, [error])

  useEffect(() => (): void => {
    store.HomeTourneysListStore.setFailed(false)
  }, [])

  return { data, fetchTourneys }
}

export const useRegisteredTourneyGraphQL = (lobbyType: LobbyType): UseTourneyListGraphQLType => {
  const store = useStores()

  const { data, refetch } = useQuery(QUERY_MAP[lobbyType], {
    variables: { Tab: TourneyTab.ALL_NO_FILTER },
    errorPolicy: 'ignore',
    fetchPolicy: 'no-cache'
  })

  const fetchTourneys = useRef(async () => await refetch({ Tab: TourneyTab.ALL_NO_FILTER })).current

  useEffect(() => {
    const registeredTourneys: TourneyType[] = []
    if (data?.listTournaments?.tournamentList?.REGISTERED) {
      if (!store.AppStateStore.graphQLNGEListingEnabled) {
        data.listTournaments.tournamentList.REGISTERED.forEach((tourney: TourneyType) => {
          if (!tourney.isNGE) registeredTourneys.push(tourney)
        })
      } else {
        registeredTourneys.push(...data.listTournaments.tournamentList.REGISTERED)
      }
      store.HomeTourneysListStore.setRegisteredTourneyList(registeredTourneys)
    }
  }, [data, store.AppStateStore.graphQLNGEListingEnabled])

  return { data, fetchTourneys }
}
