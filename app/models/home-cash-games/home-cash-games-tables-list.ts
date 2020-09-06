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
    isLoading: false,
  })
  .views(self => ({
    get filteredList() {
      if (self.filterDetails.headsUp || self.filterDetails.hideFullTables || self.filterDetails.runItTwice) {
        return self.list.filter(item => {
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
      }
      return self.list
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
    const getCashGameTableList = flow(function*(gameId: number, gameType: number, coinType: number, bigBlind: number) {
      self.isLoading = true

      const listener = data => {
        self.setList(data)
        self.env.lobbyConnector && self.env.lobbyConnector.removeListener('cashGameTableListResponse', listener)
      }
      try {
        self.env.lobbyConnector.on('cashGameTableListResponse', listener)
        yield self.env.lobbyConnector.getCashGameTableList(gameId, gameType, coinType, bigBlind)
      } catch (err) {
        console.error('Error at getCashGameTableList(): ', err)
        self.isLoading = false
        self.env.lobbyConnector.removeListener('cashGameTableListResponse', listener)
      }
      return self.list
    })

    return { getCashGameTableList }
  })

type CashGamesTableListType = Instance<typeof HomeCashGamesTablesListModel>

export interface CashGamesTableList extends CashGamesTableListType {}

type CashGamesTableListSnapshotType = SnapshotOut<typeof HomeCashGamesTablesListModel>
