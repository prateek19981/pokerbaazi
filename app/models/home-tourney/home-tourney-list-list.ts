import { flow, types } from 'mobx-state-tree'

import { LOBBY_TYPE, TOURNEY_LIST_STATUS, TOURNEY_LISTING_STATUS, TOURNEY_VARIANT } from '@constants'
import { Api } from '@services'
import { settleAllPromises } from '@utils'
import { Environment } from '../environment'

import { defaultTourneyFilterValues, HomeTourneyFilterModel } from './home-tourney-list-filter'
import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { withRootStore } from '../../models/extensions/with-root-store'

/**
 * Tourney group list model.
 */

export interface ITourneyHighlightsList {
  tournamentId: number
  serverId?: number
  gameType?: string
  serverURL?: string
  listType: string
  tournamentName: string
  tournamentShortName: string
  isNGE?: boolean
  startTime: number
  tournamentWinAmount: number
  isPrizeTicket: boolean
  firstRankPrize: number
  isEntryTicket: boolean
  buyIn: number
  status: TourneyStatusType
}

export interface ITourneyHighlights {
  position: number
  headerBannerPath: string
  logoPath: string
  isViewAll: boolean
  destinationPath: string
  tournaments: ITourneyHighlightsList[]
  status: number
}

const transformHighlights = (specialHighlights: ITourneyHighlights, tourneyList: TourneyType[]): ITourneyHighlights => {
  const result: ITourneyHighlights = {
    position: specialHighlights.position || 0,
    headerBannerPath: specialHighlights.headerBannerPath || '',
    logoPath: specialHighlights.logoPath || '',
    isViewAll: specialHighlights.isViewAll || false,
    destinationPath: specialHighlights.destinationPath || '',
    status: TOURNEY_LIST_STATUS.HIGHLIGHTS,
    tournaments: []
  }
  const specialHighlightTournamentIds: number[] = specialHighlights.tournaments?.map((tournament: { tournamentId: number }) => tournament.tournamentId) || []
  if (!specialHighlightTournamentIds?.length) {
    return result
  }

  const relevantTournaments: ITourneyHighlightsList[] = []
  tourneyList.some((tournament) => {
    if (specialHighlightTournamentIds.includes(tournament.tourneyId)) {
      relevantTournaments.push({
        tournamentId: tournament.tourneyId,
        serverId: tournament.serverId,
        gameType: tournament.gameType,
        serverURL: tournament.serverUrl,
        listType: 'tournament',
        tournamentName: tournament.tourneyName,
        tournamentShortName: tournament.tourneyShortName,
        startTime: tournament.startTime,
        tournamentWinAmount: tournament.winAmount,
        isPrizeTicket: tournament.isPrizeTicket,
        firstRankPrize: tournament.firstRankPrize,
        isEntryTicket: tournament.isEntryTicket,
        buyIn: tournament.buyIn,
        status: tournament.status
      })
    }
    return relevantTournaments.length === specialHighlightTournamentIds.length
  })

  specialHighlightTournamentIds.forEach(tourneyId => {
    const tournament = relevantTournaments.find(tourney => tourney.tournamentId === tourneyId)
    if (tournament && tournament.startTime > Date.now()) {
      result.tournaments.push(tournament)
    }
  })

  return result
}

export const HomeTourneyListModel = types
  .model('TourneyList')
  .extend(withRootStore)
  .props({
    filterDetails: types.optional(HomeTourneyFilterModel, defaultTourneyFilterValues)
  })
  .volatile(() => ({
    list: [] as TourneyType[],
    specialHighlights: {} as ITourneyHighlights,
    registeredTourneyList: [] as TourneyType[],
    isFailed: false,
    isFetching: false,
    isFilterModalVisible: false
  }))
  .views((self) => ({
    get finishedList(): TourneyType[] {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.ALL, true)
    },

    get filteredList(): TourneyType[] {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.ALL, false)
    },

    get satelliteList(): TourneyType[] {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SATELLITE, false)
    },

    get nlpList(): TourneyType[] {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SPECIAL1, false)
    },

    get plsList(): TourneyType[] {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SPECIAL2, false)
    },

    get freerollList(): TourneyType[] {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.ALL, false, LOBBY_TYPE.PRACTICE_GAME)
    }

  }))
  .actions((self) => ({
    setList: (list: TourneyType[]): void => {
      self.list = list
    },

    setFailed: (value: boolean): void => {
      self.isFailed = value
    },

    setSpecialHighlights: (specialHighlights: ITourneyHighlights): void => {
      self.specialHighlights = specialHighlights
    },

    setRegisteredTourneyList: (list: TourneyType[]): void => {
      self.registeredTourneyList = list
      if (list?.length) {
        const uniqueNGEServerUrls = new Set<string>()

        list.forEach((tourney) => {
          if (
            tourney?.isNGE && tourney.serverUrl &&
            ![
              TOURNEY_LISTING_STATUS.FINISHED,
              TOURNEY_LISTING_STATUS.CANCELLED
            ].includes(tourney.status as TOURNEY_LISTING_STATUS)
          ) {
            const url = String(tourney.serverUrl)?.split(';')[0]
            if (url) {
              uniqueNGEServerUrls.add(url)
            }
          }
        })
        self.rootStore.AuthStore.joinAllTourneyCommunicationServers(Array.from(uniqueNGEServerUrls))
      }
    },

    clearList: (): void  => {
      self.list = []
      self.registeredTourneyList = []
      self.specialHighlights = {} as ITourneyHighlights
    },

    clearSelectedTourneyFilter: (): void  => {
      self.filterDetails.resetFilter()
    },

    clearRegisteredTourneyList: (): void  => {
      self.registeredTourneyList = []
    },

    setIsFilterModalVisible: (value: boolean): void  => {
      if (self.isFilterModalVisible !== value) {
        self.isFilterModalVisible = value
      }
    }
  }))
  .actions((self) => ({
    fetchSpecialHighlights: flow(function *(allTourneysList: TourneyType[]) {
      if (self.rootStore?.AppStaticConfigStore?.tournamentHighlightsConfig?.showTournamentHighlights) {
        const specialHighlights = yield Api.getTournamentSpecialHighlights({
          segmentKey: self.rootStore?.AppStaticConfigStore?.userSegmentConfig?.currentSegmentKey || DEFAULT_SEGMENT_KEY
        })
        if (specialHighlights?.msg) {
          const specialHighlightsData: ITourneyHighlights = transformHighlights(specialHighlights.msg, allTourneysList) || {}
          if (specialHighlightsData?.tournaments?.length) {
            self.setSpecialHighlights(specialHighlightsData)
          }
        }
      }
    })
  }))
  .actions((self) => ({
    fetchRegisteredTourney: flow(function *(lobbyType: number) {
      const data = yield Environment.lobbyConnector?.getRegisteredTourneys(lobbyType, 1)
      if (data?.success) {
        self.setRegisteredTourneyList(data.list)
      }
    }),
    fetchTourneys: flow(function *(lobbyType: number, fetchMyRegisteredTourneys = false) {
      const fetchListArr: Promise<object | undefined>[] = []
      if (!self.isFetching) {
        self.isFetching = true
        self.isFailed = false

        fetchListArr.push(new Promise((resolve) => Environment.lobbyConnector?.getTableGroupList(lobbyType, 1).then(resolve)))
        if (fetchMyRegisteredTourneys) {
          fetchListArr.push(new Promise((resolve) => Environment.lobbyConnector?.getRegisteredTourneys(lobbyType, 1).then(resolve)))
        }
        const result = yield settleAllPromises(fetchListArr)

        const [tourneyList, registeredTourneyList] = result || []

        if (fetchMyRegisteredTourneys && registeredTourneyList?.success) {
          self.setRegisteredTourneyList(registeredTourneyList.list)
        }

        if (tourneyList?.success) {
          self.fetchSpecialHighlights(tourneyList.list)
          self.setList(tourneyList.list)
        } else {
          self.isFailed = true
        }
        self.isFetching = false
        return true
      } else {
        return false
      }
    })
  }))
