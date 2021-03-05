import { flow, Instance, types } from 'mobx-state-tree'
import { HomePrivateGamesListItemModel } from './home-private-games-list-item'
import { withEnvironment } from '../extensions/with-environment'
import { LobbyType } from '../constants'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { withRootStore } from '../extensions/with-root-store'

export const HomePrivateGamesModel = types
  .model('HomePrivateGames')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(self => ({
    list: [],
    maxTableCount: null,
    isLoading: true,
    isFailed: false,
    isCreateTableLoading: false,
  }))
  .actions(self => ({
    fetch: flow(function*(listType: string) {
      self.isLoading = true
      self.isFailed = false
      const response = yield self.env.lobbyConnector.getPrivateTableList(1)
      self.isLoading = false

      if (response && response.success) {
        self.list = response.list
        self.maxTableCount = response.maxTableCount
      } else {
        self.isFailed = true
      }
      return response
    }),

    joinPrivateTable: flow(function*(inviteCode: string, shouldLoad?: boolean) {
      !shouldLoad && (self.isLoading = true)
      const response = yield self.env.lobbyConnector.joinPrivateTable(1, inviteCode)
      if (response.success) {
        !shouldLoad && (self.isLoading = false)
        return response
      }
    }),

    deletePrivateTable: flow(function*(tableId: string) {
      const response = yield self.env.lobbyConnector.deletePrivateTable(1, tableId)
      if (response.isSuccess && response.success) {
        const tableIndex = self.list.findIndex(table => table.id === tableId)
        if (tableIndex >= 0) {
          const list = self.list
          list.splice(tableIndex, 1)
          self.list = [...list]
        }
      }
    }),

    createPrivateTable: flow(function*(tableDetails) {
      if (self.list.length < self.maxTableCount) {
        const { gameType, bigBlind, gameId, maxBuyIn, minBuyIn, players, smallBlind } = tableDetails

        self.isCreateTableLoading = true
        const response = yield self.env.lobbyConnector.createPrivateTable(gameType, bigBlind, gameType, maxBuyIn, minBuyIn, players, smallBlind)
        self.isCreateTableLoading = false
        if (response.success) {
          if (response.tables) {
            self.list = [...self.list, response.tables]
            self.maxTableCount = response.maxTableCount
            return response
          } else {
            self.rootStore.ToasterStore.addSnackbar(response.message, SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
            console.warn('Error:', response.message)
            return null
          }
        }
      }
      return null
    }),

    clearList: () => {
      self.list = []
    }

  }))

export interface HomePrivateGames extends Instance<typeof HomePrivateGamesModel> { }
