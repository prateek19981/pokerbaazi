import { flow, types } from 'mobx-state-tree'
import { TOURNEY_VARIANT } from '@constants'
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

const transformHighlights = (specialHighlights, tourneyList) => {
  const result: ITourneyHighlights = {
    position: specialHighlights.position,
    headerBannerPath: specialHighlights.headerBannerPath,
    logoPath: specialHighlights.logoPath,
    isViewAll: specialHighlights.isViewAll,
    destinationPath: specialHighlights.destinationPath,
    status: 101,
    tournaments: []
  }
  const specialHighlightTournamentIds: number[] = specialHighlights.tournaments?.map((tournament: { tournamentId: number }) => tournament.tournamentId) || []
  if (!specialHighlightTournamentIds?.length) {
    return result
  }
  tourneyList.some((tournament) => {
    if (specialHighlightTournamentIds.includes(tournament.tourneyId)) {
      result.tournaments.push({
        tournamentId: tournament.tourneyId,
        serverId: tournament.serverId,
        gameType: tournament.gameType,
        serverURL: tournament.serverUrl,
        listType: "tournament",
        tournamentName: tournament.tourneyName,
        tournamentShortName: tournament.tourneyShortName,
        startTime: tournament.startTime,
        tournamentWinAmount: tournament.winAmount,
        isPrizeTicket: tournament.isPrizeTicket,
        firstRankPrize: tournament.firstRankPrize,
        isEntryTicket: tournament.isEntryTicket,
        buyIn: tournament.buyIn,
        status: 101,
      })
    }
    return result.tournaments.length === specialHighlightTournamentIds.length;
  })
  return result
}

export const HomeTourneyListModel = types
  .model('TourneyList')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props({
    filterDetails: types.optional(HomeTourneyFilterModel, defaultFilterValues),
    filterDetailsFinished: types.optional(HomeTourneyFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [] as any,
    registeredTourneyList: [],
    isFailed: false,
    isRegisteredTourneyLoading: false,
    isRegisteredTourneyTimeout: false,
    isFetching: false,
    isFilterModalVisible: false,
  }))
  .views(self => ({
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
  .actions(self => ({

    setList: list => {
      self.list = list
    },

    setRegisteredTourneyList: list => {
      self.registeredTourneyList = list
    },

    updateList: list => {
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
    },

  }))
  .actions(self => ({
    fetchTourneys: flow(function*(lobbyType: number, fetchMyRegisteredTourneys = false) {
      const fetchListArr: Promise<any>[] = []
      if (!self.isFetching) {
        self.isFetching = true
        self.isFailed = false

        fetchListArr.push(new Promise((resolve) => self.env.lobbyConnector?.getTableGroupList(lobbyType, 1).then(resolve)))
        if (fetchMyRegisteredTourneys) {
          fetchListArr.push(new Promise((resolve) => self.env.lobbyConnector?.getRegisteredTourneys(lobbyType, 1).then(resolve)))
        }

        if (self.rootStore?.AppStaticConfigStore?.tournamentHighlightsConfig?.showTournamentHighlights) {
          fetchListArr.push(
            new Promise(
              (resolve, reject) => Api.getTournamentSpecialHighlights(
                { segmentKey: self.rootStore?.AppStaticConfigStore?.userSegmentConfig?.currentSegmentKey || DEFAULT_SEGMENT_KEY }
              ).then(resolve)
              .catch(e => reject(e))
            )
          )
        }
        const result = yield settleAllPromises(fetchListArr)

        const [tourneyList, registeredTourneyList, specialHighlights] = result || []

        if (fetchMyRegisteredTourneys && registeredTourneyList?.success) {
          self.setRegisteredTourneyList(registeredTourneyList.list)
        }

        if (tourneyList?.success) {
          if (specialHighlights?.msg) {
            const specialHighlightsData = transformHighlights(specialHighlights.msg, tourneyList.list)
            if (specialHighlightsData?.tournaments?.length) {
              tourneyList.list.push(specialHighlightsData)
            }
          }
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

    fetchRegisteredTourney: flow(function*(lobbyType: number) {
      self.isRegisteredTourneyLoading = true
      const data = yield self.env.lobbyConnector?.getRegisteredTourneys(lobbyType, 1)
      if (data?.success) {
        self.isRegisteredTourneyLoading = false
        self.isRegisteredTourneyTimeout = false
        self.setRegisteredTourneyList(data.list)
      } else {
        self.isRegisteredTourneyLoading = false
        // self.isRegisteredTourneyTimeout = false
      }

    }),
  }))
