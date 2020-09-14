import { flow, Instance, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableView, PokerTableViewModel } from '../poker-tables/poker-table-view'

const MAX_OPEN_TABLES = 3

const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

export const pokerTableMainActions = self => {

  // TODO BJ: This is only getting called in eject method.
  //   Maybe we also need it in the logout action?
  //   Maybe we don't need this at all?
  const resetGameTables = () => {
    if (self.openTablesLength > 0) {
      self.OpenTables.forEach(model => {
        model.removeGameTableConnection()
      })
      self.OpenTables = []
    }
  }

  // TODO BJ: Connection management should be at the level of specific game table instance.
  const checkTableConnection = flow(function*() {
    self.OpenTables.forEach(async table => {
      await table.reconnectTable()
    })
  })

  // TODO BJ: Use setActiveTable(table) (you'll need to Array.find() your table instance)
  //   Add complementary getActiveTable
  //   This active table mechanism has nothing to do (is a separate thing) from enabling/disabling queueing events.
  const setActiveGameTableIndex = index => {
    self.activeTableIndex = index
  }

  // TODO BJ: Feel free to comment out everythign if it makes things easier.
  // TODO BJ: At a time we can only have one table, so why "tables"?
  // TODO BJ: Removing table, but do not cleanup connection with model.removeGameTableConnection(). Why?
  // TODO BJ: Rename this to exitTable() - no need in arguments
  const removeOpenTables = index => {
    self.OpenTables.splice(index, 1)

    // TODO BJ: No need in self.openTablesLength - just use self.OpenTables.length
    // TODO BJ After maintaining a reference (versus index) to an active game table, no need to reassign indices.
    for (let i = 0; i < self.openTablesLength; i++) {
      self.getOpenTable(i).setTableIndex(i)
    }
  }

  // TODO BJ: Tabs is a presentation layer, not a business logic.
  // TODO BJ: This should become a part of the relative method - joinTable() - previously joinSimilarTable
  // TODO BJ: Add complementary canJoinTable view = self.OpenTables.length < MAX_OPEN_TABLES
  const addTabsOnGameTable = () => {
    // TODO BJ: Need to use less than comparison to allow joining up to MAX_OPEN_TABLES, inclusive.
    if (self.openTablesLength <= MAX_OPEN_TABLES) {
      self.OpenTables.push({})
    } else {
      console.warn('Already at maximum table models')
    }
  }

  // TODO BJ: Rename into openTable(...)
  const joinTable = flow(function*(
    roomId: number,
    tournamentId: number,
    serverId: number,
    lobbyId: number,
    gameType: number,
  ) {
    const flag = true

    // TODO BJ: Connection-related stuff should be an integral part of the respective table.
    yield self.checkTableConnection()

    // TODO BJ: Commenting this out, just to eliminate problems.
    // if (self.openTablesLength < 3) {
    //   for (let i = 0; i < self.openTablesLength; i++) {
    //     if (self.getOpenTable(i).roomId === roomId) {
    //       flag = false
    //       break
    //     }
    //   }
    //   if (flag) {
    //     self.addTabsOnGameTable()
    //     const tableIndex = self.openTablesLength ? self.openTablesLength - 1 : 0
    //     yield self
    //       .getOpenTable(tableIndex)
    //       .createGameTableConnection(roomId, tournamentId, serverId, lobbyId, gameType, tableIndex)
    //   }
    // }
  })

  return {
    resetGameTables,
    checkTableConnection,
    joinTable,
    setActiveGameTableIndex,
    addTabsOnGameTable,
    removeOpenTables,
  }
}

export const pokerTableMainViews = self => ({
  get areAllTablesReady() {
    let allTablesReady = !!self.openTablesLength
    self.OpenTables.forEach((table: any) => {
      allTablesReady = table.isTableReady && allTablesReady
    })
    return allTablesReady
  },

  // TODO BJ: Rename to getActiveTable.
  getOpenTable(index) {
    return self.OpenTables[index]
  },

  // TODO BJ: Remove, use self.OpenTables.length directly.
  get openTablesLength() {
    return self.OpenTables.length
  },

  // TODO BJ: Simplify
  get activeTable(): PokerTableView {
    return self.openTablesLength && self.openTablesLength > self.activeTableIndex
      ? self.OpenTables[self.activeTableIndex]
      : null
  },
})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    activeTableIndex: 0,
    OpenTables: types.optional(types.array(PokerTableViewModel), []),
  })
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
