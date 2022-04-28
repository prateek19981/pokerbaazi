import { flow, Instance, types } from 'mobx-state-tree'

import { SnackbarStatus } from '@constants'
import { Logger } from '@services'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

export const HomePrivateGamesModel = types
  .model('HomePrivateGames')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => ({
    list: [],
    maxTableCount: null,
    isLoading: true,
    isFailed: false,
    isCreateTableLoading: false,
  }))
  .actions(self => ({
    fetch: flow(function*() {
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
        const { gameType, smallBlind, bigBlind, minBuyIn, maxBuyIn, players } = tableDetails
        self.isCreateTableLoading = true
        const response = yield self.env.lobbyConnector.createPrivateTable(gameType, smallBlind, bigBlind, minBuyIn, maxBuyIn, players)
        self.isCreateTableLoading = false
        if (response.success) {
          if (response.tables) {
            self.list = [...self.list, response.tables]
            return response
          } else {
            self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: response.message }, { translate: false })
            Logger.warn('Error:', response.message)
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
