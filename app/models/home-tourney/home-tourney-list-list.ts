import { flow, types } from 'mobx-state-tree'
import { TOURNEY_VARIANT } from '@constants'
import { defaultFilterValues, HomeTourneyFilterModel } from './home-tourney-list-filter'
import { withEnvironment } from '../extensions/with-environment'

/**
 * Tourney group list model.
 */
export const HomeTourneyListModel = types
  .model('TourneyList')
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeTourneyFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    registeredTourneyList: [],
    isFailed: false,
    isRegisteredTourneyLoading: false,
    isRegisteredTourneyTimeout: false,
    isFetching: false,
    isFilterModalVisible: false,
  }))
  .views(self => ({
    get rtList() {
      return self.filterDetails.filter(self.registeredTourneyList)
    },

    get filteredList() {
      return self.filterDetails.filter(self.list)
    },

    get satelliteList() {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SATELLITE)
    },

    get nlpList() {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SPECIAL1)
    },

    get plsList() {
      return self.filterDetails.filter(self.list, TOURNEY_VARIANT.SPECIAL2)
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
    fetchTourneys: flow(function*(lobbyType: number) {
      if (!self.isFetching) {
        self.isFetching = true
        self.isFailed = false
        const response = yield self.env.lobbyConnector.getTableGroupList(lobbyType, 1)
        if (response && response.success) {
          self.setList(response.list)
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
      const data = yield self.env.lobbyConnector.getRegisteredTourneys(lobbyType, 1)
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
