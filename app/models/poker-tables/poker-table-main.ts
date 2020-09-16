import { flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableView, PokerTableViewModel } from '../poker-tables/poker-table-view'

const MAX_OPEN_TABLES = 3

export const pokerTableMainActions = self => {

  // TODO BJ: Tabs is a presentation layer, not a business logic.
  // TODO BJ: This should become a part of the relative method - openTable() - previously joinSimilarTable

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
  ) {
    const existingTable = self.OpenTables.find(table => table.roomId === roomId)
    if (!existingTable && self.canJoinTable) {
      self.addNewTable()
      yield self
        .OpenTables[self.OpenTables.length - 1]
        .createGameTableConnection(roomId, tournamentId, serverId, lobbyId, gameType)
    }
  })

  // TODO BJ: This is only getting called in eject method.
  //   Maybe we also need it in the logout action?
  //   Maybe we don't need this at all?
  const resetGameTables = () => {
    if (self.OpenTables.length) {
      self.OpenTables.forEach(table => {
        table.removeGameTableConnection()
      })
      self.OpenTables = []
    }
  }

  const setActiveTable = table => {
    self.activeTableId = table.identifier
  }

  const getActiveTable = () => {
    return self.activeTable
  }

  const exitTable = () => {
    const table = self.activeTable
    table.disconnectGameSocket()
    self.OpenTables.remove(table)
  }

  return {
    openTable,
    addNewTable,
    exitTable,
    setActiveTable,
    getActiveTable,
    resetGameTables,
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
    OpenTables: types.optional(types.array(PokerTableViewModel), []),
  })
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
