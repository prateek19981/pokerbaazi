import { detach, flow, getIdentifier, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel, PokerTableIdModel } from '../poker-tables/poker-table-view'
import { hash } from '@utils'

export const MAX_OPEN_TABLES = 3

const pokerTableMainProps = {
  activeTable: types.maybeNull(types.reference(PokerTableViewModel)),
  openTables: types.array(PokerTableViewModel),
  playTables1: types.maybeNull(types.array(PokerTableIdModel)),
  playTables2: types.maybeNull(types.array(PokerTableIdModel)),
  // blockerVisible: false
}

const getTableHash = (table) => 'table+' + hash(`${table.roomId}-${table.tournamentId}-${table.serverId}-${table.lobbyId}`)

const pokerTableMainActions = self => {

  const cleanTableEventHandlers = () => {
    for (let i = 0; i < self.openTables.length; i++) {
      const table = self.openTables[i]
      table.cleanEventHandler()
      table.setDomReady(false)
    }
  }

  const setPlayTables1 = flow(function*(value: any) {
    self.playTables1 = value
  })

  const setPlayTables2 = flow(function*(value: any) {
    self.playTables2 = value
  })

  const getUserOpenTableList = flow(function*() {

    self.env.lobbyConnector.once('userOpenTableList', (tables) => {
      self.setPlayTables1(tables)
    })

    self.env.lobbyConnector.once('userOpenOfcTableList', (tables) => {
      self.setPlayTables2(tables)
    })

    // Auto-opening tournament alert (triggers when tournament stars)
    self.env.lobbyConnector.on('userTourneyTableList', (table) => {
      self.env.lobbyConnector.emit('openPokerTable', Array.isArray(table) ? table : [table])
    })

    const response = yield self.env.lobbyConnector.getUserOpenTableList(1)

    // If for some reason we don't receive open tables in under 5 seconds,
    // proceed to lobby assuming there are no open tables. This also help
    // application load while new open-table feature isn't updated on the
    // production backend.
    // setTimeout(() => {
    //   if (!self.autoOpenTables) {
    //     // console.log('Setting blank tables')
    //     self.setPlayTables1([])
    //     self.setPlayTables2([])
    //   }
    // }, 5000)

    // TODO: Remove once auto-open table is implemented in prod backend.
    //
    self.setPlayTables1([])
    self.setPlayTables2([])

  })

  const checkTableConnections = flow(function*() {
    self.openTables.forEach(async table => table.initialize())
  })

  const openTable = flow(function*(tableInfo: any) {
    const tableIdentifier = getTableHash(tableInfo)
    const existingTable = self.openTables.find(table => table.identifier === tableIdentifier)
    if (existingTable) return existingTable
    if (self.canJoinTables) {
      const openTable = PokerTableViewModel.create({
        identifier: getTableHash(tableInfo),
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
      self.activeTable = openTable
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
  const removeGameTables = flow(function*(quitTable = false) {
    if (self.openTables.length) {
      for (let i = 0; i < self.openTables.length; i++) {
        yield self.openTables[i].removeConnection(quitTable)
      }
      detach(self.openTables)
      self.activeTable = undefined
    }
  })

  const setActiveTable = table => {
    // self.activeTable = undefined
    if (self.openTables.find(openTable => openTable.identifier === table.identifier)) {
      self.activeTable = table
    }
  }

  const getActiveTable = () => {
    return self.activeTable
  }

  // const setBlockerVisible = (visible: boolean) => {
  //   self.blockerVisible = visible
  // }

  return {
    cleanTableEventHandlers,
    getUserOpenTableList,
    checkTableConnections,
    openTable,
    joinTable,
    exitTable,
    setActiveTable,
    getActiveTable,
    removeGameTables,
    // setBlockerVisible,
    setPlayTables1,
    setPlayTables2,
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

  get autoOpenTables() {
    return self.playTables1 && self.playTables2 ? [...self.playTables1, ...self.playTables2] : null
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
