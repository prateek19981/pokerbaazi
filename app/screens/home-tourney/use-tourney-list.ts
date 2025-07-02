import { Logger } from '@baazi-games/rn-services-logger'
import { useEffect, useRef, useState } from 'react'
import { ApolloQueryResult } from '@apollo/client'

import { StoreRef, useStores } from '@models'
import { REGISTERED_TOURNEY_LISTING_STATUS_ORDER } from '@constants'
import { QUERY_MAP, useQuery } from '@services'
import { TTourneyDetailsV2Type } from '../../models/home-tourney-v2'
import { Device, getUniqueArrayByKey } from '@utils'

const tourneyStatuses = ['ANNOUNCED', 'STARTING_NEXT', 'STARTING_LATER', 'STARTED', 'LATE_REG', 'FINISHED']

type TourneyStatus = (typeof tourneyStatuses)[number] | 'REGISTERED'

interface TournamentListData {
  listTournamentsV2?: {
    tournamentList?: {
      [key in TourneyStatus]?: TourneyType[]
    }
  }
}

interface UseTourneyListGraphQLType {
  data?: TournamentListData
  error?: Error
  fetchTourneys: () => Promise<ApolloQueryResult<TournamentListData>>
}

export enum LobbyType {
  TOURNAMENT = 'TOURNAMENT',
  FREE_ROLL = 'FREE_ROLL',
  TOURNAMENT_REGISTERED = 'TOURNAMENT_REGISTERED',
  FREE_ROLL_REGISTERED = 'FREE_ROLL_REGISTERED',
  META_DETAILS = 'META_DETAILS'
}

enum BuildType {
  STAGE_PROD = 'STAGE-PROD',
  STAGE_QA = 'QA'
}

export enum TourneyTab {
  ALL_NO_FILTER = 'ALL_NO_FILTER',
  ALL = 'ALL',
  SATELLITES = 'SATELLITES',
  SPECIAL1 = 'SPECIAL1',
  SPECIAL2 = 'SPECIAL2',
}

interface QueryVariables {
  Tab: TourneyTab
  buildType?: BuildType
}

export const getIsTourneyGraphQLEnabled = (lobbyType: LobbyType): boolean => {
  if ([LobbyType.TOURNAMENT, LobbyType.TOURNAMENT_REGISTERED].includes(lobbyType)) {
    return !!StoreRef.store?.AppStateStore.tourneyGraphQLEnabled
  } else if ([LobbyType.FREE_ROLL, LobbyType.FREE_ROLL_REGISTERED].includes(lobbyType)) {
    return !!StoreRef.store?.AppStateStore.freerollGraphQLEnabled
  }
  return false
}

export const getIsNGETourneyEnabled = (lobbyType: LobbyType): boolean => {
  if ([LobbyType.TOURNAMENT, LobbyType.TOURNAMENT_REGISTERED].includes(lobbyType)) {
    return !!StoreRef.store?.AppStateStore.ngeTourneyEnabled
  } else if ([LobbyType.FREE_ROLL, LobbyType.FREE_ROLL_REGISTERED].includes(lobbyType)) {
    return !!StoreRef.store?.AppStateStore.ngeFreerollEnabled
  }
  return false
}

const getQueryVariables = (): QueryVariables => {
  const variables: QueryVariables = { Tab: TourneyTab.ALL_NO_FILTER }
  if (!Device.isRelease) {
    variables.buildType = Device.isProd ? BuildType.STAGE_PROD : BuildType.STAGE_QA
  }
  return variables
}

export const useTourneyListGraphQL = (lobbyType: LobbyType, onError: FunctionType): UseTourneyListGraphQLType => {
  const store = useStores()

  const { data, error, refetch } = useQuery(QUERY_MAP[lobbyType], {
    variables: getQueryVariables(),
    errorPolicy: 'ignore',
    fetchPolicy: 'no-cache'
  })

  const fetchTourneys = useRef(async () => await refetch({ Tab: TourneyTab.ALL_NO_FILTER })).current

  useEffect(() => {
    const allTourneys: TourneyType[] = []
    const registeredTourneys: TourneyType[] = []

    if (data?.listTournamentsV2?.tournamentList) {
      if (!getIsNGETourneyEnabled(lobbyType)) {
        tourneyStatuses.forEach((tourneyStatus) => {
          data.listTournamentsV2.tournamentList[tourneyStatus]?.forEach((tourney: TourneyType) => {
            if (!tourney.isNGE) {
              allTourneys.push(tourney)
            }
          })
        })
        data.listTournamentsV2.tournamentList?.REGISTERED?.forEach((tourney: TourneyType) => {
          if (!tourney.isNGE) {
            registeredTourneys.push(tourney)
          }
        })
      } else {
        tourneyStatuses.forEach((tourneyStatus) => {
          if (data.listTournamentsV2.tournamentList[tourneyStatus]) {
            allTourneys.push(...data.listTournamentsV2.tournamentList[tourneyStatus])
          }
        })
        if (data?.listTournamentsV2?.tournamentList?.REGISTERED) {
          registeredTourneys.push(...data.listTournamentsV2.tournamentList.REGISTERED)
        }
      }
      allTourneys?.forEach((tourney: TourneyType) => {
        if (tourney.isNGE) {
          tourney.playerCount = tourney.playerCount + (tourney.totalRebuyCount || 0) + (tourney.totalReentryCount || 0)
          tourney.lateRegEndTime = tourney.lateRegistrationEndTimeStamp || 0
        }
        tourney.isFinalDay = !tourney.parentTournamentId && tourney.isMultiDay
        tourney.satelliteCount =
          allTourneys?.filter((findTourney: TourneyType) => findTourney.parentTournamentId === tourney.tourneyId).length || 0
      })
      registeredTourneys?.forEach((tourney: TourneyType) => {
        if (tourney.isNGE) {
          tourney.playerCount = tourney.playerCount + (tourney.totalRebuyCount || 0) + (tourney.totalReentryCount || 0)
          tourney.lateRegEndTime = tourney.lateRegistrationEndTimeStamp || 0
        }
        tourney.isFinalDay = !tourney.parentTournamentId && tourney.isMultiDay
        tourney.satelliteCount =
          allTourneys?.filter((findTourney: TourneyType) => findTourney.parentTournamentId === tourney.tourneyId).length || 0
      })
      if (registeredTourneys.length) {
        registeredTourneys.sort((regTourney1, regTourney2) => {
          if (REGISTERED_TOURNEY_LISTING_STATUS_ORDER[regTourney1.status] < REGISTERED_TOURNEY_LISTING_STATUS_ORDER[regTourney2.status]) {
            return -1
          } else if (REGISTERED_TOURNEY_LISTING_STATUS_ORDER[regTourney1.status] === REGISTERED_TOURNEY_LISTING_STATUS_ORDER[regTourney2.status]) {
            return regTourney2.startTime - regTourney1.startTime
          }
          return 1
        })
      }
      if (allTourneys.length) {
        store.HomeTourneysListStore.fetchSpecialHighlights(getUniqueArrayByKey(allTourneys, 'tourneyId'))
        store.HomeTourneysListStore.setRegisteredTourneyList(getUniqueArrayByKey(registeredTourneys, 'tourneyId'))
        store.HomeTourneysListStore.setList(getUniqueArrayByKey(allTourneys, 'tourneyId'))
      } else {
        onError()
        Logger.error('UseTourneyList::useTourneyListGraphQL - Error: Empty list', '')
      }
    }
  }, [data, store.AppStateStore.ngeTourneyEnabled, store.AppStateStore.ngeFreerollEnabled])

  useEffect(() => {
    if (error) {
      // Not showing error for GraphQL instead using OGE as fallback
      // store.HomeTourneysListStore.setFailed(true)
      onError?.()
      Logger.error('UseTourneyList::useTourneyListGraphQL - Error: ', error)
    } else {
      store.HomeTourneysListStore.setFailed(false)
    }
  }, [error])

  useEffect(() => (): void => {
    store.HomeTourneysListStore.setFailed(false)
  }, [])

  return { data, fetchTourneys }
}

export const useRegisteredTourneyGraphQL = (lobbyType: LobbyType, onError?: FunctionType): UseTourneyListGraphQLType => {
  const store = useStores()

  const { data, error, refetch } = useQuery(QUERY_MAP[lobbyType], {
    variables: getQueryVariables(),
    errorPolicy: 'ignore',
    fetchPolicy: 'no-cache'
  })

  const fetchTourneys = useRef(async () => await refetch({ Tab: TourneyTab.ALL_NO_FILTER })).current

  useEffect(() => {
    const registeredTourneys: TourneyType[] = []
    if (data?.listTournamentsV2?.tournamentList?.REGISTERED) {
      if (!getIsNGETourneyEnabled(lobbyType)) {
        data.listTournamentsV2.tournamentList.REGISTERED.forEach((tourney: TourneyType) => {
          if (!tourney.isNGE) registeredTourneys.push(tourney)
        })
      } else {
        registeredTourneys.push(...data.listTournamentsV2.tournamentList.REGISTERED)
      }
      store.HomeTourneysListStore.setRegisteredTourneyList(getUniqueArrayByKey(registeredTourneys, 'tourneyId'))
    }
  }, [data, store.AppStateStore.ngeTourneyEnabled, store.AppStateStore.ngeFreerollEnabled])

  useEffect(() => {
    if (error) {
      onError?.()
      Logger.error('UseTourneyList::useRegisteredTourneyGraphQL - Error: ', error)
    }
  }, [error])

  return { data, fetchTourneys }
}

export const useFeaturedTourneyListGraphQL = (lobbyType: LobbyType, onError: FunctionType): UseTourneyListGraphQLType => {

  const { data, error, refetch } = useQuery(QUERY_MAP[lobbyType], {
    variables: {  Category: ['FEATURED'], ...getQueryVariables() },
    errorPolicy: 'ignore',
    fetchPolicy: 'no-cache'
  })

  const fetchTourneys = useRef(async () => await refetch({ Tab: TourneyTab.ALL_NO_FILTER })).current

  if (error) {
    onError?.()
    Logger.error('UseTourneyList::useFeaturedTourneyListGraphQL - Error: ', error)
  }

  return { data, fetchTourneys }
}

interface UseParentSattyListGraphQLType {
  satelliteList: TourneyType[]
  parentTourney?: TourneyType
  fetchParentSattyData: () => Promise<ApolloQueryResult<TournamentListData>>
}

export const useParentSattyListGraphQL = (tourneyId: number, tourneyDetails: TTourneyDetailsV2Type | null, onError: FunctionType): UseParentSattyListGraphQLType => {
  const { data, error, refetch } = useQuery(QUERY_MAP[LobbyType.TOURNAMENT], {
    variables: getQueryVariables(),
    errorPolicy: 'ignore',
    fetchPolicy: 'no-cache'
  })

  const [satelliteList, setSatelliteList] = useState<TourneyType[]>([])
  const [parentTourney, setParentTourney] = useState<TourneyType | undefined>(undefined)

  const fetchParentSattyData = useRef(async () => await refetch({ Tab: TourneyTab.ALL_NO_FILTER })).current

  useEffect(() => {
    const allTourneysLocal: TourneyType[] = []
    const satelliteListLocal: TourneyType[] = []
    let parentTourneyLocal: TourneyType | undefined = undefined

    if (data?.listTournamentsV2?.tournamentList) {
      tourneyStatuses.forEach((tourneyStatus) => {
        if (data.listTournamentsV2.tournamentList[tourneyStatus]) {
          allTourneysLocal.push(...data.listTournamentsV2.tournamentList[tourneyStatus])
        }
      })

      const selfTourney: TourneyType | undefined = allTourneysLocal?.find((tourney: TourneyType) => tourney.tourneyId === tourneyId)

      allTourneysLocal?.forEach((tourney: TourneyType) => {
        let foundTournament = false
        if (tourney.parentTournamentId === tourneyId) {
          foundTournament = true
          satelliteListLocal.push(tourney)
        }

        if (selfTourney?.parentTournamentId === tourney.tourneyId) {
          foundTournament = true
          parentTourneyLocal = tourney
        }

        if (foundTournament) {
          tourney.playerCount = tourney.playerCount + (tourney.totalRebuyCount || 0) + (tourney.totalReentryCount || 0)
          tourney.lateRegEndTime = tourney.lateRegistrationEndTimeStamp || 0
          tourney.isFinalDay = !tourney.parentTournamentId && tourney.isMultiDay
          tourney.satelliteCount =
            allTourneysLocal?.filter((findTourney: TourneyType) => findTourney.parentTournamentId === tourney.tourneyId).length || 0
        }

      })
      tourneyDetails?.setData({ parentTourney: parentTourneyLocal, satelliteList: satelliteListLocal })
      setParentTourney(parentTourneyLocal)
      setSatelliteList(satelliteListLocal)
    }
  }, [data, tourneyDetails, tourneyId])

  useEffect(() => {
    if (error) {
      onError?.()
      Logger.error('UseTourneyList::useParentSattyListGraphQL - Error: ', error)
    }
  }, [error, onError])

  return { parentTourney, fetchParentSattyData, satelliteList }
}

type TourneyMetaDataType = Pick<TourneyType, 'tourneyId' | 'serverUrl' | 'serverId' | 'lobbyName' | 'tourneyName'>
interface IUseTourneyMetaDetailFromIdType {
  tournamentDetails: {
    tournaments: TourneyMetaDataType[]
  }
}

interface UseTourneyMetaDetailsGraphQLType {
  tournament?: TourneyMetaDataType
  fetchMetaData: () => Promise<void>
  fetchingMeta: boolean
  metaError: boolean
}

export const useGetTourneyMetaFromId = (tourneyId: number, skip = false): UseTourneyMetaDetailsGraphQLType => {
  const [fetchingMeta, setFetchingMeta] = useState(false)
  const [metaError, setMetaError] = useState(false)

  const { data, refetch } = useQuery<IUseTourneyMetaDetailFromIdType>(QUERY_MAP[LobbyType.META_DETAILS], {
    variables: { tournamentIds: [Number(tourneyId)] },
    fetchPolicy: 'no-cache',
    errorPolicy: 'all',
    skip,
    onError: () => setMetaError(true)
  })

  const fetchMetaData =  useRef(async () => {
    if (!skip) {
      setMetaError(false)
      setFetchingMeta(true)
      const resp = await refetch({ tournamentIds: [Number(tourneyId)] })
      if (!resp?.data?.tournamentDetails?.tournaments?.length) {
        setMetaError(true)
      }
      setFetchingMeta(false)
    }
  }).current

  return {
    fetchingMeta,
    metaError,
    fetchMetaData,
    tournament: data?.tournamentDetails?.tournaments?.[0]
  }
}
