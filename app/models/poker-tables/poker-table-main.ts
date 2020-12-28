import { Instance, destroy, detach, flow, types, resolveIdentifier, cast } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'
import { convertNumberToCommasKLC, Storage } from '@utils'

export const MAX_OPEN_TABLES = 3

const PokerModalsModel = types.model({
  seatId: -1,
  isVisible: false,
})

const PokerTableSettingsModel = types.model({
  preFlopLabels: types.optional(types.array(types.number), [2, 3, 6]),
  postFlopLabels: types.optional(types.array(types.number), [20, 50, 75]),
  currentSettings: types.frozen(),
  backCardType: 'Classic',
  backgroundType: 'Classic',
  frontCardType: 'Classic',
  sound: false,
  autoMuck: false,
  showBBDetails: false,
  showHandStrength: false,
})

const pokerTableMainActions = (self) => ({

  fetchAutoOpenTables: flow(function*() {
    try {
      return yield self.env.lobbyConnector.getUserOpenTableList(1)
    } catch (err) {
      console.warn('Could not fetch auto-open table info: ', err)
    }
    return []
  }),

  openTable: flow(function*(tableInfo: any) {
    if (!self.canJoinTables) return null
    const sameTable = self.openTables.find(table => table.id === tableInfo.id)
    if (sameTable) return sameTable
    const table = PokerTableViewModel.create(tableInfo)
    self.openTables.push(table)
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
      const table = PokerTableViewModel.create(tableInfo)
      self.openTables.push(table)
      return table
    }
    return null
  }),

  exitTable: flow(function*(openTable: any = null, quitTable = true) {
    if (!openTable) openTable = self.activeTable
    self.setActiveTable(self.getNextActiveTable(openTable))
    if (quitTable) yield openTable.exit()
    detach(openTable)
    openTable.setWillDestroy(true)
    return null
  }),

  exitAllTables: flow(function*(quitTable = false) {
    if (self.openTables.length) {
      self.setActiveTable(null)
      if (quitTable)
        yield Promise.all(self.openTables.map(table => table.exit()))
      self.openTables.forEach(table => detach(table))
      self.openTables.forEach(table => table.setWillDestroy(true))
    }
    return null
  }),

  getNextActiveTable: (currentlyActiveTable: any) => {
    const oldActiveTableIndex = self.openTables.findIndex(table => table === currentlyActiveTable)
    const newActiveTableIndex = Math.max(Math.min(oldActiveTableIndex, self.openTables.length - 2), 0)
    const newOpenTables = self.openTables.filter(table => table !== currentlyActiveTable)
    return newOpenTables[newActiveTableIndex] || null
  },

  getNextActiveTableIndex: () => {
    const oldActiveTableIndex = self.openTables.findIndex(table => table.exitInProgress)
    return Math.max(Math.min(oldActiveTableIndex, self.openTables.length - 2), 0)
  },

  setActiveTable: (table) => {
    if (self.activeTable !== table) {
      self.activeTable = table || undefined
      self.openTables.forEach(table => table.setForceActive(false))
    }
    // if (table.id && self.activeTableId !== table.id) {
    //   self.openTables.forEach(table => table.setForceActive(false))
    //   self.activeTableId = table.id
    // }
  },

  setFocused: (value: boolean) => {
    if (self.isFocused !== value) self.isFocused = value
  },

  setTransitionComplete: (value: boolean) => {
    if (self.isTransitionComplete !== value) self.isTransitionComplete = value
  },

  setJoinSimilarInProgress: (value: boolean) => {
    if (self.isJoinSimilarInProgress !== value) self.isJoinSimilarInProgress = value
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

  get blocksReady() {
    let result = !!self.openTables.length
    self.openTables.forEach((table: any) => {
      result = result && table.blocksReady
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

  get isCannotConnect() {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isCannotConnect
    })
    return result
  },

  get canJoinTables() { return self.openTables.length < MAX_OPEN_TABLES },

  get hasOpenTables() { return self.openTables.length > 0 },

  get openTableCount() { return self.openTables.length },

  get raiseValue() { return self.raiseLabel },

  getRaisePresetLabels() {
    if (self.activeTable) {
      const flop = self.activeTable.flopState
      if (flop === 'preFlop') return self.pokerTableSettings.preFlopLabels.map(ele => ele + 'BB')
      else return self.pokerTableSettings.postFlopLabels.map(ele => ele + '%')
    }
    return []
  },

  get isBBSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.listSwitchItems[1].isSelected
  },

  get isTableExitInProgress() {
    return !!self.openTables.filter(table => table.exitInProgress).length
  },

  getFormattedBalance(balance: number, bigBlind: number) {
    if (balance) {
      if (self.isBBSelected) {
        return convertNumberToCommasKLC(Math.round(balance / bigBlind)) + 'BB'
      } else {
        return convertNumberToCommasKLC(balance)
      }
    } else {
      return '0'
    }
  },

  getFormattedAmount(amount: number) {
    return convertNumberToCommasKLC(amount)
  }

  // get activeTable() {
  //   // if (!self.activeTableId) {
  //   //   return null
  //   // }
  //   // return resolveIdentifier(PokerTableViewModel, self, self.activeTableId)
  //
  //   return !self.activeTableId ? null :
  //
  //
  // },

})

const pokerTableMainProps = {
  activeTable: types.maybeNull(types.reference(PokerTableViewModel)),
  // activeTableId: ty pes.maybe(types.string),
  // activeTable: types.safeReference(PokerTableViewModel),
  openTables: types.array(PokerTableViewModel),
  isFocused: false,
}

const pokerTableMainInstances = self => ({
  isTransitionComplete: false,
  isJoinSimilarInProgress: false
})

const pokerTableModalProps = {
  pokerTableSettings: types.optional(PokerTableSettingsModel, {}),
  showThemeSettings: types.optional(PokerModalsModel, {}),
  showTableSettings: types.optional(PokerModalsModel, {}),
  showTopup: types.optional(PokerModalsModel, {}),
  showOpponentModal: types.optional(PokerModalsModel, {}),
  showGameStats: types.optional(PokerModalsModel, {}),
  showBuyIn: types.optional(PokerModalsModel, {}),
  showPokerMenu: types.optional(PokerModalsModel, {}),
  showChatDrawer: types.optional(PokerModalsModel, {}),
  showHandHistory: types.optional(PokerModalsModel, {}),
  showMiniTourneyLobby: types.optional(PokerModalsModel, {}),
  showReBuy: types.optional(PokerModalsModel, {}),
}

const pokerTableModalActions = self => ({

  hideAllModal: () => {
    self.showPokerMenu.isVisible && self.setShowPokerMenu(false)
    self.showTableSettings.isVisible && self.setShowTableSettings(false)
    self.showThemeSettings.isVisible && self.setShowThemeSettings(false)
    self.showOpponentModal.isVisible && self.setShowOpponentModal({ isVisible: false })
    self.showGameStats.isVisible && self.setShowGameStats(false)
    self.showMiniTourneyLobby.isVisible && self.setShowMiniTourneyLobby(false)
    self.showHandHistory.isVisible && self.setShowHandHistory(false)
    self.showChatDrawer.isVisible && self.setShowChatSidebar(false)
    self.showBuyIn.isVisible && self.setShowBuyIn({ isVisible: false })
  },

  setShowOpponentModal: (value) => {
    self.showOpponentModal.isVisible = value.isVisible
    if (value.isVisible) self.showOpponentModal.seatId = value.seatId
  },

  setShowBuyIn: (value) => {
    self.showBuyIn.isVisible = value.isVisible
    if (value.isVisible) { self.showBuyIn.seatId = value.seatId }
    if (self.activeTable) {
      self.activeTable.reserveSeatMessage = ''
      self.activeTable.reserveSeatTimer = 0
    }
  },

  setShowGameStats: (value) => { self.showGameStats.isVisible = !!value },

  setShowHandHistory: (value) => { self.showHandHistory.isVisible = !!value },

  setShowThemeSettings: (value) => { self.showThemeSettings.isVisible = !!value },

  setShowTableSettings: (value) => { self.showTableSettings.isVisible = !!value },

  setShowPokerMenu: (value) => { self.showPokerMenu.isVisible = !!value },

  setShowChatSidebar: (value) => { self.showChatDrawer.isVisible = !!value },

  setShowMiniTourneyLobby: (value) => { self.showMiniTourneyLobby.isVisible = !!value },

  setShowTopup: (value) => {
    self.showTopup.isVisible = !!value
    if (self.activeTable) {
      self.activeTable.isTopUpAllowed = false
      self.activeTable.topUpAvailabilityMessage = ''
    }
  },

})

const pokerTableSettingsActions = self => ({

  saveTableSettings: (tableSettings: any) => {
    const { listSwitchItems, preFlop, postFlop } = tableSettings
    self.pokerTableSettings.preFlopLabels = preFlop.map(ele => Number(ele.value))
    self.pokerTableSettings.postFlopLabels = postFlop.map(ele => Number(ele.value))
    self.pokerTableSettings.currentSettings = tableSettings
  },

  setThemeSettings: (backgroundType: string, frontCardType: string, backCardType: string) => {
    self.pokerTableSettings.backCardType = backCardType
    self.pokerTableSettings.backgroundType = backgroundType
    self.pokerTableSettings.frontCardType = frontCardType
  },

  setData: (data: any) => {
    data && Object.keys(data).forEach(key => { self.pokerTableSettings[key] = data[key] })
  },

  setTableSettings: flow(function*() {
    const { autoMuck, showBBDetails, showHandStrength, sound, } = self.pokerTableSettings

    const tableSetingsListener = (type, event, data) => {
      if (event === 'lobby-table-settings') {
        self.setData(data)
      }
    }

    // Where should we remove this listener or it will be removed once poker-table-main unmounts.
    self.env.lobbyConnector.on('connector', tableSetingsListener)

    yield self.env.lobbyConnector.setTableSettings(autoMuck, showBBDetails, showHandStrength, sound)

  }),

})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props(pokerTableMainProps)
  .volatile(pokerTableMainInstances)
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)
  .props(pokerTableModalProps)
  .actions(pokerTableModalActions)
  .actions(pokerTableSettingsActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
