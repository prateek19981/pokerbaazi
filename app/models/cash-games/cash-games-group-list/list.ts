import { flow, getParent, types, Instance } from 'mobx-state-tree'
import { CashGamesItemModel, CashGamesItemType } from './item'
import { CashGamesGroupFilterModel, defaultFilterValues } from './filter'
import { CashGames } from '../cash-games'
import { lobbyType } from '../../constants'

/**
 * Cash games group list model.
 */
export const CashGamesGroupListModel = types
  .model('CashGamesGroupList')
  .props({
    // list: types.optional(types.array(CashGamesItemModel), []),
    list: types.array(CashGamesItemModel),
    filterDetails: types.optional(CashGamesGroupFilterModel, defaultFilterValues),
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

    get lobbyConnector() {
      return getParent<CashGames>(self).lobbyConnector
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
      yield self.lobbyConnector.getSocket()
      yield self.lobbyConnector.getTableGroupList(lobbyType.cashGame, 1)
    })

    const subscribe = flow(function*() {
      self.isTimeoutError = false
      self.isLoading = true

      const listener = data => {
        self.setList(data)
      }

      const unsubscribe = () => {
        if (self.lobbyConnector) {
          self.lobbyConnector.removeListener('cashGameGroupListResponse', listener)
          self.lobbyConnector.removeListener('refreshCashGameGroup', listener)
        }
      }

      try {
        self.lobbyConnector.on('cashGameGroupListResponse', listener)
        self.lobbyConnector.on('refreshCashGameGroup', listener)
        yield fetch()
      } catch (err) {
        console.warn('Error at getCashGameGroupList: ', err)
        self.isTimeoutError = true
        self.isLoading = false
        unsubscribe()
      }

      return unsubscribe
    })

    return { subscribe, fetch }
  })

export interface CashGamesGroupList extends Instance<typeof CashGamesGroupListModel> {}
