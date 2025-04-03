import { Instance, detach, flow, types } from 'mobx-state-tree'

import { AppHaptics, GameLobbyUtils } from '@utils'
import { ACTIVE_AVATAR, GAME_TYPE, LOBBY_ID, MAX_OPEN_TABLES, SNACKBAR_STATUS, SnackbarDuration, ToasterPriority } from '@constants'
import { Logger, Api, roomManager, ErrorHandler } from '@services'
import { Environment } from '../environment'

import { withRootStore } from '../extensions/with-root-store'
import { PokerTableView, PokerTableViewModel } from '../poker-tables/poker-table-view'
import { PokerTableViewNew, PokerTableViewNewModel } from './poker-table-view-new'
import { PokerTableViewTutorialModel } from './poker-table-view-tutorial'
import { SnackbarData } from '../toaster'
import { PokerTableModelOFC, PokerTableViewOFC } from './poker-table-view-ofc'
import { AllDecks } from '@assets'

export interface BetOptionValue {numerator: number; denominator: number}
export interface SettingsOption {title: string; isSelected?: boolean; desc?: string; values?: string[]; isDisabled?: boolean ;onStateDesc?: string;offStateDesc?: string}
export interface BetSettingsOptions { label: string; value: number | BetOptionValue; isSelected: boolean }
export interface BuyInPreferencesOption {
  title: string
  info: string
  isSelected: boolean
  checkMessage?: string
  isChecked?: boolean
  defaultBuyInPct?: number
  autoTopUpStakeThreshold?: number
  autoTopUpValue?: number
  desc?: string
}
export interface BuyInPreferences {
  title: string
  options: Array<BuyInPreferencesOption>
}

export interface PokerTableSettingOptions {
  buyInPreferences: BuyInPreferences
  settingOptions: Array<SettingsOption>
  preFlop: Array<BetSettingsOptions>
  betOptions: Array<BetSettingsOptions>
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

export interface CashierBalanceResponse {
  balance: number | undefined
  practiceBalance: number | undefined
}

export type PokerTableType = PokerTableViewNew | PokerTableView

export enum SETTINGS_OPTIONS {
  showHandStrength,
  showStackInBB,
  muckHand,
  sounds,
  dealerVoice,
  vibration,
  runItMultipleTimes,
  sortBySuit,
  sortByRank
}

export enum BUY_IN_OPTIONS {
  defaultBuyIn,
  autoTopUp,
}

export enum BB_OPTIONS {
  TOURNEY = 'Tourney',
  CASH_GAME ='CashGame'
}

export const initialBuyInPreferences = {
  title: 'Buy-in Preferences',
  options: [
    { title: 'Default Buy-in', desc: 'If your buy-in setting is lower than the table\'s minimum, you will be seated with minimum buy-in', info: 'infoMessage', isSelected: false, checkMessage: 'Seat me directly on the game table as per my default buy-in preference', isChecked: false, defaultBuyInPct: 100 },
    { title: 'Auto Top-up', desc: 'You can only top-up if your total balance meets the table minimum buy-in criteria', info: 'infoMessage', isSelected: false, autoTopUpStakeThreshold: 100, autoTopUpValue: 100 }
  ]
}

export const initialListSwitchItems = [
  { title: 'Show Hand Strength', isSelected: true },
  { title: 'Show Stack in BB', desc: 'Hint: You can turn your stack in BB by clicking on the pot amount on the table or by long pressing your stack.', values: [] },
  { title: 'Muck Hand', isSelected: false },
  { title: 'Sounds', isSelected: true },
  { title: 'Dealer Voice', isSelected: true },
  { title: 'Vibration', isSelected: true },
  { title: 'Run It Multiple Times', isSelected: true, onStateDesc: 'Turning this off will run the board once', offStateDesc: 'Turning this on will give you option to run the board once, twice or twice⁺¹ if you are ahead' },
  { title: 'Sort By Suit', isSelected: false },
  { title: 'Sort By Rank', isSelected: false }
]

export const initialPreFlops = [
  { label: '2X', value: 2, isSelected: true },
  { label: '3X', value: 3, isSelected: false },
  { label: '4X', value: 4, isSelected: false }
]

export const initialBetOptions = [
  { label: '1/2Pot', value: { numerator: 1, denominator: 2 }, isSelected: true },
  { label: '3/4Pot', value: { numerator: 3, denominator: 4 }, isSelected: false },
  { label: 'Pot', value: { numerator: 1, denominator: 1 }, isSelected: false }
]

const RecentlyPlayedCashGamesModel = types.model({
  gameType: types.number,
  smallBlind: types.optional(types.number, 0),
  bigBlind: types.optional(types.number, 0),
  lobbyId: types.number
})
export const DeckTypeEnum = types.enumeration('DeckType', AllDecks)

const CurrentThemeModel = types.model({
  backgroundType: 'classic',
  backCardType: DeckTypeEnum,
  frontCardType: DeckTypeEnum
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
  currentTheme: types.optional(CurrentThemeModel, { backgroundType: 'classic', backCardType: 'classic', frontCardType: 'classic' }),
  chatSettings: types.frozen<PokerTableChatOptions>({
    muteSpectator: false,
    hideChatBubble: false,
    muteAll: false
  }),
  ofcTheme: types.frozen<PokerTableThemes>({
    backgroundType: 'classic',
    backCardType: 'fourColor',
    frontCardType: 'fourColor'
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

const MAX_RETRIES = 5
const RETRY_DURATION = 5000

const pokerTableMainActions = (self: ObjectType) => ({

  fetchAutoOpenTables: flow(function *() {
    try {
      ErrorHandler.addBreadcrumb('PokerTableMain::fetchAutoOpenTables')
      yield Environment.lobbyConnector?.getUserOpenTableList(1)
    } catch (error) {
      Logger.error(`PokerTableMain::fetchAutoOpenTables - error: ${error}`, error)
    }
  }),

  fetchAutoOpenOFCTables: flow(function *() {
    try {
      ErrorHandler.addBreadcrumb('PokerTableMain::fetchAutoOpenOFCTables')
      yield Environment.lobbyConnectorOFC?.getUserOpenTableList(1)
    } catch (error) {
      Logger.error(`PokerTableMain::fetchAutoOpenOFCTables - error: ${error}`, error)
    }
  }),

  joinZoomLobbies: flow(function *(userJoinedLobbies: string[]) {
    try {
      ErrorHandler.addBreadcrumb(`PokerTableMain::joinZoomLobbies - userJoinedLobbies: ${JSON.stringify(userJoinedLobbies)}`)
      if (userJoinedLobbies && Object.keys(userJoinedLobbies)?.length) {
        const firebaseToken = yield self.rootStore.AuthStore.getFirebaseIdToken()
        Object.keys(userJoinedLobbies).forEach(async (address) => {
          const ngeLobbyConnector = Environment.getSfsConnector(address)
          self.rootStore.setNgeLobbyConnector(ngeLobbyConnector, address)
          await ngeLobbyConnector.makeConnectionToServer(self.rootStore.AuthStore.userNickname, firebaseToken)
          ngeLobbyConnector.setZoomLobbyData(userJoinedLobbies[address])
        })
      }
    } catch (error) {
      Logger.error(`PokerTableMain::joinZoomLobbies - error: ${error}`, error)
    }
  }),

  getUserJoinedRooms: flow(function *(reconnectSwitchTables: boolean = false, retryCount: number = 0) {
    try {
      ErrorHandler.addBreadcrumb(`PokerTableMain::getUserJoinedRooms - userJoinedLobbies: ${reconnectSwitchTables}, retryCount:${retryCount}`)
      const response = yield Api.getUserJoinedRooms()
      const { uniqueLobbyNames, userJoinedLobbies, userJoinedTables } = response.msg
      // console.log('getUserJoinedRooms', response.msg)
      roomManager.getAllRooms().forEach((room) => {
        if (!uniqueLobbyNames.has(room.lobbyName) && room.gameType === GAME_TYPE.ZOOM_GAME) {
          room.roomHandler.fireAnimationEvent('table-closed', {})
        }
      })

      self.joinZoomLobbies(userJoinedLobbies)

      if (reconnectSwitchTables) return

      const openTableIds = userJoinedTables?.filter((table: PokerTableType) => table.lobbyId !== LOBBY_ID.ZOOM_GAME)
      if (openTableIds?.length) {
        GameLobbyUtils.navigateToTableNavigator(openTableIds)
      }
    } catch (error) {
      if (retryCount < MAX_RETRIES) {
        ErrorHandler.addBreadcrumb(`PokerTableMain::getUserJoinedRooms - retryCount: ${retryCount}, reconnectSwitchTables: ${reconnectSwitchTables}, error: ${error}`)
        setTimeout(() => self.getUserJoinedRooms(reconnectSwitchTables, ++retryCount), RETRY_DURATION)
      } else {
        Logger.error(`PokerTableMain::getUserJoinedRooms - error: ${error}`, error)
      }
    }
  }),

  openTable: function (tableInfo: any) {
    // Check if table instance already exists
    try {
      if (tableInfo.lobbyId && tableInfo.numberOfSeats >= 2 && tableInfo.numberOfSeats <= 8 && tableInfo.gameId) {
        tableInfo.id = String(tableInfo.id)
        const sameTable = self.openTables.find((table: PokerTableType) => ((table.roomId === tableInfo.roomId) || (table.id === tableInfo.id)))
        if (sameTable) return sameTable

        // Check if new table instance can be created
        if (!self.canJoinTables) return null
        // Create new table instance

        let table: PokerTableType
        if (tableInfo.showTutorial) {
          table = PokerTableViewTutorialModel.create(tableInfo)
        }
        else if (tableInfo.lobbyId === LOBBY_ID.OPEN_FACE) {
          table = PokerTableModelOFC.create(tableInfo)
        }
        else {
          table = tableInfo.newGameEngine ? PokerTableViewNewModel.create(tableInfo) : PokerTableViewModel.create(tableInfo)
        }
        self.openTables.push(table)
        return table
      } else {
        Logger.error(`PokerTableMain::openTable - INVALID tableInfo: ${JSON.stringify(tableInfo)}`, 'INVALID tableInfo')
      }

    } catch (error) {
      Logger.error(`PokerTableMain::openTable - error: ${error}, tableInfo:${JSON.stringify(tableInfo)}`, error)
    }
  },

  joinTable: flow(function *() {
    if (!self.canJoinTables) return null
    if (!self.activeTable) return null
    const lobbyConnector = self.activeTable.isOFC ? Environment.lobbyConnectorOFC : Environment.lobbyConnector
    const tableInfo = yield lobbyConnector?.getSimilarTable(self.activeTable)
    if (tableInfo?.success && !tableInfo?.data) return null // Sometimes getSimilarTable returns null
    const sameTable = self.openTables.find((table: PokerTableType) => ((table.roomId === tableInfo.data.roomId) || (table.id === tableInfo.data.id)))
    if (sameTable) return null

    if (tableInfo?.success && tableInfo?.data) {
      let table: PokerTableView | PokerTableViewOFC

      if (tableInfo.data.lobbyId === LOBBY_ID.OPEN_FACE) {
        table = PokerTableModelOFC.create(tableInfo.data)
      }
      else {
        table = PokerTableViewModel.create(tableInfo.data)
      }

      self.openTables.push(table)
      return table
    }

    return null
  }),

  exitTable: (openTable: any = null, quitTable = true) => {
    if (!openTable) openTable = self.activeTable
    self.setActiveTable(self.getNextActiveTable(openTable))
    if (openTable) {
      if (quitTable) openTable.exit()
      openTable.setWillDestroy(true)
      detach(openTable)
    }
    return null
  },

  removeTable: function (openTable: PokerTableType | null): void {
    if (openTable) {
      // Logger.error('Removing Table : ' + JSON.stringify(openTable))
      self.setActiveTable(self.getNextActiveTable(openTable))
      detach(openTable)
    }
  },

  clearNotReadyTables: function(): void {
    self.openTables.forEach((table: PokerTableType) => {
      if (!table.isReady) self.removeTable(table)
    })
  },

  exitAllTables: (quitTable = false) => {
    if (self.openTables.length) {
      self.setActiveTable(null)
      if (quitTable) {
        self.openTables.map((table: PokerTableType) => table.exit())
      }
      self.openTables.forEach((table: PokerTableType) => detach(table))
      self.openTables.forEach((table: PokerTableType) => table.setWillDestroy(true))
    }
    return null
  },

  getNextActiveTable: (currentlyActiveTable: PokerTableType) => {
    if (self.openTables.length === 1) {
      return null
    }

    const oldActiveTableIndex = self.openTables.findIndex((table: PokerTableType) => table === currentlyActiveTable)
    // Flash table can auto exit, so exiting table might not be an active table
    if (self.openTables[oldActiveTableIndex] !== self.activeTable) {
      return self.activeTable
    }
    const newActiveTableIndex = (oldActiveTableIndex + 1) === self.openTables.length ? oldActiveTableIndex - 1 : oldActiveTableIndex + 1
    return self.openTables[newActiveTableIndex] ?? null
  },

  setActiveTable: (table: PokerTableType) => {
    if (self.activeTable !== table) {
      self.activeTable = table || undefined
      self.openTables.forEach((table: PokerTableType) => table.setForceActive(false))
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

  reconnectTables: () => {
    self.openTables.forEach((table: PokerTableType) => !table.newGameEngine && !table.isOFC && table.reconnectTable())
  },

  reconnectTablesOFC: () => {
    self.openTables.forEach((table: PokerTableType) => !table.newGameEngine && table.isOFC && table.reconnectTable())
  },

  disconnectTables: () => {
    self.openTables.forEach((table: PokerTableType) => !table.newGameEngine && !table.isOFC && table.setConnectStatus(-1))
  },

  disconnectTablesOFC: () => {
    self.openTables.forEach((table: PokerTableType) => !table.newGameEngine && table.isOFC && table.setConnectStatus(-1))
  },

  setScreenBlockerVisible: (value: boolean) => {
    if (self.screenBlockerVisible !== value) self.screenBlockerVisible = value
  }

})

const pokerTableMainViews = (self: ObjectType) => ({
  // IMPORTANT: Reactive updates DOESN'T COUNT VALUES!
  // This means that under the hood MobX will invalidate reactive state
  // everytime hideBlocker of any table changes. Even though resulting
  // value is still the same. For example, if we have 3 tables loading:
  // - false, false, false => false (initial reactive state)
  // - false, true, false => false (invalidate state)
  // - true, true, false => false (invalidate state)
  // - true, true, true => false (invalidate state + reactive update isReady)
  //
  get openTablesRoomIds() {
    return self.openTables.map((table: PokerTableType) => table.roomId)
  },

  get openTablesConfigIds() {
    return self.openTables?.filter((table: PokerTableType) => table.blocksReady).map((table: PokerTableType) => table?.configId || table?.roomId || -1) || []
  },

  get isReady() {

    if (!self.openTables.length) return false

    return !self.openTables.find((table: PokerTableType) => !table.isReady)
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

  get isSwitchTableReconnecting() {
    let result = false
    self.openTables.filter((table: PokerTableViewNew) => table.lobbyId === LOBBY_ID.ZOOM_GAME).forEach((table: PokerTableViewNew) => {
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

  get isBBTourneySelected() {
    return self.pokerTableSettings.currentSettings?.settingOptions[SETTINGS_OPTIONS.showStackInBB].values?.includes(BB_OPTIONS.TOURNEY)
  },

  get isBBCashGameSelected() {
    return self.pokerTableSettings.currentSettings?.settingOptions[SETTINGS_OPTIONS.showStackInBB].values?.includes(BB_OPTIONS.CASH_GAME)
  },

  get isSoundSelected() {
    return self.pokerTableSettings.currentSettings?.settingOptions[SETTINGS_OPTIONS.sounds].isSelected
  },

  get isDealerVoiceSelected() {
    return self.pokerTableSettings.currentSettings?.settingOptions[SETTINGS_OPTIONS.dealerVoice].isSelected
  },

  get isShowHandStrengthSelected() {
    return self.pokerTableSettings.currentSettings?.settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected
  },

  get isVibrationSelected() {
    return self.pokerTableSettings.currentSettings?.settingOptions[SETTINGS_OPTIONS.vibration].isSelected
  },

  get isSpectatorChatMuted() {
    return self.pokerTableSettings.chatSettings?.muteSpectator
  },

  get isChatBubbleHidden() {
    return self.pokerTableSettings.chatSettings?.hideChatBubble
  },

  get isChatMuteAll() {
    return self.pokerTableSettings.chatSettings?.muteAll
  },

  get isTutorialActive() {
    return !!self.openTables.find((table: PokerTableView) => table.isTutorial)
  },

  get isLeaderboardTableOpen() {
    return !!self.openTables.find((table: PokerTableView) => table.isLeaderboardEnabled)
  },

  get isOFCTableOpen() {
    return !!self.openTables.find((table: PokerTableView) => table.lobbyId === LOBBY_ID.OPEN_FACE)
  },

  get isStackInBBTourney() {
    return self.pokerTableSettings.currentSettings.settingOptions[SETTINGS_OPTIONS.showStackInBB].values.includes(BB_OPTIONS.TOURNEY)
  },

  get isScreenBlockerVisible() {
    return self.screenBlockerVisible
  }
})

const pokerTableMainProps = {
  activeTable: types.maybeNull(types.late(() => types.reference(types.union(PokerTableViewModel, PokerTableViewNewModel, PokerTableViewTutorialModel, PokerTableModelOFC)))),
  openTables: types.array(types.union(PokerTableViewModel, PokerTableViewNewModel, PokerTableViewTutorialModel, PokerTableModelOFC))
}

const pokerTableMainInstances = () => ({
  isJoinSimilarInProgress: false,
  isFocused: false,
  selectedEmojiSectionId: '0',

  openTablesInProgress: false,

  zoomLobbyName: '',
  zoomLobbyAddress: '',

  showTutorialErrorMessage: true,
  playerNotes: {},
  screenBlockerVisible: false
})

const pokerTableModalProps = {
  pokerTableSettings: types.optional(PokerTableSettingsModel, {}),
  emojiUsed: types.frozen({}),
  throwableUsed: types.frozen({}),
  recentlyPlayedCashGames: types.array(RecentlyPlayedCashGamesModel),
  rabbitTapEmoji: types.optional(types.boolean, true),
  preflopExtraTimerInfoCount: types.optional(types.number, 0),
  preflopExtraTimerSheetCount: types.optional(types.number, 0),
  splashThePotInfoSheetCount: types.optional(types.number, 0)
}

const pokerTableSettingsActions = (self: ObjectType) => ({

  setTableSettings: flow(function *(settingOptions, buyInPreferences) {
    const requiredBuyInPreferences = {
      isDefaultBuyinAllowed: buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.isSelected ? 1 : 0,
      defaultBuyInPercentage: buyInPreferences?.options?.[BUY_IN_OPTIONS.defaultBuyIn]?.defaultBuyInPct,
      isAutoTopUpAllowed: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.isSelected ? 1 : 0,
      autoTopUpStakeThreshold: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpStakeThreshold,
      autoTopUpValue: buyInPreferences?.options?.[BUY_IN_OPTIONS.autoTopUp]?.autoTopUpValue
    }

    const avatarId = Number(self.rootStore.UserStore.personalInformation.avatarImg)
    const activeAvatar = String(self.rootStore.UserStore.personalInformation.activeAvatar)
    const avatarExternalImage = String(self.rootStore.UserStore.personalInformation.avatarExternalImage)

    yield Environment.lobbyConnector?.setTableSettings(
      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected,
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected,
      avatarId,
      false,
      activeAvatar as ACTIVE_AVATAR,
      avatarExternalImage
    )

    yield Environment.lobbyConnectorOFC?.setTableSettings(
      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected,
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected,
      avatarId,
      false,
      activeAvatar as ACTIVE_AVATAR,
      avatarExternalImage
    )

    yield self.rootStore.AuthStore.joinMainLobby()
    const ngeSettingOptions = {
      autoMuck: settingOptions[SETTINGS_OPTIONS.muckHand].isSelected,
      showHandStrength: settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected,
      interactiveRit: settingOptions[SETTINGS_OPTIONS.runItMultipleTimes]?.isSelected,
      sortBySuit: settingOptions[SETTINGS_OPTIONS.sortBySuit]?.isSelected,
      sortByRank: settingOptions[SETTINGS_OPTIONS.sortByRank]?.isSelected
    }
    Environment.ngeMainLobbyConnector?.setTableSettings(
      ngeSettingOptions,
      requiredBuyInPreferences,
      self.rootStore.AuthStore.userId,
      avatarId,
      activeAvatar as ACTIVE_AVATAR,
      avatarExternalImage
    )
  }),

  saveTableSettings: flow(function *(tableSettings: any) {
    const { buyInPreferences, settingOptions } = tableSettings
    self.pokerTableSettings.currentSettings = tableSettings
    yield self.setTableSettings(settingOptions, buyInPreferences)
    if (!settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected) {
      self.openTables.forEach((table: PokerTableType) => table.c?.fireAnimationEvent('table-player-hand-strength-meter-hide', null))
    } else {
      self.openTables.forEach((table: PokerTableType) => table.c?.gameState?.handStrength && table.c?.fireAnimationEvent('table-player-hand-strength-meter-show', table.c?.gameState?.handStrength))
    }
  }),

  saveTableSwitchSettings: flow(function *(settingOptions: any, buyInPreferences: any): void {
    self.pokerTableSettings.currentSettings.settingOptions = settingOptions
    self.pokerTableSettings.currentSettings.buyInPreferences = buyInPreferences
    yield self.setTableSettings(settingOptions, buyInPreferences)
  }),

  setThemeSettings: (backgroundType: string, frontCardType: string, backCardType: string): void => {
    self.pokerTableSettings.currentTheme = { backCardType, backgroundType, frontCardType }
  },

  setOfcThemeSettings: (backgroundType: string, frontCardType: string, backCardType: string): void => {
    self.pokerTableSettings.ofcTheme = { backCardType, backgroundType, frontCardType }
  },

  setChatSettings: (key: string): void => {
    const oldSettings = { ...self.pokerTableSettings.chatSettings }
    const oldValue = self.pokerTableSettings.chatSettings[key]
    self.pokerTableSettings.chatSettings = { ...oldSettings, [key]: !oldValue }
  },

  setSettingsData: (data: any): void => {
    const oldSettings = self.pokerTableSettings.currentSettings
    const settingOptions = [...oldSettings.settingOptions]
    const buyInPreferences: { title: string; options: Array<any> } = oldSettings.buyInPreferences ? { ...oldSettings.buyInPreferences } : initialBuyInPreferences

    if (data) {
      settingOptions[SETTINGS_OPTIONS.muckHand].isSelected = !!(data.autoMuck ?? settingOptions[SETTINGS_OPTIONS.muckHand].isSelected)
      settingOptions[SETTINGS_OPTIONS.runItMultipleTimes].isSelected = !!(data.interactiveRit ?? settingOptions[SETTINGS_OPTIONS.runItMultipleTimes].isSelected)
      settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected = !!(data.showHandStrength ?? settingOptions[SETTINGS_OPTIONS.showHandStrength].isSelected)
      settingOptions[SETTINGS_OPTIONS.sortByRank].isSelected = !!(data.sortByRank ?? settingOptions[SETTINGS_OPTIONS.sortByRank].isSelected)
      settingOptions[SETTINGS_OPTIONS.sortBySuit].isSelected = !!(data.sortBySuit ?? settingOptions[SETTINGS_OPTIONS.sortBySuit].isSelected)
      buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].isSelected = !!(data.isDefaultBuyinAllowed ?? buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].isSelected)
      buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct = data.defaultBuyInPercentage ?? buyInPreferences.options[BUY_IN_OPTIONS.defaultBuyIn].defaultBuyInPct
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].isSelected = !!(data.isAutoTopUpAllowed ?? buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].isSelected)
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold = data.autoTopUpStakeThreshold ?? buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpStakeThreshold
      buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue = data.autoTopUpValue ?? buyInPreferences.options[BUY_IN_OPTIONS.autoTopUp].autoTopUpValue
    }

    self.pokerTableSettings.currentSettings = { ...oldSettings, settingOptions: [...settingOptions], buyInPreferences: { ...buyInPreferences, options: [...buyInPreferences.options] } }
  },

  setUserAvatar: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string): void => {
    self.openTables.forEach((table: PokerTableType) => {
      table.setUserAvatar(avatarId, activeAvatar, avatarExternalImage)
    })
  },

  setEmojiFrequency: (id: number) => {
    const emojiUsed = { ...self.emojiUsed }
    emojiUsed.counter = (emojiUsed.counter || 0) + 1
    emojiUsed[`emojiId-${id}`] = (emojiUsed[`emojiId-${id}`] || 0) + 1
    self.emojiUsed = emojiUsed
  },

  hideRabbitTapEmoji: (): void => {
    self.rabbitTapEmoji = false
  },

  showRabbitTapEmoji: (): void => {
    self.rabbitTapEmoji = true
  },

  incrementPreflopExtraTimerInfoCount: (): void => {
    self.preflopExtraTimerInfoCount += 1
  },

  resetPreflopExtraTimerInfoCount: (): void => {
    self.preflopExtraTimerInfoCount = 0
  },

  incrementPreflopExtraTimerSheetCount: (): void => {
    self.preflopExtraTimerSheetCount += 1
  },

  resetPreflopExtraTimerSheetCount: (): void => {
    self.preflopExtraTimerSheetCount = 0
  },

  incrementSplashThePotInfoSheetCount: (): void => {
    self.splashThePotInfoSheetCount += 1
  },

  resetSplashThePotInfoSheetCount: (): void => {
    self.splashThePotInfoSheetCount = 0
  },

  showNewTagOnThrowable: (id: number): boolean => {
    const throwableConfig = self.rootStore.AppStaticConfigStore.throwableConfig
    return throwableConfig?.newTag?.includes(id) && (self.throwableUsed[`emojiId-${id}`] || 0) < throwableConfig.newTagCount
  },

  showNewTagOnEmoji: (id: number): boolean => {
    const emojiConfig = self.rootStore.AppStaticConfigStore.emojiConfig
    return emojiConfig?.newTag?.includes(id) && (self.emojiUsed[`emojiId-${id}`] || 0) < emojiConfig.newTagCount
  },

  setThrowableFrequency: (id: number) => {
    const throwableUsed = { ...self.throwableUsed }
    throwableUsed.counter = (throwableUsed.counter || 0) + 1
    throwableUsed[`emojiId-${id}`] = (throwableUsed[`emojiId-${id}`] || 0) + 1
    self.throwableUsed = throwableUsed
  },

  setCashGamesRecentlyPlayedFrequency: (gameType: string, smallBlind: number, bigBlind: number, isCashGame = true, isPracticeGame = false, lobbyId = LOBBY_ID.RING_GAME): void => {
    if (isCashGame && !isPracticeGame) {
      const cashGamesItemIndex = self.recentlyPlayedCashGames.findIndex((item: CashGameTableType) => (
        item.gameType === gameType && item.smallBlind === smallBlind && item.bigBlind === bigBlind && item.lobbyId === lobbyId
      ))
      if (cashGamesItemIndex > -1) {
        self.recentlyPlayedCashGames.splice(cashGamesItemIndex, 1)
      }
      self.recentlyPlayedCashGames.unshift({ gameType, smallBlind, bigBlind, lobbyId })
    }
  },
  setOFCGamesRecentlyPlayedFrequency: (fantasyGroupId: number, pointValue: number, isCashGame = true, isPracticeGame = false, lobbyId = LOBBY_ID.OPEN_FACE): void => {
    const ofpGamesItemIndex = self.recentlyPlayedCashGames.findIndex((item: CashGameTableType) => (
      Number(item.gameType) === Number(fantasyGroupId) && item.bigBlind === pointValue && item.smallBlind === pointValue && item.lobbyId === lobbyId
    ))
    if (ofpGamesItemIndex > -1) {
      self.recentlyPlayedCashGames.splice(ofpGamesItemIndex, 1)
    }
    self.recentlyPlayedCashGames.unshift({ gameType: fantasyGroupId, smallBlind: pointValue, bigBlind: pointValue, lobbyId })
  },
  setSelectedEmojiSectionId: (selectedId: string): void => {
    if (self.selectedEmojiSectionId !== selectedId) {
      self.selectedEmojiSectionId = selectedId
    }
  },

  formatBalance: (): void => {
    self.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    const { settingOptions } = self.pokerTableSettings.currentSettings
    if (settingOptions) {
      const isBBSelected = self.activeTable?.isStackBB
      if (!isBBSelected) {
        self.rootStore.ToasterStore.showSnackbar(FORMAT_BALANCE_TOASTER_DATA, FORMAT_BALANCE_TOASTER_OPTIONS)
      }

      const SETTINGS = SETTINGS_OPTIONS.showStackInBB
      const VALUE = self.activeTable?.isTourney ? BB_OPTIONS.TOURNEY : BB_OPTIONS.CASH_GAME

      let settingValue = [...settingOptions[SETTINGS].values]
      if (!settingValue.includes(VALUE)) {
        settingValue.push(VALUE)
      } else {
        settingValue = [...settingValue].filter((value: string) => value !== VALUE)
      }
      settingOptions[SETTINGS].values = settingValue

      self.pokerTableSettings.currentSettings = { ...self.pokerTableSettings.currentSettings, ...settingOptions }
    }
  },

  toggleStackInBB: (tournament: boolean): void => {
    try {
      const { settingOptions } = self.pokerTableSettings.currentSettings
      if (settingOptions) {
        const SETTINGS = SETTINGS_OPTIONS.showStackInBB
        const VALUE = tournament ? BB_OPTIONS.TOURNEY : BB_OPTIONS.CASH_GAME

        let settingValue = [...settingOptions[SETTINGS].values]
        if (!settingValue.includes(VALUE)) {
          settingValue.push(VALUE)
        } else {
          settingValue = [...settingValue].filter((value: string) => value !== VALUE)
        }

        settingOptions[SETTINGS].values = settingValue
        self.pokerTableSettings.currentSettings = { ...self.pokerTableSettings.currentSettings, ...settingOptions }
      }
    } catch (e) {
      console.log('error', e)
    }
  }
})

const newServerTableMainActions = (self: ObjectType) => ({
  setZoomLobby: function (name: string, address: string): void {
    self.zoomLobbyAddress = address
    self.zoomLobbyName = name
  },

  joinZoomLobbyServer: flow(function *(zoomLobbyAddress) {
    const ngeLobbyConnector = Environment.getSfsConnector(zoomLobbyAddress)
    self.rootStore.setNgeLobbyConnector(ngeLobbyConnector, zoomLobbyAddress)
    yield ngeLobbyConnector.makeConnectionToServer(
      self.rootStore.AuthStore.userNickname,
      yield self.rootStore.AuthStore.getFirebaseIdToken()
    )
    return ngeLobbyConnector
  }),

  joinZoomLobby: flow(function *(zoomLobbyName, zoomLobbyAddress) {
    Logger.info('going to call joinZoomLobbyServer')
    const lobbyConnector = yield self.joinZoomLobbyServer(zoomLobbyAddress)
    Logger.info('joinZoomLobbyServer joined')
    Logger.info('going to call joinRoomRequest')
    const joinRoomResponse = yield lobbyConnector.joinRoomRequest(zoomLobbyName)
    Logger.log(`${joinRoomResponse} -joinZoomLobby function`)
    Logger.info('joinRoomRequest called successfully')
    return { lobbyConnector, joinRoomResponse }
  }),

  leaveZoomLobby: flow(function *() {
    const roomJoined = Environment.sfsConnectors[self.zoomLobbyAddress]?.sfs.getRoomByName(self.zoomLobbyName)
    if (roomJoined) {
      yield Environment.sfsConnectors[self.zoomLobbyAddress].leaveRoomRequest(self.zoomLobbyName)
    }
    self.setZoomLobby('', '')
  }),

  joinZoomGameRequest: flow(function *(data) {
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
      const ngeLobbyConnector = yield self.joinZoomLobbyServer(serverAddress)
      const currentRoom = ngeLobbyConnector.sfs.getRoomByName(roomName)
      if (currentRoom?._isJoined) {
        return yield ngeLobbyConnector.joinZoomGameRequest({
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
            const value = await ngeLobbyConnector.joinZoomGameRequest({
              buyInAmount,
              roomName,
              reJoin,
              uniquePlayerId,
              joinSimilar,
              prevUniquePlayerId,
              bigBlind
            })
            ErrorHandler.addBreadcrumb(`PokerTableMain::joinZoomGameRequest - onRoomJoined, roomName: ${roomName}, value:${value}`)
          }
        }
        ngeLobbyConnector.once('room_joined', onRoomJoined)
        ErrorHandler.addBreadcrumb(`PokerTableMain::joinZoomGameRequest - roomName: ${roomName}`)
        const value = yield ngeLobbyConnector.joinRoomRequest(roomName)
        ErrorHandler.addBreadcrumb(`PokerTableMain::joinZoomGameRequest - value: ${value}`)
      }
    } catch (error) {
      Logger.error(`PokerTableMain::joinZoomGameRequest - error: ${error}`, error)
      return { errorMessage: 'Error in Joining game' }
    }
  }),

  joinGameRequest: flow(function *(
    configId,
    buyInAmount: number,
    gameType: GAME_TYPE,
    bigblind?: number,
    miniGameType?: number,
    coinType?: number
  ) {
    const sfsConnector = yield self.rootStore.AuthStore.joinMainLobby()
    const result = yield sfsConnector.joinGameRequest({ configId, buyInAmount, gameType, bigblind, miniGameType, coinType })
    if (result.isSuccess && gameType === GAME_TYPE.All_IN_OR_FOLD) {
      self.rootStore.AppStateStore.updateAoFBuyInCount()
    } else {
      return result
    }
  }),

  getUserBalance: flow(function *() {
    const response: CashierBalanceResponse = yield self.rootStore.CashierStore.getCashierBalance()
    return response
  }),

  joinPrivateTable: flow(function *(inviteCode) {
    const sfsConnector = yield self.rootStore.AuthStore.joinMainLobby()
    const { table, error } = yield sfsConnector.joinPrivateTable(inviteCode)
    if (error?.errorCode) {
      return error
    }
    return table
  }),

  getPlayerNotes: flow(function *(userIds: number[], force: boolean = false) {
    const filteredUserIds = force
      ? userIds
      : userIds.filter((userId) => !self.playerNotes[userId] && userId !== self.rootStore.AuthStore.userId && userId !== 0)
    if (filteredUserIds.length) {
      const params = { userId: filteredUserIds }
      const response = yield Api.getPlayerNotes(params)
      const newPlayerNotes = response?.msg?.playerNotes
      if (newPlayerNotes) self.playerNotes = { ...self.playerNotes, ...newPlayerNotes }
    }
    userIds.forEach((userId) => {
      self.openTables.forEach((table: PokerTableType) =>
        table.c?.fireAnimationEvent('table-user-update-player-notes', { userId })
      )
    })
    return self.playerNotes
  }),
  updatePlayerNotes: flow(function *(userId: number = 0, note: string = '', color: string = '') {
    try {
      const data: any = { userId, note, color }
      const response = yield Api.putPlayerNotes(data)
      self.playerNotes[userId] = { note: response.msg.note, color: response.msg.color }
      const playerNote = {}
      playerNote[userId] = {
        userId,
        color: response.msg.color,
        message: response.msg.note
      }
      self.openTables.forEach((table: PokerTableType) => {
        table.c?.fireAnimationEvent('table-user-update-player-notes', { userId, userNotes: playerNote })
      })
      return { success: true }
    } catch (err) {
      return { success: false }
    }
  }),
  clearPlayerNotes: function () {
    self.playerNotes = {}
  }
})

export const PokerTableMainModel = types
  .model('OpenGameTable')
  .extend(withRootStore)
  .props(pokerTableMainProps)
  .volatile(pokerTableMainInstances)
  .views(pokerTableMainViews)
  .actions(pokerTableMainActions)
  .props(pokerTableModalProps)
  .actions(pokerTableSettingsActions)
  .actions(newServerTableMainActions)

export type PokerTableMain = Instance<typeof PokerTableMainModel>
