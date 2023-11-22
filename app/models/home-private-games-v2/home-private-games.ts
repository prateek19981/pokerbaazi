import { flow, Instance, types } from 'mobx-state-tree'

import { SnackbarStatus } from '@constants'
import { Api, Logger } from '@services'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

export const HomePrivateGamesV2Model = types
  .model('HomePrivateGamesV2')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => ({
    hostedTables: [],
    invitedTables: [],
    maxTableCount: null,
    isLoading: true,
    isFailed: false,
    isCreateTableLoading: false,
    tableCreated: {}
  }))
  .actions(self => ({
    fetch: flow(function*() {
      self.isLoading = true
      self.isFailed = false
      try {
        const response = yield Api.getPrivateTableList()
        if (response?.msg) {
          self.hostedTables = response.msg?.hostedTables
          self.invitedTables = response.msg?.invitedTables
        } else {
          self.isFailed = true
        }
      } catch (e) {
        self.isFailed = true
        self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: e.message }, { translate: false })
      }
      self.isLoading = false
    }),

    deletePrivateTable: flow(function*(configId: string) {
      const response = yield Api.deletePrivateTable({ configId })
      if (response?.msg) {
        const hosted = [...self.hostedTables]
        const invited = [...self.invitedTables]
        self.hostedTables = hosted.filter((table) => table.configId !== configId)
        self.invitedTables = invited.filter((table) => table.configId !== configId)
      }
    }),

    createPrivateTable: flow(function*(tableDetails) {
      self.isCreateTableLoading = true
      try {
        const response = yield Api.postCreatePrivateTable(tableDetails)
        self.isCreateTableLoading = false
        if (response?.msg) {
          self.tableCreated[response.msg.inviteCode] = false
          return response?.msg
        } else {
          self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: response.message }, { translate: false })
          Logger.warn('Error:', response.message)
          return null
        }
      } catch (e) {
        self.isCreateTableLoading = false
        self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: e.message }, { translate: false })
      }
    }),

    addPrivateTable: (tableDetails) => {
      const tables = [{ ...tableDetails, isHosted: true }]
      const newTable = {}
      newTable[tableDetails.inviteCode] = true
      self.tableCreated = { ...self.tableCreated, ...newTable }
      self.hostedTables = [...self.hostedTables, ...tables]
    },

    clearList: () => {
      self.invitedTables = []
      self.hostedTables = []
    }

  }))

export interface HomePrivateGamesV2 extends Instance<typeof HomePrivateGamesV2Model> { }
