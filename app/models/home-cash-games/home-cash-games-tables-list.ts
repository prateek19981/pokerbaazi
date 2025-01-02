import { Api, Logger } from '@services'
import { flow, types } from 'mobx-state-tree'
import { Environment } from '../environment'
import { withRootStore } from '../extensions'
import { defaultFilterValues, HomeCashGamesTablesFilterModel } from './home-cash-games-tables-filter'

export const HomeCashGamesTablesListModel = types
  .model('HomeCashGamesTablesListModel')
  .extend(withRootStore)
  .props({
    filterDetails: types.optional(HomeCashGamesTablesFilterModel, defaultFilterValues)
  })
  .volatile(() => ({
    list: [] as CashGameTableType[],
    isLoading: true
  }))
  .views((self) => ({
    get filteredList(): CashGameTableType[] {
      if (self.filterDetails.headsUp || self.filterDetails.hideFullTables || self.filterDetails.bombPot || self.filterDetails.runItTwicePlusOne || self.filterDetails.runItTwice || self.filterDetails.turbo || self.filterDetails.evCashout) {
        return self.list.filter((item) => {
          let isAllowed = true
          if (self.filterDetails.headsUp) {
            isAllowed = self.filterDetails.getHeadsUpFilteredResult(item)
          }

          if (self.filterDetails.turbo) {
            isAllowed = self.filterDetails.getTurboFilteredResult(item)
          }

          if (isAllowed && self.filterDetails.bombPot) {
            isAllowed = self.filterDetails.getBombPotTablesFilteredResult(item)
          }

          if (isAllowed && self.filterDetails.runItTwice) {
            isAllowed = self.filterDetails.getRunItTwiceFilteredResult(item)
          }

          if (isAllowed && self.filterDetails.evCashout) {
            isAllowed = self.filterDetails.getEvCashoutFilteredResult(item)
          }

          if (isAllowed && self.filterDetails.runItTwicePlusOne) {
            isAllowed = self.filterDetails.getRunItTwicePlusOneFilteredResult(item)
          }

          if (isAllowed && self.filterDetails.hideFullTables) {
            isAllowed = self.filterDetails.getHideFullTablesFilteredResult(item)
          }

          return isAllowed
        })
      }
      return self.list
    }
  }))
  .actions((self) => ({
    setList: (list: CashGameTableType[]): void => {
      self.list = list
      self.isLoading = false
    },

    clearList: (): void => {
      self.list = []
    }
  }))
  .actions((self) => ({
    getCashGameTableList: flow(function *(gameId: number, gameType: number, coinType: number, bigBlind: number) {
      self.isLoading = true
      try {
        const response = yield Environment.lobbyConnector?.getCashGameTableList(gameId, gameType, coinType, bigBlind)
        if (response?.success) {
          self.setList(response.list)
          return response.list
        }
      } catch (error) {
        self.setList([])
        Logger.error(`HomeCashGamesTablesListModel::getCashGameTableList - e - ${error}`, error)
      }
      self.isLoading = false
    }),

    getTableList: flow(function *(configId: number, lobbyId: number) {
      self.isLoading = true
      try {
        const response = yield Api.getTableList({ lobbyId, configId, isBombpot: self.rootStore.AppStateStore.isBombPotEnabled })
        const list = response?.msg?.list
        self.setList(list)
        return list
      } catch (error) {
        self.setList([])
        Logger.error(`HomeCashGamesTablesListModel::getTableList - e - ${error}`, error)
      }
      self.isLoading = false
    }),

    getTableListForConfigs: flow(function *(configIds: number[], lobbyId: number) {
      self.isLoading = true
      try {
        const response = yield Api.getTableListForConfigs({ lobbyId, configIds, isBombpot: self.rootStore.AppStateStore.isBombPotEnabled })
        const list = response?.msg?.list
        self.setList(list)
        return list
      } catch (error) {
        self.setList([])
        Logger.error(`HomeCashGamesTablesListModel::getTableListForConfigs - e - ${error}`, error)
      }
      self.isLoading = false
    }),

    getCashTableList: flow(function *(smallBlind: number, bigBlind: number, miniGameTypeId: number, coinTypeId: number) {
      self.isLoading = true
      try {
        const response = yield Api.getCashTableList({
          smallBlind,
          bigBlind,
          miniGameTypeId,
          coinTypeId,
          isBombpot: self.rootStore.AppStateStore.isBombPotEnabled
        })
        const list = response?.msg?.list
        self.setList(list)
        return list
      } catch (error) {
        self.setList([])
        Logger.error(`HomeCashGamesTablesListModel::getCashTableList - e - ${error}`, error)
      }
      self.isLoading = false
    })
  }))
