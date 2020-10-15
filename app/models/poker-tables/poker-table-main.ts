import { detach, flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'

export const MAX_OPEN_TABLES = 3

const pokerTableMainProps = {
  activeTable: types.maybe(types.reference(PokerTableViewModel)),
  openTables: types.array(PokerTableViewModel),
  isSimilarTableReady: true,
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
    const autoLoadTables = tables => {
      tables.forEach(table => self.openTable(table))
      tables.length && self.env.lobbyConnector.emit('openGameTables')
    }
    if (self.env.lobbyConnector.listeners('userOpenTableList').length === 0) {
      self.env.lobbyConnector
        .once('userOpenTableList', autoLoadTables)
        .on('userTourneyTableList', autoLoadTables)
    }
  }

  const getUserOpenTableList = flow(function*() {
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
        self.isSimilarTableReady = true
        return similarTable
      }
    }
    self.isSimilarTableReady = true
    return null
  })

  const exitTable = flow(function*() {
    // console.log('self.openTables.length: ', self.openTables.length)
    // console.log('self.activeTable: ', self.activeTable && self.activeTable.id)
    const table = self.activeTable
    yield table.removeConnection(true)

    const remainingTables = self.openTables.filter(openTable => openTable !== table)
    self.activeTable = remainingTables[remainingTables.length - 1]
    detach(table)
    // const activeTableIndex = self.openTables.findIndex((item) => item.id === table.id)

    // console.log('activeTableIndex: ', activeTableIndex)

    // self.openTables = self.openTables.splice(activeTableIndex, 1)

    // console.log('self.openTables.length: ', self.openTables.length)
    // console.log('assigning active table: ', self.openTables[self.openTables.length - 1])

    // console.log('OK')
    // console.log('self.activeTable: ', self.activeTable && self.activeTable.id)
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

  const setSimilarTableReady = visible => {
    self.isSimilarTableReady = visible
  }

  const setActiveTable = table => {
    // self.activeTable = undefined
    if (self.openTables.find(openTable => openTable.id === table.id)) {
      self.activeTable = table
    }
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
    joinTable,
    exitTable,
    setActiveTable,
    getActiveTable,
    removeGameTables,
    setSimilarTableReady,
  }
}

const pokerTableMainViews = self => ({
  get areAllTablesReady() {
    let allTablesReady = !!self.openTables.length
    self.openTables.forEach((table: any) => {
      allTablesReady = allTablesReady && table.isTableReady
    })
    return allTablesReady && self.isSimilarTableReady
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
