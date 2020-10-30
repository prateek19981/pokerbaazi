import { detach, flow, getIdentifier, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel, PokerTableIdModel } from '../poker-tables/poker-table-view'
import { hash } from '@utils'

export const MAX_OPEN_TABLES = 3

const pokerTableMainProps = {
  autoOpenTables: types.maybeNull(types.array(PokerTableIdModel)),
  activeTable: types.maybeNull(types.reference(PokerTableViewModel)),
  openTables: types.array(PokerTableViewModel),
}

const getTableHash = (table) => 'table-' + hash(`${table.roomId}-${table.tournamentId}-${table.serverId}-${table.lobbyId}`)

const pokerTableMainActions = self => ({

  cleanTableEventHandlers: () => {
    for (let i = 0; i < self.openTables.length; i++) {
      const table = self.openTables[i]
      table.cleanEventHandler()
      table.setDomReady(false)
    }
  },

  getPlayerOpenTables: flow(function*() {
    self.autoOpenTables = null

    try {
      self.autoOpenTables = yield self.env.lobbyConnector.getUserOpenTableList(1)
    } catch (err) {
      self.autoOpenTables = []
    }

    return self.autoOpenTables

  }),

  checkTableConnections: flow(function*() { self.openTables.forEach(async table => table.initialize()) }),

  openTable: flow(function*(tableInfo: any) {
    const tableIdentifier = getTableHash(tableInfo)
    const existingTable = self.openTables.find(table => table.identifier === tableIdentifier)
    if (existingTable) {
      console.log('Existing table: ', existingTable.identifier)
      return existingTable
    }
    if (self.canJoinTables) {
      const openTable = PokerTableViewModel.create({
        identifier: tableIdentifier,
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
      self.openTables.push(openTable)
      self.setActiveTable(openTable)
      return openTable
    }
    return null
  }),

  joinTable: flow(function*() {
    if (self.canJoinTables) {
      const similarTableInfo = yield self.env.lobbyConnector.getSimilarTable(self.openTables[self.openTables.length - 1])
      if (similarTableInfo && !self.openTables.find(table => table.identifier === getTableHash(similarTableInfo))) {
        const similarTable = PokerTableViewModel.create({
          identifier: getTableHash(similarTableInfo),
          id: similarTableInfo
        })
        self.openTables.push(similarTable)
        self.activeTable = similarTable
        return similarTable
      }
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

  // Is called upon logout and eject from AuthStore.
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

  setActiveTable: table => {
    // self.activeTable = undefined
    if (self.openTables.find(openTable => openTable.identifier === table.identifier)) {
      self.activeTable = table
      self.openTables.forEach(openTable => openTable.setShouldQueueEvents(openTable.identifier !== table.identifier))
    }
  },

  getActiveTable: () => { return self.activeTable }
})

const pokerTableMainViews = self => ({

  get areAllTablesReady() {
    let allTablesReady = !!self.openTables.length
    self.openTables.forEach((table: any) => {
      allTablesReady = allTablesReady && table.isTableReady
    })
    return allTablesReady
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
