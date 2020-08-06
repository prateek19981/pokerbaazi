import { flow, getParent, types, Instance } from 'mobx-state-tree'
import { CashGamesItemModel } from './item'
import { CashGamesGroupFilterModel, defaultFilterValues } from './filter'
import { CashGames } from '../cash-games'
import { lobbyType } from '../../constants'

/**
 * Cash games group list model.
 */
export const CashGamesGroupListModel = types
  .model('CashGamesGroupList')
  .props({
    list: types.optional(types.array(CashGamesItemModel), []),
    filterDetails: types.optional(CashGamesGroupFilterModel, defaultFilterValues),
    isLoading: false,
  })
  .views(self => ({
    filteredList() {
      const filteredList = self.list.filter(item => {
        let isAllowed = true
        isAllowed = self.filterDetails.getBlindsFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getBuyInRangeFilteredResult(item)
        return isAllowed
      })
      self.filterDetails.sortList(filteredList)
      console.log('filteredList', filteredList)
      console.log('filteredLisasdsat', self.list)
      return filteredList
    },

    get lobbyConnector() {
      return getParent<CashGames>(self).lobbyConnector
    },
  }))
  .actions(self => {
    const setList = list => {
      self.list = list
      self.isLoading = false
    }
    return { setList }
  })
  .actions(self => {
    const getCashGameGroupList = flow(function*() {
      self.isLoading = true

      const listener = data => {
        self.setList(data)
        self.lobbyConnector.removeListener('cashGameGroupListResponse', listener)
      }

      try {
        self.lobbyConnector.on('cashGameGroupListResponse', listener)
        self.lobbyConnector.on('refreshCashGameGroup', listener)
        yield self.lobbyConnector.getTableGroupList(lobbyType.cashGame, 1)
      } catch (err) {
        self.isLoading = false
        console.log('Error at getCashGameGroupList: ', err)
        self.lobbyConnector.removeListener('cashGameGroupListResponse', listener)
        self.lobbyConnector.removeListener('refreshCashGameGroup', listener)
      }
    })

    return { getCashGameGroupList }
  })

export interface CashGamesGroupList extends Instance<typeof CashGamesGroupListModel> {}
