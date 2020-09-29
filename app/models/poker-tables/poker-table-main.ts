import { detach, flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'

const MAX_OPEN_TABLES = 3

export const pokerTableMainActions = self => {

  const attachDataListeners = () => {
    const autoLoadTables = (tables) => {
      tables.forEach(table => {
        self.openTable(table.tableId, table.tournamentId, +table.serverId, table.lobbyId, table.gameType, table.serverURL)
      })
      self.env.lobbyConnector.emit('openGameTables')
    }

    self.env.lobbyConnector
      .once('userOpenTableList', autoLoadTables)
      .on('userTourneyTableList', autoLoadTables)
  }

  const getUserOpenTableList = () => {
    self.env.lobbyConnector.getUserOpenTableList(1)
  }

  const checkTableConnections = flow(function*() {
    self.OpenTables.forEach(async table => table.initialize())
  })

  const addNewTable = () => {
    if (self.canJoinTable) {
      self.OpenTables.push({ })
    } else {
      console.warn('Already at maximum table models')
    }
  }

  const openTable = flow(function*(
    roomId: number,
    tournamentId: number,
    serverId: number,
    lobbyId: number,
    gameType: number,
    serverURL?: string,
  ) {
    const existingTable = self.OpenTables.find((table) =>
      table.roomId === roomId &&
      table.tournamentId === tournamentId &&
      table.serverId === serverId &&
      table.lobbyId === lobbyId &&
      table.gameType === gameType
    )
    if (!existingTable && self.canJoinTable) {
      self.addNewTable()
      self.OpenTables[self.OpenTables.length - 1]
        .setInitialData(roomId, tournamentId, serverId, lobbyId, gameType, serverURL)
    }
  })

  const removeGameTables = flow(function*() {
    if (self.OpenTables.length) {
      for (let i = 0; i < self.OpenTables.length; i++) {
        yield self.OpenTables[i].removeConnection()
      }
      detach(self.OpenTables)
    }
  })

  const setActiveTable = table => {
    self.activeTableId = table.identifier
  }

  const getActiveTable = () => {
    return self.activeTable
  }

  const exitTable = flow(function*() {
    const table = self.activeTable
    yield table.removeConnection()
    detach(table)
  })

  return {
    attachDataListeners,
    getUserOpenTableList,
    checkTableConnections,
    openTable,
    addNewTable,
    exitTable,
    setActiveTable,
    getActiveTable,
    removeGameTables,
  }
}

export const pokerTableMainViews = self => ({
  get areAllTablesReady() {
    let allTablesReady = !!self.OpenTables.length
    self.OpenTables.forEach((table: any) => {
      allTablesReady = table.isTableReady && allTablesReady
    })
    return allTablesReady
  },
  get openTablesCount() {
    return self.OpenTables.length
  },
  get canJoinTable() {
    return self.OpenTables.length < MAX_OPEN_TABLES
  },
  get activeTable() {
    return self.OpenTables.find(table => table.identifier === self.activeTableId)
  },
  getTable(index) {
    return self.OpenTables[index]
  }
})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    activeTableId: 0,
    OpenTables: types.array(PokerTableViewModel),
  })
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
