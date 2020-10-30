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

const pokerTableMainActions = self => {

  const cleanTableEventHandlers = () => {
    for (let i = 0; i < self.openTables.length; i++) {
      const table = self.openTables[i]
      table.cleanEventHandler()
      table.setDomReady(false)
    }
  }

  const getPlayerOpenTables = flow(function*() {
    self.autoOpenTables = null

    try {
      self.autoOpenTables = yield self.env.lobbyConnector.getUserOpenTableList(1)
    } catch (err) {
      self.autoOpenTables = []
    }

    return self.autoOpenTables

  })

  const checkTableConnections = flow(function*() {
    self.openTables.forEach(async table => table.initialize())
  })

  const openTable = flow(function*(tableInfo: any) {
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
  })

  const joinTable = flow(function*() {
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
  })

  const exitTable = flow(function*(table: any) {
    if (!table) table = self.activeTable
    yield table.removeConnection(true)

    const remainingTables = self.openTables.filter(openTable => openTable !== table)
    self.activeTable = remainingTables[remainingTables.length - 1]
    detach(table)
  })

  // Is called upon logout and eject from AuthStore.
  const resetOpenTables = flow(function*(quitTable = false) {
    if (self.openTables.length) {
      for (let i = 0; i < self.openTables.length; i++) {
        yield self.openTables[i].removeConnection(quitTable)
      }
      detach(self.openTables)
      self.activeTable = null
      self.openTables = []
    }
  })

  const setActiveTable = table => {
    // self.activeTable = undefined
    if (self.openTables.find(openTable => openTable.identifier === table.identifier)) {
      self.activeTable = table
      self.openTables.forEach(openTable => openTable.setShouldQueueEvents(openTable.identifier !== table.identifier))
    }
  }

  const getActiveTable = () => {
    return self.activeTable
  }

  return {
    cleanTableEventHandlers,
    getPlayerOpenTables,
    checkTableConnections,
    openTable,
    joinTable,
    exitTable,
    setActiveTable,
    getActiveTable,
    resetOpenTables,
  }
}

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
