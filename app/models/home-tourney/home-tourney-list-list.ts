import { flow, types } from 'mobx-state-tree'
import { HomeTourneyListItemInstance, HomeTourneyListItemModel } from './home-tourney-list-item'
import { LobbyType, TourneyType } from '../constants'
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

      self.filterDetails.sortList(filteredList)

      return filteredList.filter(item => {
        return item.type === TourneyType.satellite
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

      self.filterDetails.sortList(filteredList)

      return filteredList.filter(item => {
        return item.type === TourneyType.special1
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

      self.filterDetails.sortList(filteredList)

      return filteredList.filter(item => {
        return item.type === TourneyType.special2
      })

    },
  }))
  .actions(self => ({

    setList: list => {
      self.list = list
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

      self.list = [...self.list] as HomeTourneyListItemInstance
    },

    clearList: () => {
      self.list.clear()
    },

  }))
  .actions(self => ({
    fetch: flow(function*(lobbyType: number) {
      const data = yield self.env.lobbyConnector.getTableGroupList(lobbyType, 1)
      self.setList(data)
    }),
  }))
  .actions(self => ({

    subscribe: flow(function*(lobbyType: number) {
      self.isLoading = true
      self.isTimeoutError = false

      const groupListListener = (data) => {
        self.setList(data)
      }

      const refreshTourneyListListener = (type, event, data) => {
        if (event === 'lobby-refresh-tourney-list') {
          self.updateList(data.userTourneyList)
        }
      }

      const unsubscribe = () => {
        if (self.env.lobbyConnector) {
          self.env.lobbyConnector.removeListener('connector', refreshTourneyListListener)
        }
      }

      self.env.lobbyConnector.on('connector', refreshTourneyListListener)

      yield self.fetch(lobbyType)

      return unsubscribe
    })
  }))
