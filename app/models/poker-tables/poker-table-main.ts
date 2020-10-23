import { detach, flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'

export const MAX_OPEN_TABLES = 3

const pokerTableMainProps = {
  activeTable: types.maybe(types.reference(PokerTableViewModel)),
  openTables: types.array(PokerTableViewModel),
  blockerVisible: false
}

const pokerTableMainActions = self => {
  const cleanTableEventHandlers = () => {
    for (let i = 0; i < self.openTables.length; i++) {
      const table = self.openTables[i]
      table.cleanEventHandler()
      table.setDomReady(false)
    }
  }

  const getUserOpenTableList = flow(function*() {

    const autoLoadTables = tables => {
      console.log('Received autoLoadTables: ', Date.now(), JSON.stringify(tables))
    }

    self.env.lobbyConnector.on('userOpenTableList', autoLoadTables)
    self.env.lobbyConnector.on('userTourneyTableList', autoLoadTables)

    yield self.env.lobbyConnector.getUserOpenTableList(1)
  })

  const checkTableConnections = flow(function*() {
    self.openTables.forEach(async table => table.initialize())
  })

  const openTable = flow(function*(tableInfo: any) {
    const existingTable = self.openTables.find(table => table.roomId === tableInfo.roomId)
    if (existingTable) return existingTable
    if (self.canJoinTables) {
      const openTable = PokerTableViewModel.create(tableInfo)
      self.openTables.push(openTable)
      self.activeTable = openTable
      return openTable
    }
    return null
  })

  const joinTable = flow(function*() {
    if (self.canJoinTables) {
      const similarTableInfo = yield self.env.lobbyConnector.getSimilarTable(
        self.openTables[self.openTables.length - 1],
      )
      if (similarTableInfo && !self.openTables.find(table => table.roomId === similarTableInfo.roomId)) {
        const similarTable = PokerTableViewModel.create(similarTableInfo)
        self.openTables.push(similarTable)
        self.activeTable = similarTable
        return similarTable
      }
    }
    return null
  })

  const exitTable = flow(function*() {
    const table = self.activeTable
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
    if (self.openTables.find(openTable => openTable.id === table.id)) {
      self.activeTable = table
    }
  }

  const getActiveTable = () => {
    return self.activeTable
  }

  const setBlockerVisible = (visible: boolean) => {
    self.blockerVisible = visible
  }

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
    setBlockerVisible,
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
  // get openTablesCount() {
  //   return self.openTables.length
  // },
})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props(pokerTableMainProps)
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
