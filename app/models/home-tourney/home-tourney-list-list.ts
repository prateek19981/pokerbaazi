import { flow, types } from 'mobx-state-tree'
import { TOURNEY_VARIANT } from '@constants'
import { defaultFilterValues, HomeTourneyFilterModel } from './home-tourney-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { Api } from '@services'
import { StoreRef } from '../root-store/init-store'
import { DEFAULT_SEGMENT_KEY } from '../app-config'
import { settleAllPromises } from '@utils'

/**
 * Tourney group list model.
 */
export const HomeTourneyListModel = types
  .model('TourneyList')
  .extend(withEnvironment)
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
        fetchListArr.push(
          new Promise(
            (resolve, reject) => Api.getTournamentSpecialHighlights(
              { segmentKey: StoreRef.store?.AppStaticConfigStore?.userSegmentConfig?.currentSegmentKey || DEFAULT_SEGMENT_KEY }
            ).then(resolve)
            .catch(e => reject(e))
          )
        )
        const result = yield settleAllPromises(fetchListArr)

        const [tourneyList, registeredTourneyList, specialHighlights] = result || []

        if (fetchMyRegisteredTourneys && registeredTourneyList?.success) {
          self.setRegisteredTourneyList(registeredTourneyList.list)
        }

        if (tourneyList?.success) {
          specialHighlights && tourneyList.list.push(specialHighlights?.msg)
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
