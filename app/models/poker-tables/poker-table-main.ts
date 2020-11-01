import { detach, flow, getIdentifier, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel, PokerTableIdModel } from '../poker-tables/poker-table-view'
import { hash } from '@utils'

export const MAX_OPEN_TABLES = 3

const pokerTableMainProps = {
  allTablesReady: false,
  autoOpenTables: types.maybeNull(types.array(PokerTableIdModel)),
  activeTable: types.maybeNull(types.reference(PokerTableViewModel)),
  openTables: types.array(PokerTableViewModel),
}

const getTableHash = (table) => 'table-' + hash(`${table.roomId}-${table.tournamentId}-${table.serverId}-${table.lobbyId}`)

const pokerTableMainActions = self => ({

  getAutoOpenTables: flow(function*() {
    self.autoOpenTables = null
    try {
      self.autoOpenTables = yield self.env.lobbyConnector.getUserOpenTableList(1)
    } catch (err) {
      self.autoOpenTables = []
    }
    return self.autoOpenTables
  }),

  openTable: flow(function*(tableInfo: any) {
    const tableId = getTableHash(tableInfo)
    const existingTable = self.openTables.find(table => table.identifier === tableId)
    if (existingTable) return existingTable
    if (!self.canJoinTables) return null
    const table = PokerTableViewModel.create({
      identifier: tableId,
      id: {
        id: tableInfo.id,
        roomId: tableInfo.roomId,
        gameId: tableInfo.gameId,
        tournamentId: tableInfo.tournamentId,
        serverId: tableInfo.serverId,
        lobbyId: tableInfo.lobbyId,
        gameType: tableInfo.gameType,
        serverURL: tableInfo.serverURL,
      }
    })
    self.openTables.push(table)
    self.setActiveTable(table)
    return table
  }),

  joinTable: flow(function*() {
    if (!self.canJoinTables) return null
    const tableInfo = yield self.env.lobbyConnector.getSimilarTable(self.openTables[self.openTables.length - 1])
    const tableId = getTableHash(tableInfo)
    const existingTable = self.openTables.find(table => table.identifier === tableId)
    if (existingTable) return null
    if (tableInfo) {
      const table = PokerTableViewModel.create({ identifier: tableId, id: tableInfo })
      self.openTables.push(table)
      self.setActiveTable(table)
      return table
    }
    return null
  }),

  exitTable: flow(function*(table: any) {
    if (!table) table = self.activeTable
    yield table.removeConnection(true)

    const remainingTables = self.openTables.filter(openTable => openTable !== table)
    self.activeTable = remainingTables[remainingTables.length - 1]
    detach(table)
  }),

  resetOpenTables: flow(function*(quitTable = false) {
    if (self.openTables.length) {
      for (let i = 0; i < self.openTables.length; i++) {
        yield self.openTables[i].removeConnection(quitTable)
      }
      detach(self.openTables)
      self.activeTable = null
      self.openTables = []
    }
  }),

  getActiveTable: () => {
    return self.activeTable
  },

  setActiveTable: table => {
    // self.activeTable = undefined
    if (self.openTables.find(openTable => openTable.identifier === table.identifier)) {
      self.activeTable = table
      self.openTables.forEach(openTable => openTable.setShouldQueueEvents(openTable.identifier !== table.identifier))
    }
  },

  updateReady: (setValue = null) => {
    const newValue = (setValue === null)
      ? self.areAllTablesReady
      : setValue
    console.log('Inside updateReady: ', setValue, newValue)
    if (self.allTablesReady !== newValue) {
      self.allTablesReady = newValue
      console.log('Setting self.allTablesReady to: ', newValue)
    }
  },

})

const pokerTableMainViews = self => ({

  get areAllTablesReady() {
    let result = !!self.openTables.length
    self.openTables.forEach((table: any) => {
      result = result && table.isTableReady
    })
    return result
  },

  get canJoinTables() {
    return self.openTables.length < MAX_OPEN_TABLES
  },

  get hasOpenTables() {
    return self.openTables.length > 0
  },

})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props(pokerTableMainProps)
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
