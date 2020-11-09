import { flow, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { HomeCashGamesTablesItemModel } from './home-cash-games-tables-item'
// import { HomeCashGames } from '../cash-games'
import { defaultFilterValues, HomeCashGamesTablesFilterModel } from './home-cash-games-tables-filter'
import { withEnvironment } from '../extensions/with-environment'

export const HomeCashGamesTablesListModel = types
  .model('HomeCashGamesTablesListModel')
  .extend(withEnvironment)
  .props({
    list: types.array(HomeCashGamesTablesItemModel),
    filterDetails: types.optional(HomeCashGamesTablesFilterModel, defaultFilterValues),
    isLoading: true,
  })
  .views(self => ({
    get filteredList() {
      if (self.filterDetails.headsUp || self.filterDetails.hideFullTables || self.filterDetails.runItTwice) {
        let filteredListData = self.list.filter(item => {
          let isAllowed = true

          if (self.filterDetails.headsUp) {
            isAllowed = self.filterDetails.getHeadsUpFilteredResult(item)
          }
          if (isAllowed && self.filterDetails.runItTwice) {
            isAllowed = self.filterDetails.getRunItTwiceFilteredResult(item)
          }
          if (isAllowed && self.filterDetails.hideFullTables) {
            isAllowed = self.filterDetails.getHideFullTablesFilteredResult(item)
          }

          return isAllowed
        })

        filteredListData = self.filterDetails.sortList(filteredListData)
        return filteredListData
      }

      return self.filterDetails.sortList(self.list)
    },

    getGameVariant(gameId) { return self.env.lobbyConnector.getGameVariant(String(gameId)).toUpperCase() },
  }))
  .actions(self => ({
    setList: list => {
      self.list = list
      self.isLoading = false
    },

    clearList: () => {
      self.list.clear()
    }

  }))
  .actions(self => ({
    getCashGameTableList: flow(function*(gameId: number, gameType: number, coinType: number, bigBlind: number) {
      self.isLoading = true

      const response = yield self.env.lobbyConnector.getCashGameTableList(gameId, gameType, coinType, bigBlind)
      self.setList(response)

      const listener = (event, data) => {
        if (event === 'game-cash-game-table-list-response') {
          self.setList(data)
        }
      }

      self.env.lobbyConnector.on('mobx', listener)

      const unsubscribe = () => {
        self.env.lobbyConnector.removeListener('cashGameTableListResponse', listener)
      }
      return unsubscribe
    })

  }))

type CashGamesTableListType = Instance<typeof HomeCashGamesTablesListModel>

export interface CashGamesTableList extends CashGamesTableListType {}

type CashGamesTableListSnapshotType = SnapshotOut<typeof HomeCashGamesTablesListModel>
