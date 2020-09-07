import { flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { Storage } from '@utils'
import { PokerTableView, PokerTableViewModel } from '../poker-table-view/poker-table-view'

const MAX_POKER_TABLE_MODEL = 3

const SECURE_STORAGE_USER_DATA = 'USER_DATA'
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

  const setActiveGameTableIndex = index => {
    self.activeTableIndex = index
  }

  const removeOpenTables = index => {
    self.OpenTables.splice(index, 1)
    console.log('openTablesLength', self.openTablesLength)
  }

  const addTabsOnGameTable = () => {
    if (self.openTablesLength <= MAX_POKER_TABLE_MODEL) {
      self.OpenTables.push({})
      console.log('openTablesLength', self.openTablesLength)
    }
  }

  const saveTableSettingsAsync = async (tableSettings: any) => {
    const updatedData = await Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
    const isTableSettingsSame = JSON.stringify(updatedData) === JSON.stringify(tableSettings)
    if (!isTableSettingsSame) {
      updatedData && (tableSettings = Object.assign(updatedData, tableSettings))
      await Storage.save(ASYNC_STORAGE_TABLE_SETTINGS, tableSettings, false)
    }
  }

  const loadTableSettingsAsync = async () => {
    const loadedTableSettingsData = await Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
    return loadedTableSettingsData || null
  }

  return {
    resetGameTables,
    setActiveGameTableIndex,
    addTabsOnGameTable,
    removeOpenTables,
    saveTableSettingsAsync,
    loadTableSettingsAsync,
  }
}

export const pokerTableMainViews = self => ({
  // get showHideUserActions() {
  //   return null
  // },

  get areAllTablesReady() {
    let flag = true
    self.OpenTables.forEach((table: any) => {
      flag = table.isSocketConnected && flag
    })
    return flag
  },

  getOpenTable(index) {
    return self.OpenTables[index]
  },

  get openTablesLength() {
    return self.OpenTables.length
  },

  get activeTable(): PokerTableView {
    return self.openTablesLength ? self.OpenTables[self.activeTableIndex] : null
  },
})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    // isTableLoading: true,
    // isTableConnected: false,
    // isTableDomReady: false,
    activeTableIndex: 0,
    OpenTables: types.optional(types.array(PokerTableViewModel), []),
  })
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
