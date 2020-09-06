import { flow, Instance, types } from 'mobx-state-tree'
import { GameTableModel } from '../poker-table-view'
import { GamePokerModalsModel } from '../poker-modals/poker-modals'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { Alert } from 'react-native'

const ActiveTableInfoModel = types.model('ActiveTableInfo').props({
  tableId: '',
  tableIndex: 0,
})

const MAX_GAME_TABLE_MODEL = 3

export const pokerTableTabsActions = self => {
  const getTableConnectorId = (roomId, tournamentId, serverId, lobbyId) => {
    const tableConnector = self.env.lobbyConnector.getTableConnector(roomId, tournamentId, serverId, lobbyId)
    return tableConnector ? tableConnector.getId() : null
  }

  const initializeGameTable = flow(function* (tableConnectorId, roomId: number, tournamentId: number, serverId: number, lobbyId: number) {
    if (!self.GameTables.has(tableConnectorId.toString())) {
      self.GameTables.set(tableConnectorId, { roomId, tournamentId, serverId, lobbyId, identifier: tableConnectorId })
      self.GameTables.get(tableConnectorId).responseHandler()
      yield self.GameTables.get(tableConnectorId).init()
    }
  })

  const createGameTableConnection = flow(function* (roomId, tournamentId, serverId, lobbyId) {
    if (self.GameTables.size <= MAX_GAME_TABLE_MODEL) {
      const tableConnectorId = getTableConnectorId(roomId, tournamentId, serverId, lobbyId)
      yield initializeGameTable(tableConnectorId, roomId, tournamentId, serverId, lobbyId)
      return tableConnectorId
    } else {
      console.warn('Already created 3 game table model !')
      return null
    }
  })
  const removeGameTableConnection = tableKeyHash => {
    if (self.lobbyConnector) {
      const tableConnector = self.lobbyConnector.getTableConnectorById(tableKeyHash)

      if (tableConnector) {
        tableConnector.removeAllListeners()
        self.lobbyConnector.removeTableConnector(tableConnector)
        self.GameTables.delete(tableKeyHash)
      }
    }
  }

  const resetGameTables = () => {
    if (self.GameTables.size > 0) {
      Array.from(self.GameTables).forEach(model => self.removeGameTableConnection(Number(model[0])))
      self.tableIds = []
      self.openTables = [1]
    }
  }
  const setActiveGameTableInfo = value => {
    self.activeGameTableInfo = value
  }

  const removeTableIds = (tableId: string) => {
    self.tableIds = self.tableIds.filter(id => id !== tableId)
  }

  const setTableLoading = loading => {
    self.isTableLoading = loading
  }

  const removeOpenTables = index => {
    self.openTables.splice(index, 1)
    index <= self.tableIds.length - 1 && self.tableIds.splice(index, 1)
  }

  const handleJoinTable = flow(function* (roomId: number, tournamentId: number, serverId: number, lobbyId: number) {
    try {
      setTableLoading(true)
      const tableConnectionId = self.getTableConnectorId(roomId, tournamentId, serverId, lobbyId)
      self.tableIds.push(tableConnectionId.toString())
      yield self.initializeGameTable(tableConnectionId, roomId, tournamentId, serverId, lobbyId)
      setTableLoading(false)
    } catch (error) {
      setTableLoading(false)
      console.error('Error at handleJoinTable: ', error)
    }
  })

  const addTabsOnGameTable = () => {
    self.openTables.push(self.openTables[self.openTables.length - 1] + 1)
  }

  const handleJoinSimilarTable = flow(function* () {
    if (self.openTables.length > 0 && self.openTables.length <= 3) {
      const table = Array.from(self.GameTables)[self.GameTables.size - 1][1]
      const similarTableId = yield table.getSimilarTable()

      if (similarTableId) {
        self.tableIds.push(similarTableId.toString())
        setTableLoading(false)
      } else {
        setTableLoading(false)
        self.removeOpenTables(self.openTables.length - 1)
        Alert.alert('Didn\'t find a similar table')
      }
    }
  })

  return {
    createGameTableConnection,
    initializeGameTable,
    handleJoinTable,
    handleJoinSimilarTable,
    removeGameTableConnection,
    getTableConnectorId,
    resetGameTables,
    setActiveGameTableInfo,
    setTableLoading,
    addTabsOnGameTable,
    removeOpenTables,
  }
}

export const pokerTableTabsViews = self => ({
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

export const PokerTableTabsModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    isTableLoading: true,
    // isSocketConnected: false,
    isTableDomReady: false,
    GameTables: types.map(GameTableModel),
    activeGameTableInfo: types.optional(ActiveTableInfoModel, {}),
    GamePokerModal: types.optional(GamePokerModalsModel, {}),
    openTables: types.optional(types.array(types.number), [1]),
    tableIds: types.optional(types.array(types.string), []),
  })
  .views(pokerTableTabsViews)
  .actions(pokerTableTabsActions)

export interface PokerTableTabs extends Instance<typeof PokerTableTabsModel> {}
