import { flow, getParent, types } from 'mobx-state-tree'
import { CashGamesItemModel } from './cash-games-item'
import { CashGamesFilterModel, defaultFilterValues } from './cash-games-filter'
import { RootStore } from '..'

export const CashGamesModel = types
  .model('CashGames')
  .props({
    list: types.optional(types.array(CashGamesItemModel), []),
    filterDetails: types.optional(CashGamesFilterModel, defaultFilterValues),
    isLoading: false,
  })
  .views(self => ({
    get filteredList() {
      const filteredList = self.list.filter(item => {
        let isAllowed = true
        isAllowed = self.filterDetails.getBlindsFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getBuyInRangeFilteredResult(item)
        return isAllowed
      })
      self.filterDetails.sortList(filteredList)
      return filteredList
    },
  }))
  .actions(self => {
    const lobbyConnector = getParent<RootStore>(self).lobbyConnector

    const setList = list => {
      self.list = list
      self.isLoading = false
    }

    const getCashGameList = flow(function*(lobbyId) {
      self.isLoading = true

      console.log('lobbyConnector', lobbyConnector)
      try {
        // @ts-ignore
        lobbyConnector.on('tableGroupListResponse', data => self.setList(data))
        yield lobbyConnector.getTableGroupList(lobbyId, 1)
      } catch (err) {
        self.isLoading = false
        console.log('Error at getCashGameList: ', err)
      }
    })

    return { getCashGameList, setList }
  })
