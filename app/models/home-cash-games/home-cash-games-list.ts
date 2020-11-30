import { flow, Instance, types } from 'mobx-state-tree'
import { HomeCashGamesListItem, HomeCashGamesListItemModel } from './home-cash-games-list-item'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { LobbyType } from '../constants'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    list: types.array(HomeCashGamesListItemModel),
    isLoading: true,
    isTimeoutError: false,
  })
  .views(self => ({
    get filteredList() {
      const filteredListData = self.list.filter(item => {
        let isAllowed = self.filterDetails.getBlindsFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getBuyInRangeFilteredResult(item)
        return isAllowed
      })

      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },

  }))
  .actions(self => ({
    setList: list => {
      self.list = list
      self.filterDetails.setBuyInRange(list)
      self.isLoading = false
      self.isTimeoutError = false
    },

    clearList: () => {
      self.list.clear()
    }

  })).actions(self => ({
    fetch: flow(function*() {
      const response = yield self.env.lobbyConnector.getTableGroupList(LobbyType.cashGame, 1)
      self.setList(response)
    }),
    subscribe: flow(function*() {
      self.isTimeoutError = false
      self.isLoading = true

      const listener = (event, data) => {
        if (event === 'lobby-refresh-cash-game-list') {
          self.setList(data.cashGameGroupList)
        }
      }

      const unsubscribe = () => {
        if (self.env.lobbyConnector) {
          self.env.lobbyConnector.removeListener('connector', listener)
        }
      }

      self.env.lobbyConnector.on('connector', listener)

      // @ts-ignore
      yield self.fetch()

      return unsubscribe
    })
  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}
