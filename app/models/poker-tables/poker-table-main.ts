import { Instance, detach, flow, types, cast } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'
import { Storage } from '@utils'

export const MAX_OPEN_TABLES = 3

const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'
const fixedMin = 0
const fixedMax = 1000

const PokerModalsModel = types.model({
  seatId: -1,
  isVisible: false,
})

const PokerTableSettingsModel = types.model({
  raiseButtonsLabels: types.array(types.string),
  raiseLabel: 0,
  minRaiseLabel: 0,
  maxRaiseLabel: 0,
  preFlopLabels: types.optional(types.array(types.number), [2, 3, 6]),
  postFlopLabels: types.optional(types.array(types.number), [20, 50, 75]),
  raisestep: 1,
  useBigBlindFormat: false,
})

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
    if (self.activeTable !== table || self.activeTable.queueEvents) {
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

  get canJoinTables() { return self.openTables.length < MAX_OPEN_TABLES },

  get hasOpenTables() { return self.openTables.length > 0 },

  get raiseValue() { return self.raiseLabel },

  getRaisePresetLabels() {
    if (self.activeTable) {
      const flop = self.activeTable.flopValue
      if (flop === 'preFlop') return self.pokerTableSettings.preFlopLabels.map(ele => ele + 'BB')
      else return self.pokerTableSettings.postFlopLabels.map(ele => ele + '%')
    }
    return []
  },

})

const pokerTableMainProps = {
  activeTable: types.maybeNull(types.reference(PokerTableViewModel)),
  openTables: types.array(PokerTableViewModel),
}

const pokerTableModalProps = {
  pokerTableSettings: types.optional(PokerTableSettingsModel, {}),
  showThemeSettings: types.optional(PokerModalsModel, {}),
  showTableSettings: types.optional(PokerModalsModel, {}),
  showTopup: types.optional(PokerModalsModel, {}),
  showOpponentModal: types.optional(PokerModalsModel, {}),
  showGameStats: types.optional(PokerModalsModel, {}),
  showBuyIn: types.optional(PokerModalsModel, {}),
  showCommonModal: types.optional(PokerModalsModel, {}),
  showPokerMenu: types.optional(PokerModalsModel, {}),
  showChatDrawer: types.optional(PokerModalsModel, {}),
  showHandHistory: types.optional(PokerModalsModel, {}),
  showMiniTourneyLobby: types.optional(PokerModalsModel, {})
}

const pokerTableModalActions = self => ({
  setShowOpponentModal: (value) => {
    self.showOpponentModal.isVisible = value.isVisible
    if (value.isVisible) self.showOpponentModal.seatId = value.seatId
  },

  setShowBuyIn: (value) => {
    self.showBuyIn.isVisible = value.isVisible
    if (value.isVisible) {
      self.activeTable.reserveSeatMessage = ''
      self.activeTable.reserveSeatTimer = 0
      self.showBuyIn.seatId = value.seatId
    }
  },

  setShowGameStats: (value) => { self.showGameStats.isVisible = !!value },

  setShowHandHistory: (value) => { self.showHandHistory.isVisible = !!value },

  setShowThemeSettings: (value) => { self.showThemeSettings.isVisible = !!value },

  setShowTableSettings: (value) => { self.showTableSettings.isVisible = !!value },

  setShowPokerMenu: (value) => { self.showPokerMenu.isVisible = !!value },

  setShowChatSidebar: (value) => { self.showChatDrawer.isVisible = !!value },

  setShowMiniTourneyLobby: (value) => { self.showMiniTourneyLobby.isVisible = !!value },

  setShowTopup: (value) => { self.showTopup.isVisible = !!value },

  //
  // setCommonModal: (tableId) => { self.showCommonModal.tableIdList.push(tableId) },
  //
  // hideCommonModal: (tableId) => { self.showCommonModal.tableIdList = cast(self.showCommonModal.tableIdList.filter(id => tableId !== id)) },

  // isCommonModalVisible: (tableId) => { return self.showCommonModal.tableIdList.includes(tableId) },
})

const pokerTableSettingsActions = self => ({
  saveTableSettings: flow(function*(tableSettings: any) {
    const { listSwitchItems, preFlop, postFlop } = tableSettings

    self.preFlopLabels = preFlop.map(ele => Number(ele.value))
    self.postFlopLabels = postFlop.map(ele => Number(ele.value))
    self.useBigBlindFormat = tableSettings.listSwitchItems[1].isSelected

    const updatedData = yield Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
    const isTableSettingsSame = JSON.stringify(updatedData) === JSON.stringify(tableSettings)
    if (!isTableSettingsSame) {
      updatedData && (tableSettings = Object.assign(updatedData, tableSettings))
      yield Storage.save(ASYNC_STORAGE_TABLE_SETTINGS, tableSettings, false)
    }
  }),

  loadTableSettings: flow(function*() {
    const loadedTableSettingsData = yield Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
    return loadedTableSettingsData || null
  }),

  getSliderValueFromRaiseValue: (rangeMinMaxValue, value) => {
    const { min, max } = rangeMinMaxValue

    const factor = fixedMax / (max - min)
    return Math.ceil(factor * (value - min))
  },

  getRaiseValueFromSliderValue: (rangeMinMaxValue, value) => {
    const { min, max } = rangeMinMaxValue

    const factor = (max - min) / fixedMax
    return Math.ceil(factor * value + min)
  },

  onSliderIncrease: () => { self.raiseLabel = Math.ceil(self.raiseLabel + self.table.bigBlind) },

  onSliderDecrease: () => { self.raiseLabel = Math.ceil(self.raiseLabel - self.table.bigBlind) },

  setRaiseValue: value => { self.raiseLabel = Math.ceil(value) },

  onRaisePresetPress: index => {
    let raiseStep
    const preset = self.table.flopValue
    if (preset === 'preFlop') {
      raiseStep = self.table.bigBlind
      const value = Math.ceil(self.preFlopLabels[index] * raiseStep)

      if (value > self.maxRaiseLabel) self.raiseLabel = self.maxRaiseLabel
      else if (value < self.minRaiseLabel) self.raiseLabel = self.minRaiseLabel
      else self.raiseLabel = value
      // self.raiseLabel = (value > self.maxRaiseLabel || value < self.minRaiseLabel) ? self.raiseLabel : value
    } else {
      raiseStep = self.table.totalPotAmount
      const value = Math.ceil((self.postFlopLabels[index] / 100) * raiseStep)
      if (value > self.maxRaiseLabel) self.raiseLabel = self.maxRaiseLabel
      else if (value < self.minRaiseLabel) self.raiseLabel = self.minRaiseLabel
      else self.raiseLabel = value
      // self.raiseLabel = (value > self.maxRaiseLabel || value < self.minRaiseLabel) ? self.raiseLabel : value
    }
  },

  setRaiseLabelRange: (min, max) => {
    self.minRaiseLabel = Math.ceil(min)
    self.maxRaiseLabel = Math.ceil(max)
  }
})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props(pokerTableMainProps)
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)
  // Game table modals related props and actions
  .props(pokerTableModalProps)
  .actions(pokerTableModalActions)
  .actions(pokerTableSettingsActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
