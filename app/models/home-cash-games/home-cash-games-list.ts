import { flow, Instance, types } from 'mobx-state-tree'
import { HomeCashGamesListItem, HomeCashGamesListItemModel } from './home-cash-games-list-item'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { lobbyType } from '../constants'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    list: types.array(HomeCashGamesListItemModel),
    isLoading: true,
    isTimeoutError: false,
  })
  .volatile(self => ({
    // list: [] as HomeCashGamesListItem[],
  }))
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

    getGameVariant(gameId) { return self.env.lobbyConnector.getGameVariant(String(gameId)).toUpperCase() },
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
    },

  })).actions(self => ({
    fetch: flow(function*() {
      // FIXME: Resolve this ambuguity: we have both auto-response and returned value.
      // const response = yield self.env.lobbyConnector.getTableGroupList(lobbyType.cashGame, 1)
      // self.setList(response)
      yield self.env.lobbyConnector.getTableGroupList(lobbyType.cashGame, 1)
    }),
    subscribe: flow(function*() {
      self.isTimeoutError = false
      self.isLoading = true

      const listener = (data) => {
        self.setList(data)
      }

      const unsubscribe = () => {
        if (self.env.lobbyConnector) {
          self.env.lobbyConnector.removeListener('cashGameGroupListResponse', listener)
          self.env.lobbyConnector.removeListener('refreshCashGameGroup', listener)
        }
      }

      self.env.lobbyConnector.on('cashGameGroupListResponse', listener)
      self.env.lobbyConnector.on('refreshCashGameGroup', listener)

      // @ts-ignore
      yield self.fetch()

      return unsubscribe
    })
  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}
