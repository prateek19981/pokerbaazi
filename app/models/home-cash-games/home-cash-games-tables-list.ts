import { flow, Instance, types } from 'mobx-state-tree'
import { defaultFilterValues, HomeCashGamesTablesFilterModel } from './home-cash-games-tables-filter'
import { withEnvironment } from '../extensions/with-environment'
import { Api } from '@services'

export const HomeCashGamesTablesListModel = types
  .model('HomeCashGamesTablesListModel')
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesTablesFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    isLoading: true,
  }))
  .views(self => ({
    get filteredList() {

      if (self.filterDetails.headsUp || self.filterDetails.hideFullTables || self.filterDetails.runItTwice || self.filterDetails.turbo) {
        const filteredListData = self.list.filter(item => {
          let isAllowed = true

          if (self.filterDetails.headsUp) {
            isAllowed = self.filterDetails.getHeadsUpFilteredResult(item)
          }

          if (self.filterDetails.turbo) {
            isAllowed = self.filterDetails.getTurboFilteredResult(item)
          }

          if (isAllowed && self.filterDetails.runItTwice) {
            isAllowed = self.filterDetails.getRunItTwiceFilteredResult(item)
          }

          if (isAllowed && self.filterDetails.hideFullTables) {
            isAllowed = self.filterDetails.getHideFullTablesFilteredResult(item)
          }

          return isAllowed
        })

        return filteredListData
      }
      return self.list
    },

  }))
  .actions(self => ({
    setList: list => {
      self.list = list
      self.isLoading = false
    },

    clearList: () => {
      self.list = []
    }

  }))
  .actions(self => ({

    getCashGameTableList: flow(function*(gameId: number, gameType: number, coinType: number, bigBlind: number) {

      self.isLoading = true

      const response = yield self.env.lobbyConnector.getCashGameTableList(gameId, gameType, coinType, bigBlind)

      if (response?.success) {
        // console.log('cashGameTableList', response.list)
        self.setList(response.list)
        return response.list
      }

      self.isLoading = false
    }),

    getTableList: flow(function*(configId: number, lobbyId: number) {
      self.isLoading = true
      try {
        const response = yield Api.getTableList({ lobbyId, configId })
        const list = response?.msg?.list
        // console.log('table list', list)
        self.setList(list)
        return list
      } catch (e) {
        self.setList([])
      }
      self.isLoading = false
    }),

    getCashTableList: flow(function*(smallBlind: number, bigBlind: number, miniGameTypeId: number, coinTypeId: number) {
      self.isLoading = true
      try {
        const response = yield Api.getCashTableList({
          smallBlind,
          bigBlind,
          miniGameTypeId,
          coinTypeId,
        })
        const list = response?.msg?.list
        // console.log('list', JSON.stringify(list, null, 2))
        self.setList(list)
        return list
      } catch (e) {
        self.setList([])
      }
      self.isLoading = false
    })

  }))

type CashGamesTableListType = Instance<typeof HomeCashGamesTablesListModel>

export interface CashGamesTableList extends CashGamesTableListType {}
