import { flow, Instance, types } from 'mobx-state-tree'
import { HomeCashGamesListItemModel } from './home-cash-games-list-item'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
// import { HomeCashGames } from '../cash-games'
import { lobbyType } from '../constants'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withEnvironment)
  .props({
    list: types.array(HomeCashGamesListItemModel),
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    isLoading: false,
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
  .actions(self => {
    const setList = list => {
      self.list = list
      self.filterDetails.setBuyInRange(list)
      self.isLoading = false
      self.isTimeoutError = false
    }

    return { setList }
  })
  .actions(self => {
    const fetch = flow(function*() {
      // yield self.env.lobbyConnector.getSocket()
      yield self.env.lobbyConnector.getTableGroupList(lobbyType.cashGame, 1)
    })

    const subscribe = flow(function*() {
      self.isTimeoutError = false
      self.isLoading = true

      const listener = data => {
        self.setList(data)
      }

      const unsubscribe = () => {
        if (self.env.lobbyConnector) {
          self.env.lobbyConnector.removeListener('cashGameGroupListResponse', listener)
          self.env.lobbyConnector.removeListener('refreshCashGameGroup', listener)
        }
      }

      try {
        self.env.lobbyConnector.once('cashGameGroupListResponse', listener)
        self.env.lobbyConnector.on('refreshCashGameGroup', listener)
        yield fetch()
      } catch (err) {
        console.error('Error at getCashGameGroupList: ', err)
        self.isTimeoutError = true
        self.isLoading = false
        unsubscribe()
      }

      return unsubscribe
    })

    return { subscribe, fetch }
  })

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}
