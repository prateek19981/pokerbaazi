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
  })
  .volatile(() => ({
    isLoading: true,
    isFailed: false,
  }))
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
      self.isFailed = false
      const response = yield self.env.lobbyConnector.getTableGroupList(LobbyType.cashGame, 1)
      if (response && response.success) {
        self.filterDetails.setListType(listType)
        self.setList(response.list)
        self.isLoading = false
        return response.list
      } else {
        self.isFailed = true
      }
    }),
  }))
  .actions(self => ({
    subscribe: flow(function*(listType: string, fetchList = true) {
      const listener = (type, event, data) => self.setList(data.game)
      const unsubscribe = self.env.lobbyConnector.attachEventHandler(listener, 'lobby-refresh-cash-game-list')
      if (fetchList) {
        yield self.fetch(listType)
      }
      return unsubscribe
    })
  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}
