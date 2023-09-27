import { Instance, detach, flow, types } from 'mobx-state-tree'

import { AppHaptics, convertNumberToCommasKLC } from '@utils'
import { GAME_TYPE, LOBBY_ID, MAX_OPEN_TABLES, SNACKBAR_STATUS, SnackbarDuration, ToasterPriority } from '@constants'
import { config } from '@config'
import { Logger } from '@services'

import { withRootStore } from '../extensions/with-root-store'
import { withEnvironment } from '../extensions/with-environment'
import { PokerTableViewModel } from '../poker-tables/poker-table-view'
import { PokerTableViewNewModel } from './poker-table-view-new'
import { PokerTableViewTutorialModel } from './poker-table-view-tutorial'
import { SnackbarData, SnackbarOptions } from '../toaster'

interface BetOptionValue {numerator:number, denominator:number}

interface PokerTableSettingOptions {
  buyInPreferences: { title: string, options: Array<{title: string, info: string, isSelected: boolean, checkMessage?: string, isChecked?: boolean, defaultBuyInPct?: number, autoTopUpStakeThreshold?: number, autoTopUpValue?: number}>}
  settingOptions: Array<{title: string, isSelected?: boolean, desc?: string, values?: string[]}>
  preFlop: Array<{ label: string, value: number, isSelected: boolean }>
  betOptions: Array<{ label: string, value: BetOptionValue, isSelected: boolean }>
}

interface PokerTableThemes {
  backgroundType: 'classic'|'modern'|'futuristic'|'retro'|'theme5'|'theme6'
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
  muckHand,
  sounds,
  dealerVoice,
  vibration
}

export enum CHAT_OPTIONS {
  muteSpectator,
  hideChatBubble,
  muteAll
}

export enum BUY_IN_OPTIONS {
  defaultBuyIn,
  autoTopUp,
}

export const initialBuyInPreferences = {
  title: 'Buy-in Preferences',
  options: [
    { title: 'Default Buy-in', desc: 'If your buy-in setting is lower than the table\'s minimum, you will be seated with minimum buy-in', info: 'infoMessage', isSelected: false, checkMessage: 'Seat me directly on the game table as per my default buy-in preference', isChecked: false, defaultBuyInPct: 100, },
    { title: 'Auto Top-up', desc: 'You can only top-up if your total balance meets the table minimum buy-in criteria', info: 'infoMessage', isSelected: false, autoTopUpStakeThreshold: 100, autoTopUpValue: 100, },
  ],
}

export const initialListSwitchItems = [
  { title: 'Show Hand Strength', isSelected: true },
  { title: 'Show Stack in BB', desc: 'Hint: You can turn your stack in BB by clicking on the pot amount on the table or by long pressing your stack.', values: [] },
  { title: 'Muck Hand', isSelected: false },
  { title: 'Sounds', isSelected: true },
  { title: 'Dealer Voice', isSelected: true },
  { title: 'Vibration', isSelected: true },
]

export const initialPreFlops = [
  { label: '2X', value: 2, isSelected: true },
  { label: '3X', value: 3, isSelected: false },
  { label: '4X', value: 4, isSelected: false },
]

export const initialBetOptions = [
  { label: '1/2Pot', value: { numerator: 1, denominator: 2 }, isSelected: true },
  { label: '3/4Pot', value: { numerator: 3, denominator: 4 }, isSelected: false },
  { label: 'Pot', value: { numerator: 1, denominator: 1 }, isSelected: false },
]

const EmojiUsedModel = types.model({
  'emojiId-0': 0,
  'emojiId-1': 0,
  'emojiId-2': 0,
  'emojiId-3': 0,
  'emojiId-4': 0,
  'emojiId-5': 0,
  'emojiId-6': 0,
  'emojiId-7': 0,
  'emojiId-8': 0,
  'emojiId-9': 0,
  'emojiId-10': 0,
  'emojiId-11': 0,
  'emojiId-12': 0,
  'emojiId-13': 0,
  'emojiId-14': 0,
  'emojiId-15': 0,
  'emojiId-16': 0,
  'emojiId-17': 0,
  'emojiId-18': 0,
  'emojiId-19': 0,
  'emojiId-20': 0,
  'emojiId-21': 0,
  'emojiId-22': 0,
  'emojiId-23': 0,
  'emojiId-24': 0,
  'emojiId-25': 0,
  'emojiId-26': 0,
  'emojiId-27': 0,
  'emojiId-28': 0,
  'emojiId-29': 0,
  'emojiId-30': 0,
  'emojiId-31': 0,
  'emojiId-32': 0,
  'emojiId-33': 0,
  'emojiId-34': 0,
  'emojiId-35': 0,
  'emojiId-36': 0,
  'emojiId-37': 0,
  counter: 0
})

const ThrowableUsedModel = types.model({
  'emojiId-100': 0,
  'emojiId-101': 0,
  'emojiId-102': 0,
  'emojiId-103': 0,
  'emojiId-104': 0,
  'emojiId-105': 0,
  'emojiId-106': 0,
  'emojiId-107': 0,
  'emojiId-108': 0,
  'emojiId-109': 0,
  'emojiId-110': 0,
  'emojiId-111': 0,
  'emojiId-112': 0,
  counter: 0
})

const RecentlyPlayedCashGamesModel = types.model({
  gameType: types.number,
  smallBlind: types.number,
  bigBlind: types.number,
  lobbyId: types.number,
})

const PokerTableSettingsModel = types.model({
  preFlopLabels: types.optional(types.array(types.number), [2, 3, 6]),
  betOptionsLabels: types.optional(types.array(types.string), ['1/4Pot', '1/2Pot', '3/4Pot']),
  currentSettings: types.frozen<PokerTableSettingOptions>({
    buyInPreferences: initialBuyInPreferences,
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

const FORMAT_BALANCE_TOASTER_DATA: SnackbarData = {
  status: SNACKBAR_STATUS.SUCCESS,
  error: 'pokerTable.stacksConverted'
}

const FORMAT_BALANCE_TOASTER_OPTIONS: SnackbarOptions = {
  priority: ToasterPriority.HIGH,
  duration: SnackbarDuration.LONG
}

const pokerTableMainActions = (self) => ({

  fetchAutoOpenTables: flow(function*() {
    try {
      yield self.env.lobbyConnector.getUserOpenTableList(1)
    } catch (err) {
      Logger.warn('Could not fetch auto-open table info: ', err)
    }
  }),

  openTable: function (tableInfo: any) {
    // Check if table instance already exists
    try {
      const sameTable = self.openTables.find(table => ((table.roomId === tableInfo.roomId) || (table.id === tableInfo.id)))
      if (sameTable) return sameTable

      // Check if new table instance can be created
      if (!self.canJoinTables) return null
      // Create new table instance

      let table
      if (tableInfo.showTutorial) {
        table = PokerTableViewTutorialModel.create(tableInfo)
      }
      else {
        table = tableInfo.newGameEngine ? PokerTableViewNewModel.create(tableInfo) : PokerTableViewModel.create(tableInfo)
      }
      self.openTables.push(table)
      return table

    } catch (e) {
      Logger.error('main error', e)
    }
  },

  joinTable: flow(function*() {
    if (!self.canJoinTables) return null
    if (!self.activeTable) return null
    const tableInfo = yield self.env.lobbyConnector.getSimilarTable(self.activeTable)
    if (tableInfo?.success && !tableInfo?.data) return null // Sometimes getSimilarTable returns null
    const sameTable = self.openTables.find(table => {
      return ((table.roomId === tableInfo.data.roomId) || (table.id === tableInfo.data.id))
    })
    if (sameTable) return null
    if (tableInfo?.success && tableInfo?.data) {
      const table = PokerTableViewModel.create(tableInfo.data)
      self.openTables.push(table)
      return table
    }
    return null
  }),

  exitTable: flow(function*(openTable: any = null, quitTable = true) {
    if (!openTable) openTable = self.activeTable
    self.setActiveTable(self.getNextActiveTable(openTable))
    if (openTable) {
      if (quitTable) yield openTable.exit()
      openTable.setWillDestroy(true)
      detach(openTable)
    }
    return null
  }),

  removeTable: flow(function*(openTable: any = null) {
    if (openTable) {
      // Sentry.log('Removing Table : ' + JSON.stringify(openTable))
      self.setActiveTable(self.getNextActiveTable(openTable))
      detach(openTable)
    }
  }),

  clearNotReadyTables: function() {
    self.openTables.forEach(table => {
      if (!table.isReady) {
        self.removeTable(table)
      }
    })
  },

  exitAllTables: flow(function*(quitTable = false) {
    if (self.openTables.length) {
      self.setActiveTable(null)
      if (quitTable) {
        yield Promise.all(self.openTables.map(table => table.exit()))
      }
      self.openTables.forEach(table => detach(table))
      self.openTables.forEach(table => table.setWillDestroy(true))
    }
    return null
  }),

  getNextActiveTable: (currentlyActiveTable: any) => {
    if (self.openTables.length === 1) {
      return null
    }

    const oldActiveTableIndex = self.openTables.findIndex(table => table === currentlyActiveTable)
    // Flash table can auto exit, so exiting table might not be an active table
    if (self.openTables[oldActiveTableIndex] !== self.activeTable) {
      return self.activeTable
    }
    const newActiveTableIndex = (oldActiveTableIndex + 1) === self.openTables.length ? oldActiveTableIndex - 1 : oldActiveTableIndex + 1
    return self.openTables[newActiveTableIndex] ?? null
  },

  getNextActiveTableIndex: (tableToExit) => {
    const oldActiveTableIndex = self.openTables.findIndexOf(table => tableToExit === table)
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

  setJoinSimilarInProgress: (value: boolean) => {
    if (self.isJoinSimilarInProgress !== value) self.isJoinSimilarInProgress = value
  },

  setOpenTablesInProgress: (value: boolean) => {
    if (self.openTablesInProgress !== value) self.openTablesInProgress = value
  },

  setShowTutorialErrorMessage: (value: boolean) => {
    if (self.showTutorialErrorMessage !== value) self.showTutorialErrorMessage = value
  },

  setLoadUserTables: (value: boolean) => {
    if (self.loadUserTables !== value) self.loadUserTables = value
  },

  reconnectTables: () => {
    self.openTables.forEach(table => !table.newGameEngine && table.reconnectTable())
  },

  disconnectTables: () => {
    self.openTables.forEach(table => !table.newGameEngine && table.setConnectStatus(-1))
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
  get openTablesRoomIds() {
    return self.openTables.map((table) => table.roomId)
  },

  get openTablesConfigIds() {
    return self.openTables?.filter((table) => table.blocksReady).map((table) => table?.configId || -1) || []
  },

  get isReady() {
    // let result = true
    // self.openTables.forEach((table: any) => {
    //   result = result && table.isReady
    // })
    // return result

    if (!self.openTables.length) {
      return false
    }

    return !self.openTables.map((table) => table.isReady).includes(false)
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

  get isJoiningSimilarTable() {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isJoiningSimilarTable
    })
    return result
  },

  get canJoinTables() {
    return self.openTables.length < MAX_OPEN_TABLES
  },

  get hasOpenTables() {
    return self.openTables.length > 0
  },

  get openTableCount() {
    return self.openTables.length
  },

  get isBBTourneySelected() {
    return (
      self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showStackInBB].values?.includes('Tourney')
    )
  },

  get isBBCashGameSelected() {
    return (
      self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showStackInBB].values?.includes('CashGame')
    )
  },

  get isSoundSelected() {
    return (
      self.pokerTableSettings.currentSettings && self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.sounds].isSelected
    )
  },

  get isDealerVoiceSelected() {
    return (
      self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.dealerVoice].isSelected
    )
  },

  get isShowHandStrengthSelected() {
    return (
      self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected
    )
  },

  get isVibrationSelected() {
    return (
      self.pokerTableSettings.currentSettings &&
      self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.vibration].isSelected
    )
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

  getFormattedBalance(balance: number, bigBlind: number, isTourney: boolean, force = false) {
    if (balance && bigBlind) {
      if (
        (self.isBBTourneySelected && isTourney) ||
        (self.isBBCashGameSelected && !isTourney && self.activeTable?.lobbyId !== LOBBY_ID.TUTORIAL) ||
        force
      ) {
        return convertNumberToCommasKLC(balance / bigBlind || 0, false, true, false) + 'BB'
      } else {
        return convertNumberToCommasKLC(balance, false, true, false)
      }
    } else if (force) {
      return balance || (bigBlind ? '0BB' : '0')
    } else {
      return '0'
    }
  },

  formatBalance() {
    self.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    const { settingOptions, buyInPreferences } = self.pokerTableSettings.currentSettings

    if (settingOptions) {
      const isBBSelected = self.activeTable?.isTourney ? self.isBBTourneySelected : self.isBBCashGameSelected
      if (!isBBSelected) {
        self.rootStore.ToasterStore.showSnackbar(FORMAT_BALANCE_TOASTER_DATA, FORMAT_BALANCE_TOASTER_OPTIONS)
      }

      const SETTINGS = SETTINGS_OPTIONS.showStackInBB
      const VALUE = self.activeTable?.isTourney ? 'Tourney' : 'CashGame'

      if (!settingOptions[SETTINGS].values.includes(VALUE)) settingOptions[SETTINGS].values.push(VALUE)
      else settingOptions[SETTINGS].values = settingOptions[SETTINGS].values.filter((value) => value !== VALUE)

      self.saveTableSwitchSettings(settingOptions, buyInPreferences)
    }
  },
})

const pokerTableMainProps = {
  activeTable: types.maybeNull(types.late(() => types.reference(types.union(PokerTableViewModel, PokerTableViewNewModel, PokerTableViewTutorialModel)))),
  openTables: types.array(types.union(PokerTableViewModel, PokerTableViewNewModel, PokerTableViewTutorialModel)),
}

const pokerTableMainInstances = () => ({
  isJoinSimilarInProgress: false,
  isFocused: false,
  loadUserTables: false,
  selectedEmojiSectionId: '0',

  openTablesInProgress: false,

  zoomLobbyName: '',
  zoomLobbyAddress: '',

  showTutorialErrorMessage: true,
})

const pokerTableModalProps = {
  pokerTableSettings: types.optional(PokerTableSettingsModel, {}),
  emojiUsed: types.optional(EmojiUsedModel, {}),
  throwableUsed: types.optional(ThrowableUsedModel, {}),
  recentlyPlayedCashGames: types.array(RecentlyPlayedCashGamesModel),
  rabbitTapEmoji: types.optional(types.boolean, true),
}

const pokerTableSettingsActions = self => ({

  setTableSettings: flow(function*(settingOptions, buyInPreferences) {
    const requiredBuyInPreferences = {
      isDefaultBuyinAllowed: buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.isSelected ? 1 : 0,
      defaultBuyInPercentage: buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct,
      isAutoTopUpAllowed: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.isSelected ? 1 : 0,
      autoTopUpStakeThreshold: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpStakeThreshold,
      autoTopUpValue: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpValue,
    }

    const avatarId = Number(self.rootStore.UserStore.personalInformation.avatarImg)
    yield self.env.lobbyConnector.setTableSettings(
      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected,
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected,
      avatarId
    )
    self.env.sfsMainLobbyConnector?.setTableSettings(
      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected,
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected,
      requiredBuyInPreferences,
      self.rootStore.AuthStore.userId,
      avatarId,
    )

    // TODO: since the listner on OGE for change in settings has been removed
    self.setSettingsData(false)
  }),

  saveTableSettings: flow(function*(tableSettings: any) {
    const { buyInPreferences, settingOptions, preFlop, betOptions } = tableSettings
    self.pokerTableSettings.preFlopLabels = preFlop.map(ele => Number(ele.value))
    self.pokerTableSettings.betOptionsLabels = betOptions.map(ele => ele.label)
    self.pokerTableSettings.currentSettings = tableSettings
    yield self.setTableSettings(settingOptions, buyInPreferences)
    if (!settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected) {
      self.openTables.forEach(table => table.c?.fireAnimationEvent('table-player-hand-strength-meter-hide'))
    } else {
      self.openTables.forEach(table => table.c?.gameState?.handStrength && table.c?.fireAnimationEvent('table-player-hand-strength-meter-show', table.c?.gameState?.handStrength))
    }
  }),

  saveTableSwitchSettings: flow(function*(settingOptions: any, buyInPreferences: any) {
    self.pokerTableSettings.currentSettings.settingOptions = settingOptions
    self.pokerTableSettings.currentSettings.buyInPreferences = buyInPreferences
    yield self.setTableSettings(settingOptions, buyInPreferences)
  }),

  setThemeSettings: (backgroundType: string, frontCardType: string, backCardType: string) => {
    self.pokerTableSettings.currentTheme = { backCardType, backgroundType, frontCardType }
  },

  setChatSettings: (key: string) => {
    self.pokerTableSettings.chatSettings[key] = !self.pokerTableSettings.chatSettings[key]
  },

  setSettingsData: (data: any) => {
    const oldSettings = self.pokerTableSettings.currentSettings
    const settingOptions = [...oldSettings.settingOptions]
    const buyInPreferences: { title: string, options: Array<any> } = oldSettings.buyInPreferences ? { ...oldSettings.buyInPreferences } : initialBuyInPreferences

    if (data) {
      const { autoMuck, showHandStrength, isDefaultBuyInAllowed, defaultBuyInPct, isAutoTopUpAllowed, autoTopUpStakeThreshold, autoTopUpValue } = data

      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected = autoMuck
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected = showHandStrength
      buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].isSelected = isDefaultBuyInAllowed
      buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct = defaultBuyInPct
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].isSelected = isAutoTopUpAllowed
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold = autoTopUpStakeThreshold
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue = autoTopUpValue
    }

    self.pokerTableSettings.currentSettings = { ...oldSettings, settingOptions: [...settingOptions], buyInPreferences: { ...buyInPreferences, options: [...buyInPreferences.options] } }
  },

  setUserAvatar: (avatarId: number) => {
    self.openTables.forEach(table => {
      table.setUserAvatar(avatarId)
    })
  },

  setEmojiFrequency: (id) => {
    self.emojiUsed.counter = ++self.emojiUsed.counter
    self.emojiUsed[`emojiId-${id}`] = ++self.emojiUsed[`emojiId-${id}`]
  },

  hideRabbitTapEmoji: () => {
    self.rabbitTapEmoji = false
  },

  showRabbitTapEmoji: () => {
    self.rabbitTapEmoji = true
  },

  showNewTag: (id) => {
    const throwableConfig = self.rootStore.AppStaticConfigStore.throwableConfig
    return throwableConfig?.newTag?.includes(id) && self.throwableUsed[`emojiId-${id}`] < throwableConfig.newTagCount
  },

  setThrowableFrequency: (id) => {
    self.throwableUsed.counter = ++self.throwableUsed.counter
    self.throwableUsed[`emojiId-${id}`] = ++self.throwableUsed[`emojiId-${id}`]
  },

  setCashGamesRecentlyPlayedFrequency: (
    gameType, smallBlind, bigBlind,
    isCashGame = true, isPracticeGame = false,
    lobbyId = LOBBY_ID.RING_GAME
  ) => {
    if (isCashGame && !isPracticeGame) {
      const cashGamesItemIndex = self.recentlyPlayedCashGames.findIndex(item => (
        item.gameType === gameType && item.smallBlind === smallBlind && item.bigBlind === bigBlind
      ))
      if (cashGamesItemIndex > -1) {
        self.recentlyPlayedCashGames.splice(cashGamesItemIndex, 1)
      }
      self.recentlyPlayedCashGames.unshift({ gameType, smallBlind, bigBlind, lobbyId })
    }
  },
  setSelectedEmojiSectionId: (selectedId) => {
    if (self.selectedEmojiSectionId !== selectedId) {
      self.selectedEmojiSectionId = selectedId
    }
  }
})

const newServerTableMainActions = (self) => ({
  setZoomLobby: function (name, address) {
    self.zoomLobbyAddress = address
    self.zoomLobbyName = name
  },

  joinZoomLobbyServer: flow(function* (zoomLobbyAddress) {
    const sfsConnector = yield self.rootStore.AuthStore.joinMainLobby()

    const zoomLobbyConnector = config.SFS_SERVER.address === zoomLobbyAddress ? sfsConnector : self.env.getSfsConnector(zoomLobbyAddress)
    if (config.SFS_SERVER.address === zoomLobbyAddress && !self.env.sfsConnector[zoomLobbyAddress]) {
      self.env.sfsConnector[zoomLobbyAddress] = sfsConnector
    }
    self.rootStore.setZoomLobbyConnector(zoomLobbyConnector, zoomLobbyAddress)
    yield zoomLobbyConnector.makeConnectionToServer()
    return zoomLobbyConnector
  }),

  joinZoomLobby: flow(function* (zoomLobbyName, zoomLobbyAddress) {
    Logger.info('going to call joinZoomLobbyServer')
    const lobbyConnector = yield self.joinZoomLobbyServer(zoomLobbyAddress)
    Logger.info('joinZoomLobbyServer joined')
    Logger.info('going to call joinRoomRequest')
    const joinRoomResponse = yield lobbyConnector.joinRoomRequest(zoomLobbyName)
    Logger.log(`${joinRoomResponse} -joinZoomLobby function`)
    Logger.info('joinRoomRequest called successfully')
    return { lobbyConnector, joinRoomResponse }
  }),

  leaveZoomLobby: flow(function* () {
    const roomJoined = self.env.sfsConnector[self.zoomLobbyAddress]?.sfs.getRoomByName(self.zoomLobbyName)
    if (roomJoined) {
      yield self.env.sfsConnector[self.zoomLobbyAddress].leaveRoomRequest(self.zoomLobbyName)
    }
    self.setZoomLobby('', '')
  }),

  joinZoomGameRequest: flow(function* (data) {
    try {
      const {
        buyInAmount,
        roomName = self.zoomLobbyName,
        serverAddress,
        reJoin = false,
        uniquePlayerId = 0,
        joinSimilar = false,
        prevUniquePlayerId = null,
        bigBlind = 0
      } = data
      const zoomLobbyConnector = yield self.joinZoomLobbyServer(serverAddress)
      const currentRoom = zoomLobbyConnector.sfs.getRoomByName(roomName)
      if (currentRoom?._isJoined) {
        return yield zoomLobbyConnector.joinZoomGameRequest({
          buyInAmount,
          roomName,
          reJoin,
          uniquePlayerId,
          joinSimilar,
          prevUniquePlayerId,
          bigBlind
        })
      } else {
      // Join the Zoom lobby before sending the request for game table in case of bust out
        const onRoomJoined = async ({ _roomName }) => {
          if (_roomName === roomName) {
            const v = await zoomLobbyConnector.joinZoomGameRequest({
              buyInAmount,
              roomName,
              reJoin,
              uniquePlayerId,
              joinSimilar,
              prevUniquePlayerId,
              bigBlind
            })
            console.log(`value returned here ${v} - onRoomJoined called joinZoomGameRequest`)
          }
        }
        zoomLobbyConnector.once('room_joined', onRoomJoined)
        console.log(`JOINZOOMGAMEREQUEST - sending request for joining room again - ${roomName}`)
        const value = yield zoomLobbyConnector.joinRoomRequest(roomName)
        console.log(`${value} - value in JOINZOOMGAMEREQUEST`)
      }
    } catch (e) {
      Logger.log(e, 'Error in Joining game')
      return { errorMessage: 'Error in Joining game' }
    }
  }),

  joinGameRequest: flow(function* (
    configId,
    buyInAmount: number,
    gameType: GAME_TYPE,
    bigblind?: number,
    miniGameType?: number,
    coinType?: number,
  ) {
    const sfsConnector = yield self.rootStore.AuthStore.joinMainLobby()
    const result = yield sfsConnector.joinGameRequest({ configId, buyInAmount, gameType, bigblind, miniGameType, coinType })
    if (result.isSuccess && gameType === GAME_TYPE.All_IN_OR_FOLD) {
      self.rootStore.AppStateStore.updateAoFBuyInCount()
    }
  }),

  getUserBalance: flow(function* () {
    const sfsConnector = yield self.rootStore.AuthStore.joinMainLobby()
    const { balance, practiceBalance } = yield sfsConnector.getLobbyBalance()
    return { balance, practiceBalance }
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
  .actions(pokerTableSettingsActions)
  .actions(newServerTableMainActions)

export interface PokerTableMain extends Instance<typeof PokerTableMainModel> {}
