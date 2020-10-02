import { detach, flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'

export const MAX_OPEN_TABLES = 3

const pokerTableMainProps = {
  activeTableId: 0,
  openTables: types.array(PokerTableViewModel),
}

const pokerTableMainActions = self => {

  const cleanTableEventHandlers = () => {
    for (let i = 0; i < self.openTables.length; i++) {
      const table = self.openTables[i]
      table.cleanEventHandler()
      table.setDomReady(false)
    }
  }

  const attachDataListeners = () => {
    const autoLoadTables = (tables) => {
      tables.forEach(table => {
        self.openTable(table.tableId, table.tournamentId, +table.serverId, table.lobbyId, table.gameType, table.serverUrl)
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
    self.openTables.forEach(async table => table.initialize())
  })

  const addNewTable = () => {
    if (self.canJoinTables) {
      self.openTables.push({ })
    } else {
      console.warn('Already at maximum table models')
    }
  }

  const joinTable = flow(function*() {

    console.log('self.canJoinTables: ', self.canJoinTables)
    console.log('self.activeTable: ', self.activeTable)

    if (self.canJoinTables) {

      const similarTableData = yield self.env.lobbyConnector.getSimilarTable(
        self.activeTable.roomId,
        self.activeTable.gameType,
        self.activeTable.lobbyId
      )

      if (similarTableData) {

        const similarTableModel = PokerTableViewModel.create({
          roomId: similarTableData.id,
          tournamentId: similarTableData.tournamentId,
          serverId: +similarTableData.serverId,
          lobbyId: similarTableData.lobbyId,
          gameType: similarTableData.gameType,
        })

        self.openTables.push(similarTableModel)

        return similarTableModel

      }
    }

    return null
  })

  const openTable = flow(function*(
    roomId: number,
    tournamentId: number,
    serverId: number,
    lobbyId: number,
    gameType: number,
    serverUrl?: string,
  ) {
    const existingTable = self.openTables.find((table) => table.roomId === roomId)

    // const existingTable = self.openTables.find((table) =>
    //   table.roomId === roomId &&
    //   table.tournamentId === tournamentId &&
    //   table.serverId === serverId &&
    //   table.lobbyId === lobbyId &&
    //   table.gameType === gameType
    // )

    if (existingTable) {
      return existingTable
    }

    if (!existingTable && self.canJoinTables) {
      const openTableModel = PokerTableViewModel.create({
        roomId,
        tournamentId,
        serverId,
        lobbyId,
        gameType,
        serverUrl,
      })

      self.openTables.push(openTableModel)

      return openTableModel
    }

    return null
  })

  const exitTable = flow(function*() {
    const table = self.activeTable
    yield table.removeConnection()
    detach(table)
  })

  // Is called upon logout and eject from AuthStore.
  const removeGameTables = flow(function*() {
    if (self.openTables.length) {
      for (let i = 0; i < self.openTables.length; i++) {
        yield self.openTables[i].removeConnection()
      }
      detach(self.openTables)
    }
  })

  const setActiveTable = table => {
    self.activeTableId = table.identifier
  }

  const getActiveTable = () => {
    return self.activeTable
  }

  return {
    cleanTableEventHandlers,
    attachDataListeners,
    getUserOpenTableList,
    checkTableConnections,
    openTable,
    addNewTable,
    joinTable,
    exitTable,
    setActiveTable,
    getActiveTable,
    removeGameTables,
  }
}

const pokerTableMainViews = self => ({
  get areAllTablesReady() {
    let allTablesReady = !!self.openTables.length
    self.openTables.forEach((table: any) => {
      allTablesReady = table.isTableReady && allTablesReady
    })
    return allTablesReady
  },
  // get openTablesCount() {
  //   return self.openTables.length
  // },
  get canJoinTables() {
    return self.openTables.length < MAX_OPEN_TABLES
  },
  get hasOpenTables() {
    return self.openTables.length > 0
  },
  get activeTable() {
    // console.log('self.activeTableId: ', self.activeTableId)
    // return self.openTables.find(table => table.id === self.activeTableId)
    return self.openTables.find((table, index) => index === self.activeTableId)
  },
  getTable(index) {
    return self.openTables[index] || null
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
