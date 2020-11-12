import { Instance, detach, flow, types } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'

export const MAX_OPEN_TABLES = 3

const pokerTableMainProps = {
  activeTable: types.maybeNull(types.reference(PokerTableViewModel)),
  openTables: types.array(PokerTableViewModel),
}

const pokerTableMainActions = (self) => ({

  fetchAutoOpenTables: flow(function*() {
    try {
      return yield self.env.lobbyConnector.getUserOpenTableList(1)
    } catch (err) {
      // console.warn('Could not fetch auto-open table info: ', err)
    }
    return []
  }),

  openTable: flow(function*(tableInfo: any) {
    if (!self.canJoinTables) return null
    const sameTable = self.openTables.find(table => table.id === tableInfo.id)
    if (sameTable) return sameTable
    const table = PokerTableViewModel.create(tableInfo) // FIXME: Check tableInfo contains serverUrl and not serverURL
    self.openTables.push(table)
    self.setActiveTable(table)
    return table
  }),

  joinTable: flow(function*() {
    if (!self.canJoinTables) return null
    if (!self.activeTable) return null
    const tableInfo = yield self.env.lobbyConnector.getSimilarTable(self.activeTable)
    if (!tableInfo) return null // Sometimes getSimilarTable returns null
    const sameTable = self.openTables.find(table => table.id === tableInfo.id)
    if (sameTable) return null
    if (tableInfo) {
      const table = PokerTableViewModel.create(tableInfo) // FIXME: Check tableInfo contains serverUrl and not serverURL
      self.openTables.push(table)
      self.setActiveTable(table)
      return table
    }
    return null
  }),

  exitTable: flow(function*(openTable: any, quitTable = true) {
    if (!openTable) openTable = self.activeTable
    const remainingTables = self.openTables.filter(table => table !== openTable)
    self.activeTable = remainingTables[remainingTables.length - 1]
    detach(openTable)
  }),

  exitAllTables: flow(function*(quitTable = false) {
    if (self.openTables.length) {
      self.activeTable = null
      self.openTables.forEach(table => detach(table))
      // detach(self.openTables)
      // self.openTables = []
    }
  }),

  getActiveTable: () => {
    return self.activeTable
  },

  setActiveTable: (table) => {
    if (self.activeTable !== table || self.activeTable.shouldQueueEvents) {
      if (self.openTables.find(openTable => openTable.id === table.id)) {
        self.activeTable = table
        self.openTables.forEach(openTable => openTable.setQueueEvents(openTable.id !== table.id))
      }
    }
  },

})

const pokerTableMainViews = (self) => ({

  // IMPORTANT: Reactive updates DOESN'T COUNT VALUES!
  // This means that under the hood MobX will invalidate reactive state
  // everytime hideBlocker of any table changes. Even though resulting
  // value is still the same. For example, if we have 3 tables loading:
  // - false false false => false (initial reactive state)
  // - false true false => false (invalidate state)
  // - true true false => false (invalidate state)
  // - true true true => false (invalidate state + reactive update isReady)
  //
  get isReady() {
    let result = !!self.openTables.length
    self.openTables.forEach((table: any) => {
      result = result && table.isReady
    })
    return result
  },

  get isReconnecting() {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isReconnecting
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
