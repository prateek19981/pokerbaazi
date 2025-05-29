import { Instance, detach, flow, isAlive, types } from 'mobx-state-tree'

import { AppHaptics, GameLobbyUtils } from '@utils'
import { ACTIVE_AVATAR, GAME_TYPE, LOBBY_ID, MAX_OPEN_TABLES, SNACKBAR_STATUS, SnackbarDuration, ToasterPriority } from '@constants'
import { Logger, Api, roomManager, ErrorHandler, SfsConnector } from '@services'
import { Environment } from '../environment'

import { withRootStore } from '../extensions/with-root-store'
import { PokerTableView, PokerTableViewModel } from '../poker-tables/poker-table-view'
import { PokerTableViewNew, PokerTableViewNewModel } from './poker-table-view-new'
import { PokerTableViewTutorialModel } from './poker-table-view-tutorial'
import { SnackbarData } from '../toaster'
import { PokerTableModelOFC, PokerTableViewOFC } from './poker-table-view-ofc'
import { AllDecks, DeckType } from '@assets'

type BackgroundType = 'classic' | 'modern' | 'futuristic' | 'retro' | 'theme5' | 'theme6'

interface PokerTableThemesType {
  backgroundType: BackgroundType
  backCardType: DeckType
  frontCardType: DeckType
}

interface PokerTableChatOptionsType {
  muteSpectator: boolean
  hideChatBubble: boolean
  muteAll: boolean
}

export interface CashierBalanceResponse {
  balance: number | undefined
  practiceBalance: number | undefined
}

export type PokerTableType = PokerTableViewNew | PokerTableView

export enum BASIC_SETTINGS_OPTIONS {
  SHOW_HAND_STRENGTH = 'showHandStrength',
  SHOW_STACK_IN_BB_CASH = 'showStackInBBCash',
  SHOW_STACK_IN_BB_TOURNEY = 'showStackInBBTourney',
  AUTO_MUCK = 'autoMuck',
  SOUNDS = 'sounds',
  EMOJI_SOUNDS = 'emojiSounds',
  DEALER_VOICE = 'dealerVoice',
  VIBRATION = 'vibration',
  RUN_IT_MULTIPLE_TIMES = 'runItMultipleTimes',
  SORT_BY_SUIT = 'sortBySuit',
  SORT_BY_RANK = 'sortByRank',
  EV_CHOP = 'isEvChop'
}

export const tableBasicSettings = {
  [BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH]: true,
  [BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH]: false,
  [BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY]: false,
  [BASIC_SETTINGS_OPTIONS.AUTO_MUCK]: false,
  [BASIC_SETTINGS_OPTIONS.SOUNDS]: true,
  [BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS]: true,
  [BASIC_SETTINGS_OPTIONS.DEALER_VOICE]: true,
  [BASIC_SETTINGS_OPTIONS.VIBRATION]: true,
  [BASIC_SETTINGS_OPTIONS.RUN_IT_MULTIPLE_TIMES]: true,
  [BASIC_SETTINGS_OPTIONS.EV_CHOP]: false,
  [BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT]: false,
  [BASIC_SETTINGS_OPTIONS.SORT_BY_RANK]: false
}

export enum BUY_IN_SETTINGS_OPTIONS {
  DEFAULT_BUY_IN = 'defaultBuyInEnabled',
  DEFAULT_BUY_IN_PERCENT = 'defaultBuyInPct',
  AUTO_TOP_UP = 'autoTopUpEnabled',
  AUTO_TOP_UP_PERCENTAGE = 'autoTopUpValue',
  AUTO_TOP_UP_THRESHOLD_PERCENTAGE = 'autoTopUpStakeThreshold'
}

export const tableBuyInSettings = {
  [BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN]: false,
  [BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT]: 100,
  [BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP]: false,
  [BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE]: 100,
  [BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]: 100
}

export enum BETTING_SETTINGS_OPTIONS {
  PRE_FLOP_FIRST = 'preFlopFirst',
  PRE_FLOP_SECOND = 'preFlopSecond',
  PRE_FLOP_THIRD = 'preFlopThird',
  BETTING_FIRST = 'bettingFirst',
  BETTING_FIRST_NUMERATOR = 'bettingFirstNumerator',
  BETTING_FIRST_DENOMINATOR = 'bettingFirstDenominator',
  BETTING_SECOND = 'bettingSecond',
  BETTING_SECOND_NUMERATOR = 'bettingSecondNumerator',
  BETTING_SECOND_DENOMINATOR = 'bettingSecondDenominator',
  BETTING_THIRD = 'bettingThird',
  BETTING_THIRD_NUMERATOR = 'bettingThirdNumerator',
  BETTING_THIRD_DENOMINATOR = 'bettingThirdDenominator'
}

export const tableBettingSettings = {
  [BETTING_SETTINGS_OPTIONS.PRE_FLOP_FIRST]: 2,
  [BETTING_SETTINGS_OPTIONS.PRE_FLOP_SECOND]: 3,
  [BETTING_SETTINGS_OPTIONS.PRE_FLOP_THIRD]: 4,

  [BETTING_SETTINGS_OPTIONS.BETTING_FIRST_NUMERATOR]: 1,
  [BETTING_SETTINGS_OPTIONS.BETTING_FIRST_DENOMINATOR]: 2,
  [BETTING_SETTINGS_OPTIONS.BETTING_SECOND_NUMERATOR]: 3,
  [BETTING_SETTINGS_OPTIONS.BETTING_SECOND_DENOMINATOR]: 4,
  [BETTING_SETTINGS_OPTIONS.BETTING_THIRD_NUMERATOR]: 1,
  [BETTING_SETTINGS_OPTIONS.BETTING_THIRD_DENOMINATOR]: 1
}

export enum THEME_SETTINGS_OPTIONS {
  BACKGROUND_TYPE = 'backgroundType',
  BACK_CARD_TYPE = 'backCardType',
  FRONT_CARD_TYPE = 'frontCardType',
}

export const themeSettings: PokerTableThemesType = {
  [THEME_SETTINGS_OPTIONS.BACKGROUND_TYPE]: 'classic',
  [THEME_SETTINGS_OPTIONS.BACK_CARD_TYPE]: 'classic',
  [THEME_SETTINGS_OPTIONS.FRONT_CARD_TYPE]: 'classic'
}

export const themeSettingsOfc: PokerTableThemesType = {
  [THEME_SETTINGS_OPTIONS.BACKGROUND_TYPE]: 'classic',
  [THEME_SETTINGS_OPTIONS.BACK_CARD_TYPE]: 'fourColor',
  [THEME_SETTINGS_OPTIONS.FRONT_CARD_TYPE]: 'fourColor'
}

export enum CHAT_SETTINGS_OPTIONS {
  MUTE_SPECTATOR = 'muteSpectator',
  HIDE_CHAT_BUBBLE = 'hideChatBubble',
  MUTE_ALL = 'muteAll',
}

export const chatSettings = {
  [CHAT_SETTINGS_OPTIONS.MUTE_SPECTATOR]: false,
  [CHAT_SETTINGS_OPTIONS.HIDE_CHAT_BUBBLE]: false,
  [CHAT_SETTINGS_OPTIONS.MUTE_ALL]: false
}

const RecentlyPlayedCashGamesModel = types.model({
  gameType: types.number,
  smallBlind: types.optional(types.number, 0),
  bigBlind: types.optional(types.number, 0),
  lobbyId: types.number
})

export const DeckTypeEnum = types.enumeration('DeckType', AllDecks)

const TableThemeModel = types.model({
  backgroundType: 'classic',
  backCardType: DeckTypeEnum,
  frontCardType: DeckTypeEnum
})

const PokerTableSettingsModel = types.model({
  tableBasicSettings: types.frozen(tableBasicSettings),
  tableBuyInSettings: types.frozen(tableBuyInSettings),
  tableBettingSettings: types.frozen(tableBettingSettings),

  tableThemeSettings: types.optional(TableThemeModel, themeSettings),
  tableThemeOfcSettings: types.optional(TableThemeModel, themeSettingsOfc),
  chatSettings: types.frozen<PokerTableChatOptionsType>(chatSettings)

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

const pokerTableMainActions = (self) => ({
  fetchAutoOpenTables: flow(function* () {
    try {
      ErrorHandler.addBreadcrumb('PokerTableMain::fetchAutoOpenTables')
      yield Environment.lobbyConnector?.getUserOpenTableList(1)
    } catch (error) {
      Logger.error(`PokerTableMain::fetchAutoOpenTables - error: ${error}`, error)
    }
  }),

  fetchAutoOpenOFCTables: flow(function* (): Generator<PromiseLike<{ success: boolean }> | void, void> {
    try {
      ErrorHandler.addBreadcrumb('PokerTableMain::fetchAutoOpenOFCTables')
      yield Environment.lobbyConnectorOFC?.getUserOpenTableList(1)
    } catch (error) {
      Logger.error(`PokerTableMain::fetchAutoOpenOFCTables - error: ${error}`, error)
    }
  }),

  joinZoomLobbies: flow(function* (userJoinedLobbies: string[]) {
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

  getUserJoinedRooms: flow(function* (reconnectSwitchTables: boolean = false, retryCount: number = 0) {
    try {
      ErrorHandler.addBreadcrumb(`PokerTableMain::getUserJoinedRooms - userJoinedLobbies: ${reconnectSwitchTables}, retryCount:${retryCount}`)
      const response = yield Api.getUserJoinedRooms()
      const { uniqueLobbyNames, userJoinedLobbies, userJoinedTables } = response.msg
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
        ErrorHandler.addBreadcrumb(
          `PokerTableMain::getUserJoinedRooms - retryCount: ${retryCount}, reconnectSwitchTables: ${reconnectSwitchTables}, error: ${error}`
        )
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
        const sameTable = self.openTables.find((table: PokerTableType) => table.roomId === tableInfo.roomId || table.id === tableInfo.id)
        if (sameTable) return sameTable

        // Check if new table instance can be created
        if (!self.canJoinTables) return null
        // Create new table instance

        let table: PokerTableType
        if (tableInfo.showTutorial) {
          table = PokerTableViewTutorialModel.create(tableInfo)
        } else if (tableInfo.lobbyId === LOBBY_ID.OPEN_FACE) {
          table = PokerTableModelOFC.create(tableInfo)
        } else {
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

  joinTable: flow(function* () {
    if (!self.canJoinTables) return null
    if (!self.activeTable) return null
    const lobbyConnector = self.activeTable.isOFC ? Environment.lobbyConnectorOFC : Environment.lobbyConnector
    const tableInfo = yield lobbyConnector?.getSimilarTable(self.activeTable)
    if (tableInfo?.success && !tableInfo?.data) return null // Sometimes getSimilarTable returns null
    const sameTable = self.openTables.find(
      (table: PokerTableType) => table.roomId === tableInfo.data.roomId || table.id === tableInfo.data.id
    )
    if (sameTable) return null

    if (tableInfo?.success && tableInfo?.data) {
      let table: PokerTableView | PokerTableViewOFC

      if (tableInfo.data.lobbyId === LOBBY_ID.OPEN_FACE) {
        table = PokerTableModelOFC.create(tableInfo.data)
      } else {
        table = PokerTableViewModel.create(tableInfo.data)
      }

      self.openTables.push(table)
      return table
    }

    return null
  }),

  exitTable: (openTable?: PokerTableType, quitTable = true): void => {
    if (!openTable) openTable = self.activeTable
    self.setActiveTable(self.getNextActiveTable(openTable))
    if (openTable && isAlive(openTable)) {
      if (quitTable) openTable.exit()
      openTable.setWillDestroy(true)
      detach(openTable)
    }
  },

  removeTable: function (openTable: PokerTableType | null): void {
    if (openTable) {
      // Logger.error('Removing Table : ' + JSON.stringify(openTable))
      self.setActiveTable(self.getNextActiveTable(openTable))
      isAlive(openTable) && detach(openTable)
    }
  },

  clearNotReadyTables: function (): void {
    self.openTables.forEach((table: PokerTableType) => {
      if (!table.isReady) self.removeTable(table)
    })
  },

  exitAllTables: (quitTable = false): void => {
    if (self.openTables.length) {
      self.setActiveTable(null)
      if (quitTable) {
        self.openTables.map((table: PokerTableType) => table.exit())
      }
      self.openTables.forEach((table: PokerTableType) => isAlive(table) && detach(table))
      self.openTables.forEach((table: PokerTableType) => table.setWillDestroy(true))
    }
  },

  getNextActiveTable: (currentlyActiveTable: PokerTableType): PokerTableType | null => {
    if (self.openTables.length === 1) {
      return null
    }

    const oldActiveTableIndex = self.openTables.findIndex((table: PokerTableType) => table === currentlyActiveTable)
    // Flash table can auto exit, so exiting table might not be an active table
    if (self.openTables[oldActiveTableIndex] !== self.activeTable) {
      return self.activeTable
    }
    const newActiveTableIndex = oldActiveTableIndex + 1 === self.openTables.length ? oldActiveTableIndex - 1 : oldActiveTableIndex + 1
    return self.openTables[newActiveTableIndex] ?? null
  },

  setActiveTable: (table: PokerTableType): void => {
    if (self.activeTable !== table) {
      self.activeTable = table || undefined
      self.openTables.forEach((table: PokerTableType) => table.setForceActive(false))
    }
  },

  setFocused: (value: boolean): void => {
    if (self.isFocused !== value) self.isFocused = value
  },

  setJoinSimilarInProgress: (value: boolean): void => {
    if (self.isJoinSimilarInProgress !== value) self.isJoinSimilarInProgress = value
  },

  setOpenTablesInProgress: (value: boolean): void => {
    if (self.openTablesInProgress !== value) self.openTablesInProgress = value
  },

  setShowTutorialErrorMessage: (value: boolean): void => {
    if (self.showTutorialErrorMessage !== value) self.showTutorialErrorMessage = value
  },

  reconnectTables: (): void => {
    self.openTables.forEach((table: PokerTableType) => !table.newGameEngine && !table.isOFC && table.reconnectTable())
  },

  reconnectTablesOFC: (): void => {
    self.openTables.forEach((table: PokerTableType) => !table.newGameEngine && table.isOFC && table.reconnectTable())
  },

  disconnectTables: (): void => {
    self.openTables.forEach((table: PokerTableType) => !table.newGameEngine && !table.isOFC && table.setConnectStatus(-1))
  },

  disconnectTablesOFC: (): void => {
    self.openTables.forEach((table: PokerTableType) => !table.newGameEngine && table.isOFC && table.setConnectStatus(-1))
  },

  setScreenBlockerVisible: (value: boolean): void => {
    if (self.screenBlockerVisible !== value) self.screenBlockerVisible = value
  }
})

const pokerTableMainViews = (self) => ({
  // IMPORTANT: Reactive updates DOESN'T COUNT VALUES!
  // This means that under the hood MobX will invalidate reactive state
  // everytime hideBlocker of any table changes. Even though resulting
  // value is still the same. For example, if we have 3 tables loading:
  // - false, false, false => false (initial reactive state)
  // - false, true, false => false (invalidate state)
  // - true, true, false => false (invalidate state)
  // - true, true, true => false (invalidate state + reactive update isReady)
  //
  get openTablesRoomIds(): string[] {
    return self.openTables.map((table: PokerTableType) => table.roomId)
  },

  get openTablesConfigIds(): PokerTableType[] {
    return self.openTables?.filter((table: PokerTableType) => table.blocksReady).map((table: PokerTableType) => table?.configId || table?.roomId || -1) || []
  },

  get isReady(): boolean {
    if (!self.openTables.length) return false
    return !self.openTables.find((table: PokerTableType) => !table.isReady)
  },

  get blocksReady(): boolean {
    let result = !!self.openTables.length
    self.openTables.forEach((table: PokerTableType) => {
      result = result && table.blocksReady
    })
    return result
  },

  get isReconnecting(): boolean {
    let result = false
    self.openTables.forEach((table: any) => {
      result = result || table.isReconnecting
    })
    return result
  },

  get isInitialized(): boolean {
    return self.openTables.every((table: PokerTableType) => table.initialized)
  },

  get isSwitchTableReconnecting(): boolean {
    let result = false
    self.openTables.filter((table: PokerTableViewNew) => table.lobbyId === LOBBY_ID.ZOOM_GAME).forEach((table: PokerTableViewNew) => {
      result = result || table.isReconnecting
    })
    return result
  },

  get isCannotConnect(): boolean {
    let result = false
    self.openTables.forEach((table: PokerTableType) => {
      result = result || table.isCannotConnect
    })
    return result
  },

  get isReplacingTable(): boolean {
    let result = false
    self.openTables.forEach((table: PokerTableType) => {
      result = result || table.isReplacingTable
    })
    return result
  },

  get isJoiningSimilarTable(): boolean {
    let result = false
    self.openTables.forEach((table: PokerTableType) => {
      result = result || table.isJoiningSimilarTable
    })
    return result
  },

  get canJoinTables(): boolean {
    return self.openTables.length < MAX_OPEN_TABLES
  },

  get isBBTourneySelected(): boolean {
    return self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY]
  },

  get isBBCashGameSelected(): boolean {
    return self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH]
  },

  get isSoundSelected(): boolean {
    return self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SOUNDS]
  },

  get isEmojiSoundSelected(): boolean {
    return self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS]
  },

  get isDealerVoiceSelected(): boolean {
    return self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.DEALER_VOICE]
  },

  get isShowHandStrengthSelected(): boolean {
    return self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH]
  },

  get isVibrationSelected(): boolean {
    return self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.VIBRATION]
  },

  get isSpectatorChatMuted(): boolean {
    return self.pokerTableSettings.chatSettings?.muteSpectator
  },

  get isChatBubbleHidden(): boolean {
    return self.pokerTableSettings.chatSettings?.hideChatBubble
  },

  get isChatMuteAll(): boolean {
    return self.pokerTableSettings.chatSettings?.muteAll
  },

  get isTutorialActive(): boolean {
    return !!self.openTables.find((table: PokerTableView) => table.isTutorial)
  },

  get isLeaderboardTableOpen(): boolean {
    return !!self.openTables.find((table: PokerTableView) => table.isLeaderboardEnabled)
  },

  get isOFCTableOpen(): boolean {
    return !!self.openTables.find((table: PokerTableView) => table.lobbyId === LOBBY_ID.OPEN_FACE)
  },

  get isScreenBlockerVisible(): boolean {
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
  preflopExtraTimerInfoCount: types.optional(types.number, 0)
}

const pokerTableSettingsActions = (self) => ({

  setSettingsData: (data: ObjectType): void => {

    const tableBasicSettings = { ...self.pokerTableSettings.tableBasicSettings }
    const tableBuyInSettings = { ...self.pokerTableSettings.tableBuyInSettings }

    if (data) {
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.AUTO_MUCK] = !!(data[BASIC_SETTINGS_OPTIONS.AUTO_MUCK] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.AUTO_MUCK])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH] = !!(data[BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.SORT_BY_RANK] = !!(data[BASIC_SETTINGS_OPTIONS.SORT_BY_RANK] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SORT_BY_RANK])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT] = !!(data[BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.EV_CHOP] = !!(data[BASIC_SETTINGS_OPTIONS.EV_CHOP] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.EV_CHOP])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.RUN_IT_MULTIPLE_TIMES] = !!(data.interactiveRit ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.RUN_IT_MULTIPLE_TIMES])

      tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH] = !!(data[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY] = !!(data[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.SOUNDS] = !!(data[BASIC_SETTINGS_OPTIONS.SOUNDS] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SOUNDS])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS] = !!(data[BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.DEALER_VOICE] = !!(data[BASIC_SETTINGS_OPTIONS.DEALER_VOICE] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.DEALER_VOICE])
      tableBasicSettings[BASIC_SETTINGS_OPTIONS.VIBRATION] = !!(data[BASIC_SETTINGS_OPTIONS.VIBRATION] ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.VIBRATION])

      tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN] = !!(data.isDefaultBuyinAllowed ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN])
      tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT] = data.defaultBuyInPercentage ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT]
      tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP] = !!(data.isAutoTopUpAllowed ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP])
      tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE] = data.autoTopUpStakeThreshold ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]
      tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE] = data.autoTopUpValue ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE]
    }

    self.pokerTableSettings.tableBasicSettings = tableBasicSettings
    self.pokerTableSettings.tableBuyInSettings = tableBuyInSettings

    self.pokerTableSettings.tableBettingSettings = data.tableBettingSettings ?? self.pokerTableSettings.tableBettingSettings
    self.pokerTableSettings.tableThemeSettings = data.tableThemeSettings ?? self.pokerTableSettings.tableThemeSettings
    self.pokerTableSettings.tableThemeOfcSettings = data.tableThemeOfcSettings ?? self.pokerTableSettings.tableThemeOfcSettings
    self.pokerTableSettings.chatSettings = data.chatSettings ?? self.pokerTableSettings.chatSettings

  },

  postUserSettingsOnFireStore: (params): void => {

    if (params) {
      const fsSettingsPayload = {

        showStackInBBCash: params[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH],
        showStackInBBTourney: params[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY],
        sounds: params[BASIC_SETTINGS_OPTIONS.SOUNDS] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SOUNDS],
        emojiSounds: params[BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.EMOJI_SOUNDS],
        dealerVoice: params[BASIC_SETTINGS_OPTIONS.DEALER_VOICE] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.DEALER_VOICE],
        vibration: params[BASIC_SETTINGS_OPTIONS.VIBRATION] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.VIBRATION],

        tableBettingSettings: params.tableBettingSettings ?? self.pokerTableSettings.tableBettingSettings,
        tableThemeSettings: params.tableThemeSettings ?? self.pokerTableSettings.tableThemeSettings,
        tableThemeOfcSettings: params.tableThemeOfcSettings ?? self.pokerTableSettings.tableThemeOfcSettings,
        chatSettings: params.chatSettings ?? self.pokerTableSettings.chatSettings
      }
      self.rootStore.AppStateStore.updateUserFireStoreData({ tableSettingsMobile: fsSettingsPayload })
    }
  },

  postUserSettings: flow(function* (params) {

    self.postUserSettingsOnFireStore(params)
    const settingsPayload = {
      userId: self.rootStore.AuthStore.userId,

      usernameUpdated: params.usernameUpdated ?? false,
      autoMuck: params[BASIC_SETTINGS_OPTIONS.AUTO_MUCK] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.AUTO_MUCK],
      showHandStrength: params[BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH],
      sortBySuit: params[BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT],
      sortByRank: params[BASIC_SETTINGS_OPTIONS.SORT_BY_RANK] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.SORT_BY_RANK],
      isEvChop: params[BASIC_SETTINGS_OPTIONS.EV_CHOP] ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.EV_CHOP],
      interactiveRit: params.runItMultipleTimes ?? self.pokerTableSettings.tableBasicSettings[BASIC_SETTINGS_OPTIONS.RUN_IT_MULTIPLE_TIMES],

      avatarId: Number(self.rootStore.UserStore.personalInformation.avatarImg),
      activeAvatar: self.rootStore.UserStore.personalInformation.activeAvatar,
      avatarExternalImage: self.rootStore.UserStore.personalInformation.avatarExternalImage,

      isDefaultBuyinAllowed: (params[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN] ?? self.pokerTableSettings.tableBasicSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN]) ? 1 : 0,
      defaultBuyInPercentage: params[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT] ?? self.pokerTableSettings.tableBasicSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT],
      isAutoTopUpAllowed: (params[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP] ?? self.pokerTableSettings.tableBasicSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP]) ? 1 : 0,
      autoTopUpStakeThreshold: params[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE] ?? self.pokerTableSettings.tableBasicSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE],
      autoTopUpValue: params[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE] ?? self.pokerTableSettings.tableBasicSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE]
    }

    Environment.lobbyConnector?.setTableSettings(settingsPayload)
    Environment.lobbyConnectorOFC?.setTableSettings(settingsPayload)
    yield self.rootStore.AuthStore.joinMainLobby()
    Environment.ngeMainLobbyConnector?.setTableSettings(settingsPayload)

    if (self.rootStore.ngeTourCommLobbyConnectors) {
      const connectedServers = Object.values(self.rootStore.ngeTourCommLobbyConnectors) as SfsConnector[]
      connectedServers.forEach((connector: SfsConnector) => {
        connector?.setTableSettings(settingsPayload)
      })
    }

  }),

  saveTableSettings: (tableSettings: TableSettingsType): void => {
    const { tableBasicSettings, tableBuyInSettings, tableBettingSettings } = tableSettings
    self.pokerTableSettings.tableBasicSettings = tableBasicSettings
    self.pokerTableSettings.tableBuyInSettings = tableBuyInSettings
    self.pokerTableSettings.tableBettingSettings = tableBettingSettings

    self.postUserSettings({ ...tableBasicSettings, ...tableBuyInSettings })

    if (tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH]) {
      self.openTables.forEach((table: PokerTableType) => table.c?.gameState?.handStrength && table.c?.fireAnimationEvent('table-player-hand-strength-meter-show', table.c?.gameState?.handStrength))
    } else {
      self.openTables.forEach((table: PokerTableType) => table.c?.fireAnimationEvent('table-player-hand-strength-meter-hide', null))
    }
  },

  setThemeSettings: (backgroundType: string, frontCardType: string, backCardType: string): void => {
    self.pokerTableSettings.tableThemeSettings = { backCardType, backgroundType, frontCardType }
    self.postUserSettingsOnFireStore({ tableThemeSettings: { backCardType, backgroundType, frontCardType } })
  },

  setOfcThemeSettings: (backgroundType: string, frontCardType: string, backCardType: string): void => {
    self.pokerTableSettings.tableThemeOfcSettings = { backCardType, backgroundType, frontCardType }
    self.postUserSettingsOnFireStore({ tableThemeOfcSettings: { backCardType, backgroundType, frontCardType } })
  },

  setChatSettings: (key: string): void => {
    const oldSettings = { ...self.pokerTableSettings.chatSettings }
    const oldValue = self.pokerTableSettings.chatSettings[key]
    self.pokerTableSettings.chatSettings = { ...oldSettings, [key]: !oldValue }
    self.postUserSettingsOnFireStore({ chatSettings: self.pokerTableSettings.chatSettings })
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

  showNewTagOnThrowable: (id: number): boolean => {
    const throwableConfig = self.rootStore.AppStaticConfigStore.throwableConfig
    return throwableConfig?.newTag?.includes(id) && (self.throwableUsed[`emojiId-${id}`] || 0) < throwableConfig.newTagCount
  },

  showNewTagOnEmoji: (id: number): boolean => {
    const emojiConfig = self.rootStore.AppStaticConfigStore.emojiConfig
    return emojiConfig?.newTag?.includes(id) && (self.emojiUsed[`emojiId-${id}`] || 0) < emojiConfig.newTagCount
  },

  showAicPremiumTagOnEmoji: (id: number) => self.rootStore.AppStaticConfigStore.emojiConfig?.aicPremium?.includes?.(id),

  showAicPremiumTagOnThrowable: (id: number) => self.rootStore.AppStaticConfigStore?.throwableConfig?.aicPremium?.includes?.(id),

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
  setOFCGamesRecentlyPlayedFrequency: (fantasyGroupId: number, pointValue: number, lobbyId = LOBBY_ID.OPEN_FACE): void => {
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
    if (!self.activeTable?.isStackBB) {
      self.rootStore.ToasterStore.showSnackbar(FORMAT_BALANCE_TOASTER_DATA, FORMAT_BALANCE_TOASTER_OPTIONS)
    }
    self.toggleStackInBB(self.activeTable?.isTourney)
  },

  toggleStackInBB: (isTourney: boolean): void => {
    try {
      const tableBasicSettings = { ...self.pokerTableSettings.tableBasicSettings }
      if (isTourney) {
        tableBasicSettings.showStackInBBTourney = !tableBasicSettings.showStackInBBTourney
      } else {
        tableBasicSettings.showStackInBBCash = !tableBasicSettings.showStackInBBCash
      }
      self.pokerTableSettings.tableBasicSettings = tableBasicSettings
    } catch (error) {
      Logger.log(`PokerTableMain::toggleStackInBB - isTourney: ${isTourney}, error: ${error}`)
    }
  },

  resetUserSettings: (): void => {
    self.pokerTableSettings.tableBasicSettings = { ...tableBasicSettings }
    self.pokerTableSettings.tableBuyInSettings = { ...tableBuyInSettings }
    self.pokerTableSettings.tableBettingSettings = { ...tableBettingSettings }

    self.pokerTableSettings.tableThemeSettings = { ...themeSettings }
    self.pokerTableSettings.tableThemeOfcSettings = { ...themeSettingsOfc }
    self.pokerTableSettings.chatSettings = { ...chatSettings }
  }

})

const newServerTableMainActions = (self) => ({
  setZoomLobby: function (name: string, address: string): void {
    self.zoomLobbyAddress = address
    self.zoomLobbyName = name
  },

  joinZoomLobbyServer: flow(function* (zoomLobbyAddress) {
    const ngeLobbyConnector = Environment.getSfsConnector(zoomLobbyAddress)
    self.rootStore.setNgeLobbyConnector(ngeLobbyConnector, zoomLobbyAddress)
    yield ngeLobbyConnector.makeConnectionToServer(
      self.rootStore.AuthStore.userNickname,
      yield self.rootStore.AuthStore.getFirebaseIdToken()
    )
    return ngeLobbyConnector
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
    const roomJoined = Environment.sfsConnectors[self.zoomLobbyAddress]?.sfs.getRoomByName(self.zoomLobbyName)
    if (roomJoined) {
      yield Environment.sfsConnectors[self.zoomLobbyAddress].leaveRoomRequest(self.zoomLobbyName)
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

  joinGameRequest: flow(function* (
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

  getUserBalance: flow(function* () {
    const response: CashierBalanceResponse = yield self.rootStore.CashierStore.getCashierBalance()
    return response
  }),

  joinPrivateTable: flow(function* (inviteCode) {
    const sfsConnector = yield self.rootStore.AuthStore.joinMainLobby()
    const { table, error } = yield sfsConnector.joinPrivateTable(inviteCode)
    if (error?.errorCode) {
      return error
    }
    return table
  }),

  getPlayerNotes: flow(function* (userIds: number[], force: boolean = false) {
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
  updatePlayerNotes: flow(function* (userId: number = 0, note: string = '', color: string = '') {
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
      Logger.error(`PokerTableMain::fetchAutoOpenTables - error: ${err}`, err)
      return { err, success: false }
    }
  }),

  clearPlayerNotes: (): void => {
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
