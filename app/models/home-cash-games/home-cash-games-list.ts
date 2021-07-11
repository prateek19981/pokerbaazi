import { flow, Instance, types } from 'mobx-state-tree'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { LOBBY_TYPE } from '@constants'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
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
      self.list = []
    }
  }))
  .actions(self => ({
    fetch: flow(function*(listType: string) {
      self.isLoading = true
      self.isFailed = false
      const response = yield self.env.lobbyConnector.getTableGroupList(LOBBY_TYPE.CASH_GAME, 1)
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

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}
