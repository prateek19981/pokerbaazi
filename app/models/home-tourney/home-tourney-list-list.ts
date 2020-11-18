import { flow, types } from 'mobx-state-tree'
import { HomeTourneyListItemModel } from './home-tourney-list-item'
import { lobbyType, tourneyType } from '../constants'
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
    filterDetails: types.optional(HomeTourneyFilterModel, defaultFilterValues),
    isLoading: false,
    isTimeoutError: false,
  })
  .views(self => ({
    get filteredList() {
      const filteredList = self.list.filter(item => {
        let isAllowed = true
        // isAllowed = self.filterDetails.getBuyInFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getFormatFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getCategoryFilteredResult(item)
        return isAllowed
      })
      self.filterDetails.sortList(filteredList)
      return filteredList
    },

    get satelliteList() {
      const filteredList = self.list.filter(item => {
        let isAllowed = true
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getFormatFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getCategoryFilteredResult(item)
        return isAllowed
      })
      return filteredList.sort((a, b) => a.startTime - b.startTime).filter(item => {
        // return item.type.includes(tourneyType.satellite)
        return item.type === tourneyType.satellite
      })
    },

    get plsList() {
      const filteredList = self.list.filter(item => {
        let isAllowed = true
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getFormatFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getCategoryFilteredResult(item)
        return isAllowed
      })
      return filteredList.sort((a, b) => a.startTime - b.startTime).filter(item => {
        // return item.type.includes(tourneyType.special1)
        return item.type === tourneyType.satellite
      })
    },

    get nlpList() {
      const filteredList = self.list.filter(item => {
        let isAllowed = true
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getFormatFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getCategoryFilteredResult(item)
        return isAllowed
      })
      return filteredList.sort((a, b) => a.startTime - b.startTime).filter(item => {
        // return item.type.includes(tourneyType.special2)
        return item.type === tourneyType.satellite
      })
    },
  }))
  .actions(self => ({

    setList: list => {
      self.list = list
      self.filterDetails.setBuyInRange(list)
      self.isLoading = false
      self.isTimeoutError = false
    },

    updateList: list => {
      for (let i = 0; i < list.length; i++) {
        for (let j = 0; j < self.list.length; j++) {
          if (list[i].tourneyId === self.list[j].tourneyId) {
            self.list[j].playerCount = list[i].playerCount
            self.list[j].winAmount = list[i].winAmount
            self.list[j].type = list[i].type
            self.list[j].status = list[i].status
          }
        }
      }
    },

    clearList: () => {
      self.list.clear()
    },

  }))
  .actions(self => ({
    fetch: flow(function*() {
      const result = yield self.env.lobbyConnector.getTableGroupList(lobbyType.tourney, 1)
      self.setList(result)
    }),
  }))
  .actions(self => ({

    subscribe: flow(function*() {
      self.isLoading = true
      self.isTimeoutError = false

      const groupListListener = (data) => {
        self.setList(data)
      }

      const refreshTourneyListListener = (data) => {
        self.updateList(data)
      }

      const unsubscribe = () => {
        if (self.env.lobbyConnector) {
          self.env.lobbyConnector.removeListener('tourneyGroupListResponse', groupListListener)
          self.env.lobbyConnector.removeListener('refreshTourneyList', refreshTourneyListListener)
        }
      }

      self.env.lobbyConnector.on('tourneyGroupListResponse', groupListListener)
      self.env.lobbyConnector.on('refreshTourneyList', refreshTourneyListListener)

      yield self.fetch()

      return unsubscribe
    })
  }))
