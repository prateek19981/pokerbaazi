import { flow, Instance, types } from 'mobx-state-tree'
import { HomeCashGamesListItemModel } from './home-cash-games-list-item'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { LobbyType } from '../constants'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withEnvironment)
  .props({
    list: types.array(HomeCashGamesListItemModel),
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    isLoading: true,
    isTimeout: false,
  })
  .views(self => ({
    get filteredList() {
      const filteredListData = self.filterDetails.filter(self.list)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
  }))
  .actions(self => ({
    setList: list => {
      self.list = list || []
      self.filterDetails.setBuyInRange(list)
    },
    clearList: () => {
      self.list.clear()
    }
  }))
  .actions(self => ({
    fetch: flow(function*(listType: string) {
      self.isLoading = true
      const response = yield self.env.lobbyConnector.getTableGroupList(LobbyType.cashGame, 1)
      self.isLoading = false
      self.isTimeout = false
      self.filterDetails.setListType(listType)
      self.setList(response.game)
      return response.game
    }),
  }))
  .actions(self => ({
    subscribe: flow(function*(listType: string) {
      const listener = (type, event, data) => self.setList(data.game)
      const unsubscribe = self.env.lobbyConnector.attachEventHandler(listener, 'lobby-refresh-cash-game-list')
      yield self.fetch(listType)
      return unsubscribe
    })
  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}
