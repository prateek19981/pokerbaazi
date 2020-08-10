import { flow, getParent, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { CashGamesTableItemModel } from './item'
import { CashGames } from '../cash-games'
import { CashGamesTableFilterModel, defaultFilterValues } from './filter'

/**
 * Cash games table list model.
 */
export const CashGamesTableListModel = types
  .model('CashGamesTableList')
  .props({
    list: types.array(CashGamesTableItemModel),
    filterDetails: types.optional(CashGamesTableFilterModel, defaultFilterValues),
    isLoading: false,
  })
  .views(self => ({
    get lobbyConnector() {
      return getParent<CashGames>(self).lobbyConnector
    },
    get filteredList() {
      if (
        self.filterDetails.headsUp ||
        self.filterDetails.hideFullTables ||
        self.filterDetails.runItTwice
      ) {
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
    const getCashGameTableList = flow(function*(
      gameId: number,
      gameType: number,
      coinType: number,
      bigBlind: number,
    ) {
      self.isLoading = true

      const listener = data => {
        self.setList(data)
        self.lobbyConnector.removeListener('cashGameTableListResponse', listener)
      }
      try {
        self.lobbyConnector.on('cashGameTableListResponse', listener)
        yield self.lobbyConnector.getCashGameTableList(gameId, gameType, coinType, bigBlind)
      } catch (err) {
        console.error('Error at getCashGameTableList(): ', err)
        self.isLoading = false
        self.lobbyConnector.removeListener('cashGameTableListResponse', listener)
      }
      return self.list
    })

    return { getCashGameTableList }
  })

type CashGamesTableListType = Instance<typeof CashGamesTableListModel>

export interface CashGamesTableList extends CashGamesTableListType {}

type CashGamesTableListSnapshotType = SnapshotOut<typeof CashGamesTableListModel>
