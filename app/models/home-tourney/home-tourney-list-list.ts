import { flow, types } from 'mobx-state-tree'
import { HomeTourneyListItemInstance, HomeTourneyListItemModel } from './home-tourney-list-item'
import { TourneyType } from '../constants'
import { defaultFilterValues, HomeTourneyFilterModel } from './home-tourney-list-filter'
import { withEnvironment } from '../extensions/with-environment'

/**
 * Tourney group list model.
 */
export const HomeTourneyListModel = types
  .model('TourneyList')
  .extend(withEnvironment)
  .props({
    list: types.optional(types.array(HomeTourneyListItemModel), []),
    registeredTourneyList: types.optional(types.array(HomeTourneyListItemModel), []),
    filterDetails: types.optional(HomeTourneyFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    isLoading: false,
    isFailed: false,
    isRegisteredTourneyLoading: false,
    isRegisteredTourneyTimeout: false,
    showTourneyLoader: true,
  }))
  .views(self => ({
    get rtList() {
      return self.filterDetails.filter(self.registeredTourneyList)
    },

    get filteredList() {
      return self.filterDetails.filter(self.list)
    },

    get satelliteList() {
      return self.filterDetails.filter(self.list, TourneyType.satellite)
    },

    get nlpList() {
      return self.filterDetails.filter(self.list, TourneyType.special1)
    },

    get plsList() {
      return self.filterDetails.filter(self.list, TourneyType.special2)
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

      self.list = [...self.list] as HomeTourneyListItemInstance
    },

    clearList: () => {
      self.list.clear()
    },

    clearRegisteredTourneyList: () => {
      self.registeredTourneyList.clear()
    },

    setShowTourneyLoader: (value: boolean) => {
      if (self.showTourneyLoader !== value) self.showTourneyLoader = value
    },

  }))
  .actions(self => ({
    fetch: flow(function*(lobbyType: number) {
      self.isLoading = true
      self.isFailed = false
      const response = yield self.env.lobbyConnector.getTableGroupList(lobbyType, 1)
      if (response && response.success) {
        self.isLoading = false
        self.setList(response.list)
      } else {
        self.isFailed = true
      }
    }),

    fetchRegisteredTourney: flow(function*(lobbyType: number) {
      self.isRegisteredTourneyLoading = true
      const data = yield self.env.lobbyConnector.getRegisteredTourneys(lobbyType, 1)
      if (data.success) {
        self.isRegisteredTourneyLoading = false
        self.isRegisteredTourneyTimeout = false
        self.setRegisteredTourneyList(data.list)
      } else {
        self.isRegisteredTourneyLoading = false
        // self.isRegisteredTourneyTimeout = false
      }

    }),
  }))
  .actions(self => ({
    subscribe: flow(function*(lobbyType: number) {
      const listener = (type, event, data) => self.updateList(data)
      const unsubscribe = self.env.lobbyConnector.attachEventHandler(listener, 'lobby-refresh-tourney-list')
      yield self.fetch(lobbyType)
      return unsubscribe
    })
  }))
  .actions(self => ({
    subscribeRt: flow(function*(lobbyType: number) {
      const listener = (type, event, data) => self.updateList(data)
      const unsubscribe = self.env.lobbyConnector.attachEventHandler(listener, 'lobby-refresh-tourney-list')
      yield self.fetchRegisteredTourney(lobbyType)
      return unsubscribe
    })
  }))
