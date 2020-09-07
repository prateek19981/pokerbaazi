import { flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { Storage } from '@utils'
import { PokerTableViewModel } from '../poker-table-view/poker-table-view'

const ActiveTableInfoModel = types.model('ActiveTableInfo').props({
  tableId: '',
  tableIndex: 0,
})

const MAX_GAME_TABLE_MODEL = 3

const SECURE_STORAGE_USER_DATA = 'USER_DATA'
const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

export const pokerTableMainActions = self => {
  // const initializeGameTable = flow(function*(index: number) {
  //   self.OpenTables[index].responseHandler()
  //   yield self.OpenTables[index].init()
  // })
  // const createGameTableConnection = flow(function*(roomId, tournamentId, serverId, lobbyId) {
  //   if (self.GameTables.size <= MAX_GAME_TABLE_MODEL) {
  //     const tableConnector = self.env.lobbyConnector.getTableConnector(roomId, tournamentId, serverId, lobbyId)
  //     const tableConnectorId = tableConnector ? tableConnector.getId() : null
  //
  //     return tableConnectorId
  //   } else {
  //     console.warn('Already created 3 game table model !')
  //     return null
  //   }
  // })
  // const removeGameTableConnection = tableKeyHash => {
  //   if (self.lobbyConnector) {
  //     const tableConnector = self.lobbyConnector.getTableConnectorById(tableKeyHash)
  //
  //     if (tableConnector) {
  //       tableConnector.removeAllListeners()
  //       self.lobbyConnector.removeTableConnector(tableConnector)
  //       self.OpenTables = []
  //     }
  //   }
  // }

  const resetGameTables = () => {
    if (self.OpenTables.length > 0) {
      self.OpenTables.forEach(model => {
        model.removeGameTableConnection()
      })
      self.OpenTables = []
    }
  }

  const setActiveGameTableInfo = value => {
    self.activeGameTableInfo = value
  }

  const removeOpenTables = index => {
    self.OpenTables.splice(index, 1)
  }

  // const handleJoinTable = flow(function*(
  //   roomId: number,
  //   tournamentId: number,
  //   serverId: number,
  //   lobbyId: number,
  //   index: number,
  // ) {
  //   try {
  //     // setTableLoading(true)
  //     const tableConnectionId = self.getTableConnectorId(roomId, tournamentId, serverId, lobbyId)
  //     self.OpenTables[index].setTableData({ identifier: tableConnectionId, roomId, tournamentId, serverId, lobbyId })
  //     yield self.initializeGameTable(index)
  //     // setTableLoading(false)
  //   } catch (error) {
  //     // setTableLoading(false)
  //     console.error('Error at handleJoinTable: ', error)
  //   }
  // })

  const addTabsOnGameTable = () => {
    if (self.OpenTables.length <= MAX_GAME_TABLE_MODEL) {
      self.OpenTables.push({})
      console.log('self.OpenTables.length', self.OpenTables.length)
    }
  }

  // const handleJoinSimilarTable = flow(function*() {
  //   if (self.openTables.length > 0 && self.openTables.length <= 3) {
  //     const table = Array.from(self.GameTables)[self.GameTables.size - 1][1]
  //     const similarTableId = yield table.getSimilarTable()
  //
  //     if (similarTableId) {
  //       self.tableIds.push(similarTableId.toString())
  //       setTableLoading(false)
  //     } else {
  //       setTableLoading(false)
  //       self.removeOpenTables(self.openTables.length - 1)
  //       console.warn("Didn't find a similar table")
  //     }
  //   }
  // })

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
    setActiveGameTableInfo,
    addTabsOnGameTable,
    removeOpenTables,
    saveTableSettingsAsync,
    loadTableSettingsAsync,
  }
}

export const pokerTableMainViews = self => ({
  get showHideUserActions() {
    return null
  },

  get areAllTablesReady() {
    let flag = true
    const ids = Array.from(self.GameTables.values()).map((table: any) => {
      flag = table.isSocketConnected && flag
    })
    return flag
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
    activeGameTableInfo: types.optional(ActiveTableInfoModel, {}),
    OpenTables: types.optional(types.array(PokerTableViewModel), []),
  })
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {
  removeOpenTables
}
