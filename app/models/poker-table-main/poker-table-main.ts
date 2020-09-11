import { flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { Storage } from '@utils'
import { PokerTableView, PokerTableViewModel } from '../poker-table-view/poker-table-view'

const MAX_POKER_TABLE_MODEL = 3

const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

export const pokerTableMainActions = self => {
  const resetGameTables = () => {
    if (self.openTablesLength > 0) {
      self.OpenTables.forEach(model => {
        model.removeGameTableConnection()
      })
      self.OpenTables = []
    }
  }

  const checkTableConnection = flow(function*() {
    self.OpenTables.forEach(async table => {
      await table.reconnectTable()
    })
  })

  const setActiveGameTableIndex = index => {
    self.activeTableIndex = index
  }

  const removeOpenTables = index => {
    self.OpenTables.splice(index, 1)
    for (let i = 0; i < self.openTablesLength; i++) {
      self.getOpenTable(i).setTableIndex(i)
    }
  }

  const addTabsOnGameTable = () => {
    if (self.openTablesLength <= MAX_POKER_TABLE_MODEL) {
      self.OpenTables.push({})
    } else {
      console.warn('Already at maximum table models')
    }
  }

  const joinTable = flow(function*(
    roomId: number,
    tournamentId: number,
    serverId: number,
    lobbyId: number,
    gameType: number,
  ) {
    let flag = true
    yield self.checkTableConnection()
    if (self.openTablesLength < 3) {
      for (let i = 0; i < self.openTablesLength; i++) {
        if (self.getOpenTable(i).roomId === roomId) {
          flag = false
          break
        }
      }
      if (flag) {
        self.addTabsOnGameTable()
        const tableIndex = self.openTablesLength ? self.openTablesLength - 1 : 0
        yield self
          .getOpenTable(tableIndex)
          .createGameTableConnection(roomId, tournamentId, serverId, lobbyId, gameType, tableIndex)
      }
    }
  })

  const saveTableSettings = async (tableSettings: any) => {
    const updatedData = await Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
    const isTableSettingsSame = JSON.stringify(updatedData) === JSON.stringify(tableSettings)
    if (!isTableSettingsSame) {
      updatedData && (tableSettings = Object.assign(updatedData, tableSettings))
      await Storage.save(ASYNC_STORAGE_TABLE_SETTINGS, tableSettings, false)
    }
  }

  const loadTableSettings = async () => {
    const loadedTableSettingsData = await Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
    return loadedTableSettingsData || null
  }

  return {
    resetGameTables,
    checkTableConnection,
    joinTable,
    setActiveGameTableIndex,
    addTabsOnGameTable,
    removeOpenTables,
    saveTableSettings,
    loadTableSettings,
  }
}

export const pokerTableMainViews = self => ({
  get areAllTablesReady() {
    let allTablesReady = !!self.openTablesLength
    self.OpenTables.forEach((table: any) => {
      allTablesReady = table.isTableReady && allTablesReady
    })
    return allTablesReady
  },

  getOpenTable(index) {
    return self.OpenTables[index]
  },

  get openTablesLength() {
    return self.OpenTables.length
  },

  get activeTable(): PokerTableView {
    return self.openTablesLength && self.openTablesLength > self.activeTableIndex
      ? self.OpenTables[self.activeTableIndex]
      : null
  },
})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    activeTableIndex: 0,
    OpenTables: types.optional(types.array(PokerTableViewModel), []),
  })
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
