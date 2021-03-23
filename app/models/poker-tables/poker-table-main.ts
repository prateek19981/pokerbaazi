import { Instance, destroy, detach, flow, types, resolveIdentifier, cast } from 'mobx-state-tree'
import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'
import { convertNumberToCommasKLC, Device } from '@utils'

export const MAX_OPEN_TABLES = 3

interface PokerTableSettingOptions {
  settingOptions: Array<{title: string, isSelected: boolean}>
  preFlop: Array<{ label: string, value: number, isSelected: boolean }>
  betOptions: Array<{ label: string, value: number, isSelected: boolean }>
}

interface PokerTableThemes {
  backgroundType: 'classic'|'modern'|'futuristic'|'retro'
  backCardType: 'classic'|'fullColor'|'fourColor'|'bigFoot'
  frontCardType: 'classic'|'fullColor'|'fourColor'|'bigFoot'
}

interface PokerTableChatOptions {
  muteSpectator: boolean
  hideChatBubble: boolean
  muteAll: boolean
}

export enum SETTINGS_OPTIONS {
  showHandStrength,
  showStackInBB,
  showRoundedChipStack,
  autoTableSwitching,
  muckHand,
  sounds,
  vibration
}

export enum CHAT_OPTIONS {
  muteSpectator,
  hideChatBubble,
  muteAll
}

export const initialListSwitchItems = [
  { title: 'Show Hand Strength', isSelected: false },
  { title: 'Show Stack in BB', isSelected: false },
  { title: 'Show Complete Chip Stack', isSelected: false },
  { title: 'Auto Table Switching (Coming soon)', isSelected: false, isDisabled: true },
  { title: 'Muck Hand', isSelected: false },
  { title: 'Sounds', isSelected: true },
  { title: 'Vibration', isSelected: true },
]

export const initialPreFlops = [
  { label: '2X', value: 2, isSelected: true },
  { label: '3X', value: 3, isSelected: false },
  { label: '4X', value: 4, isSelected: false },
]

export const initialBetOptions = [
  { label: '1/2Pot', value: 50, isSelected: true },
  { label: '3/4Pot', value: 75, isSelected: false },
  { label: 'Pot', value: 100, isSelected: false },
]

const PokerModalsModel = types.model({
  seatId: -1,
  isVisible: false,
  autoOpen: false
})

const PokerTableSettingsModel = types.model({
  preFlopLabels: types.optional(types.array(types.number), [2, 3, 6]),
  betOptionsLabels: types.optional(types.array(types.number), [25, 50, 75]),
  currentSettings: types.frozen<PokerTableSettingOptions>({
    settingOptions: initialListSwitchItems,
    preFlop: initialPreFlops,
    betOptions: initialBetOptions
  }),
  currentTheme: types.frozen<PokerTableThemes>({
    backgroundType: 'classic',
    backCardType: 'classic',
    frontCardType: 'classic'
  }),
  chatSettings: types.frozen<PokerTableChatOptions>({
    muteSpectator: false,
    hideChatBubble: false,
    muteAll: false
  })
})

const pokerTableMainActions = (self) => ({

  fetchAutoOpenTables: flow(function*() {
    try {
      const result = yield self.env.lobbyConnector.getUserOpenTableList(1)
      if (result.success) {
        return result.openTables
      }
    } catch (err) {
      console.warn('Could not fetch auto-open table info: ', err)
    }
    return []
  }),

  openTable: flow(function*(tableInfo: any) {
    // Check if table instance already exists
    const sameTable = self.openTables.find(table => ((table.roomId === tableInfo.roomId) || (table.id === tableInfo.id)))
    if (sameTable) return sameTable

    // Check if new table instance can be created
    if (!self.canJoinTables) return null

    // Create new table insatance
    const table = PokerTableViewModel.create(tableInfo)
    self.openTables.push(table)
    return table
  }),

  joinTable: flow(function*() {
    if (!self.canJoinTables) return null
    if (!self.activeTable) return null
    const tableInfo = yield self.env.lobbyConnector.getSimilarTable(self.activeTable)
    if (tableInfo.success && !tableInfo.data) return null // Sometimes getSimilarTable returns null
    const sameTable = self.openTables.find(table => {
      return ((table.roomId === tableInfo.data.roomId) || (table.id === tableInfo.data.id))
    })
    if (sameTable) return null
    if (tableInfo.success && tableInfo.data) {
      const table = PokerTableViewModel.create(tableInfo.data)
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

  setEventQueueEnabled: (value: boolean) => {
    if (self.isEventQueueEnabled !== value) self.isEventQueueEnabled = value
  },

  reconnectTables: () => {
    self.openTables.forEach(table => table.reconnectTable())
  },

  disconnectTables: () => {
    self.openTables.forEach(table => table.setConnectStatus(-1))
  }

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
  get openTablesRoomIds() {
    return self.openTables.map((table) => table.roomId)
  },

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

  get isReplacingTable() {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isReplacingTable
    })
    return result
  },

  get canJoinTables() { return self.openTables.length < MAX_OPEN_TABLES },

  get hasOpenTables() { return self.openTables.length > 0 },

  get openTableCount() { return self.openTables.length },

  get isBBSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showStackInBB].isSelected
  },

  get isSoundSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.sounds].isSelected
  },

  get isShowHandStrengthSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected
  },

  get isShowRoundedChipStack() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showRoundedChipStack].isSelected
  },

  get isVibrationSelected() {
    return self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.vibration].isSelected
  },

  get isTableExitInProgress() {
    return !!self.openTables.filter(table => table.exitInProgress).length
  },

  get isSpectatorChatMuted() {
    return self.pokerTableSettings.chatSettings && self.pokerTableSettings.chatSettings.muteSpectator
  },

  get isChatBubbleHidden() {
    return self.pokerTableSettings.chatSettings && self.pokerTableSettings.chatSettings.hideChatBubble
  },

  get isChatMuteAll() {
    return self.pokerTableSettings.chatSettings && self.pokerTableSettings.chatSettings.muteAll
  },

  getFormattedBalance(balance: number, bigBlind: number) {
    if (balance) {
      if (self.isBBSelected) {

        return convertNumberToCommasKLC(
          (balance / bigBlind) || 0,
          false,
          true,
          false
        ) + 'BB'

      } else {
        return convertNumberToCommasKLC(balance, false, self.isShowRoundedChipStack, false)
      }
    } else {
      return '0'
    }
  },

  getFormattedAmount(amount: number) {
    return convertNumberToCommasKLC(amount, false, self.isShowRoundedChipStack, false)
  }

})

const pokerTableMainProps = {
  activeTable: types.maybeNull(types.reference(PokerTableViewModel)),
  // activeTableId: types.maybe(types.string),
  // activeTable: types.safeReference(PokerTableViewModel),
  openTables: types.array(PokerTableViewModel),
  isFocused: false,
  isEventQueueEnabled: !Device.isRelease,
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
    self.showBuyIn.autoOpen = !!value.autoOpen
    if (value.isVisible) { self.showBuyIn.seatId = value.seatId }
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

  setTableSettings: flow(function*(settingOptions) {

    const tableSetingsListener = (type, event, data) => {
      if (event === 'lobby-table-settings') {
        self.setData(data)
      }
    }

    self.env.lobbyConnector.once('connector', tableSetingsListener)

    const avatarId = Number(self.rootStore.UserStore.personalInformation.avatarImg.split('-')[1])
    yield self.env.lobbyConnector.setTableSettings(
      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected,
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected,
      avatarId
    )

  }),

  saveTableSettings: flow(function*(tableSettings: any) {
    const { settingOptions, preFlop, betOptions } = tableSettings
    self.pokerTableSettings.preFlopLabels = preFlop.map(ele => Number(ele.value))
    self.pokerTableSettings.betOptionsLabels = betOptions.map(ele => Number(ele.value))
    self.pokerTableSettings.currentSettings = tableSettings
    yield self.setTableSettings(settingOptions)
  }),

  setThemeSettings: (backgroundType: string, frontCardType: string, backCardType: string) => {
    self.pokerTableSettings.currentTheme = { backCardType, backgroundType, frontCardType }
  },

  setChatSettings: (key: string) => {
    self.pokerTableSettings.chatSettings[key] = !self.pokerTableSettings.chatSettings[key]
  },

  setData: (data: any) => {
    if (data) {
      const { autoMuck, showHandStrength } = data
      const oldSettings = self.pokerTableSettings.currentSettings
      const settingOptions = [...oldSettings.settingOptions]

      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected = autoMuck
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected = showHandStrength

      self.pokerTableSettings.currentSettings = { ...oldSettings, settingOptions: [...settingOptions] }
    }
  },

  setUserAvatar: (avatarId: number) => {
    self.openTables.forEach(table => {
      table.setUserAvatar(avatarId)
    })
  }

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
