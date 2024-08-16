import { flow, types } from 'mobx-state-tree'
import { TOURNEY_LIST_STATUS, TOURNEY_VARIANT } from '@constants'
import { defaultFilterValues, HomeTourneyFilterModel } from './home-tourney-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { Api } from '@services'
import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { settleAllPromises } from '@utils'
import { withRootStore } from '../../models/extensions/with-root-store'

/**
 * Tourney group list model.
 */

export interface ITourneyHighlightsList {
  tournamentId: number
  serverId: number
  gameType: number
  serverURL: string
  listType: string
  tournamentName: string
  tournamentShortName: string
  startTime: string
  tournamentWinAmount: number
  isPrizeTicket: boolean
  firstRankPrize: number
  isEntryTicket: boolean
  buyIn: number
  status: number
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

const transformHighlights = (specialHighlights: any, tourneyList: Array<any>): ITourneyHighlights => {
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
        status: tournament.status,
      })
    }
    return relevantTournaments.length === specialHighlightTournamentIds.length
  })

  specialHighlightTournamentIds.forEach(tourneyId => {
    const tournament = relevantTournaments.find(tourney => tourney.tournamentId === tourneyId)
    if (tournament && parseInt(tournament.startTime) > Date.now()) {
      result.tournaments.push(tournament)
    }
  })

  return result
}

export const HomeTourneyListModel = types
  .model('TourneyList')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props({
    filterDetails: types.optional(HomeTourneyFilterModel, defaultFilterValues),
    filterDetailsFinished: types.optional(HomeTourneyFilterModel, defaultFilterValues)
  })
  .volatile(() => ({
    list: [] as any,
    specialHighlights: {} as ITourneyHighlights,
    registeredTourneyList: [] as any,
    isFailed: false,
    isRegisteredTourneyLoading: false,
    isRegisteredTourneyTimeout: false,
    isFetching: false,
    isFilterModalVisible: false
  }))
  .views((self) => ({
    get finishedList() {
      return self.filterDetailsFinished.filter(self.list, TOURNEY_VARIANT.ALL, true)
    },

    get filteredList() {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.ALL, false)
    },

    get satelliteList() {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SATELLITE, false)
    },

    get nlpList() {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SPECIAL1, false)
    },

    get plsList() {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SPECIAL2, false)
    }
  }))
  .actions((self) => ({
    setList: (list: Array<any>) => {
      self.list = list
    },

    setSpecialHighlights: (specialHighlights: ITourneyHighlights) => {
      self.specialHighlights = specialHighlights
    },

    setRegisteredTourneyList: (list: Array<any>) => {
      self.registeredTourneyList = list
    },

    updateList: (list: Array<any>) => {
      for (let i = 0; i < list.length; i++) {
        for (let j = 0; j < self.list.length; j++) {
          if (list[i].tourneyId === self.list[j].tourneyId) {
            list[i] = self.list[j]
          }
        }
      }

      self.list = [...self.list]
    },

    clearList: () => {
      self.list = []
      self.specialHighlights = {} as ITourneyHighlights
    },

    clearSelectedTourneyFilter: () => {
      self.filterDetails.resetFilter()
    },

    clearRegisteredTourneyList: () => {
      self.registeredTourneyList = []
    },

    setIsFilterModalVisible: (value: boolean) => {
      if (self.isFilterModalVisible !== value) {
        self.isFilterModalVisible = value
      }
    }
  }))
  .actions((self) => ({
    fetchSpecialHighlights: flow(function* (allTourneysList: Array<any>) {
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
    }),
  }))
  .actions((self) => ({
    fetchRegisteredTourney: flow(function* (lobbyType: number) {
      self.isRegisteredTourneyLoading = true
      const data = yield self.env.lobbyConnector?.getRegisteredTourneys(lobbyType, 1)
      if (data?.success) {
        self.isRegisteredTourneyLoading = false
        self.isRegisteredTourneyTimeout = false
        self.setRegisteredTourneyList(data.list)
      } else {
        self.isRegisteredTourneyLoading = false
      }
    }),
  }))
  .actions((self) => ({
    fetchTourneys: flow(function* (lobbyType: number, fetchMyRegisteredTourneys = false) {
      const fetchListArr: Promise<any>[] = []
      if (!self.isFetching) {
        self.isFetching = true
        self.isFailed = false

        fetchListArr.push(new Promise((resolve) => self.env.lobbyConnector?.getTableGroupList(lobbyType, 1).then(resolve)))
        if (fetchMyRegisteredTourneys) {
          fetchListArr.push(new Promise((resolve) => self.env.lobbyConnector?.getRegisteredTourneys(lobbyType, 1).then(resolve)))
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
    }),
  }))
