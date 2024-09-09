import { SHOTS_GAME_STATS_GAME_TYPE, ShotsGameStatsInterface, ShotsGameStatsUserData } from '@baazi-games/js-api-services/src/types'
import { config } from '@config'
import { ACTIVE_AVATAR, COIN_TYPE, CONNECT_STATUS, GAME_ID, GameVariantsCards, LOBBY_ID, SEAT_SHIFT_PROGRESS } from '@constants'
import { IAICMemberData, IAICMultipleMemberData } from '@models'

import { ErrorHandler, getPokerStatsKey, Logger, TableConnector, TOURNAMENT_STAGE } from '@services'
import { Device } from '@utils'
import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'
import { PokerModalUserInfoUtils } from '../../screens/poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.utils'
import { Environment } from '../environment'

import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'
import { StatsUsersInterface } from './index'
import { CurrentTheme } from './poker-table-view-new'

const pokerTableProps = {
  id: types.identifier,
  gameType: types.integer,
  roomId: types.integer,
  gameId: types.integer,
  tourneyId: types.integer,
  lobbyId: types.integer,
  serverId: types.integer,
  serverUrl: types.string,
  coinTypeId: types.optional(types.number, COIN_TYPE.CASH),
  numberOfSeats: types.number,
  tournamentId: types.optional(types.maybeNull(types.number), null)
}

const pokerTableInstances = () => ({
  connector: TableConnector
})

const pokerTableInitState = () => ({
  willDestroy: false,
  forceActive: false,

  connectStatus: CONNECT_STATUS.NONE,

  initialized: false,
  pointsReady: false,
  blocksReady: false,
  blocksVisible: false,
  hideBlocker: false,

  connected: false,

  replacingTableInitialized: false,
  isShiftingTable: false,
  newGameEngine: false,
  sitOutAmount: null,
  sitOutRefId: null,
  userKickedOut: false,
  isTableClosed: false,
  shiftSeatsProgress: SEAT_SHIFT_PROGRESS.DEFAULT,
  isTableExiting: false,
  isDetached: false,
  pingDisconnect: false,

  // Dummy NGE keys
  tourneyInfo: {},
  tourneyLobby: null
})

const pokerTableGameState = (self) => ({
  /** @param eventQueueManager: {EventQueueManager} */
  eventQueueManager: new EventQueueManager(self.roomId),

  /** @param isReplacingTable: {types.boolean} */
  isReplacingTable: false,

  /** @param userSeated: {types.boolean} */
  userSeated: false,

  /** @param userTabTimer: {types.boolean} */
  userTabTimer: false
})

const pokerTableLeaderboardState = () => ({
  lbCurrentRank: 0,
  lbWinnerData: null as LeaderboardEventDataType,
  leaderboardData: null as LeaderboardDataType
})

const pokerTableModelHooks = (self) => ({
  afterAttach: () => {
    self.initializeConnector()
  },

  beforeDetach: () => {
    ErrorHandler.addBreadcrumb(`TableStore::beforeDetach - roomId: ${self.serverUrl}|${self.roomId}`)
    self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
    self.c.removeAllListeners('error')
    self.c.removeAllListeners('failed')
    self.c.removeAllListeners('disconnect')
    self.c.removeAllListeners('reconnecting')
    self.c.removeAllListeners('connected')
    self.c.disconnect()

    self.isDetached = true
  },

  initializeConnector: () => {
    ErrorHandler.addBreadcrumb(`TableStore::initializeConnector - roomId: ${self.serverUrl}|${self.roomId}`)

    self.connector = Environment.getTableConnector(
      self.gameType,
      self.roomId,
      self.gameId,
      self.tourneyId,
      self.lobbyId,
      self.serverId,
      self.serverUrl
    )

    self.connector.on('connected', () => {
      ErrorHandler.addBreadcrumb(`TableStore::connected - roomId: ${self.serverUrl}|${self.roomId}`)
      if (isAlive(self)) {
        self.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
        self.setInitialized(false)
        self.setConnectStatus(CONNECT_STATUS.CONNECTED)
      }
    })

    self.connector.on('disconnect', (data) => {
      ErrorHandler.addBreadcrumb(`TableStore::disconnect - roomId: ${self.serverUrl}|${self.roomId}, data: ${data}`)
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
        self.setInitialized(false)
        if (self.connector?.isIOServerDisconnect(data)) {
          self.connect()
        }
      }
    })

    self.connector.on('reconnect_attempt', () => {
      ErrorHandler.addBreadcrumb(`TableStore::reconnect_attempt - roomId: ${self.serverUrl}|${self.roomId}`)
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.RECONNECTING)
      }
    })

    self.connector.on('reconnect_failed', () => {
      ErrorHandler.addBreadcrumb(`TableStore::reconnect_failed - roomId: ${self.serverUrl}|${self.roomId}`)
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.CANNOT_CONNECT)
      }
    })

    self.connector.on('error', (data) => {
      ErrorHandler.addBreadcrumb(`TableStore::error - roomId: ${self.serverUrl}|${self.roomId}, data: ${data}`)
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.ERROR)
        if (self.connector?.isInvalidNamespace(data)) {
          self.rootStore.PokerTables.removeTable(self)
        } else if (self.connector?.isInvalidSession(data)) {
          self.rootStore.AuthStore.authenticateOGE(false, false)
        }
      }
    })

    self.connector.on('connect_error', (data) => {
      ErrorHandler.addBreadcrumb(`TableStore::connect_error - roomId: ${self.serverUrl}|${self.roomId}, data: ${data}`)
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.ERROR)
        if (self.connector?.isInvalidNamespace(data)) {
          self.rootStore.PokerTables.removeTable(self)
        } else if (self.connector?.isInvalidSession(data)) {
          self.rootStore.AuthStore.authenticateOGE(false, false)
        }
      }
    })
  },

  connect: flow(function *() {
    try {
      yield self.connector.connect()
    } catch {}

    // Flags are set in socket handlers.
    // See error, connected, disconnect.
  }),

  initialize: flow(function *() {
    yield self.connector.init(self.isReplacingTable)
    self.setReplacingTable(false)
  }),

  getTourneyLobby: flow(function *() {
    // Empty function
  }),

  getDynamicLobbyData: flow(function *() {
    // Empty function
  }),

  getUserDynamicLobbyData: flow(function *() {
    // Empty function
  }),

  getGamePlayerStats: flow(function *(users: StatsUsersInterface[]) {
    ErrorHandler.addBreadcrumb(`TableStore::getGamePlayerStats - users: ${JSON.stringify(users)}`)
    try {
      const userIds = users.map((user) => user.userId)
      // if (self.isTourney) {
      //   PokerModalUserInfoUtils.getCareerStats(userIds)
      // }
      const statsPeriod = Number(self.rootStore.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.defaultPeriod || 7)
      const gameType: SHOTS_GAME_STATS_GAME_TYPE = PokerModalUserInfoUtils.getShotsGameType(self.isTourney, false, false)
      const myCareerStats: ShotsGameStatsUserData = yield self.rootStore.MyCareerStore.getShotsPokerGameStats(
        gameType,
        userIds,
        [self.gameId],
        statsPeriod
      )

      users.forEach((user) => {
        if (user.userId !== self.rootStore.AuthStore.userId) {
          const pokerStatsKey = getPokerStatsKey(gameType, user.userId, self.gameId, statsPeriod)
          const data: ShotsGameStatsInterface = myCareerStats?.[pokerStatsKey] || ({} as ShotsGameStatsInterface)
          const vpip = data?.vpip || ''
          self.c?.fireAnimationEvent('table-update-vpip', { seatId: user.seatId, userId: user.userId, vpip, timestamp: Date.now() })
        }
      })
    } catch (error) {
      Logger.error(`TableStore::getGamePlayerStats - error: ${error}`, error)
    }
  }),

  getGameAICStatus: flow(function *(users: StatsUsersInterface[], showPowerUpAnimation: boolean, powerUpAnimationEnded: boolean) {
    // Dummy Function
  }),

  replaceTable: flow(function *(roomId: number) {
    if (self.roomId !== roomId) {
      self.setReplacingTable(true)
      const exitTableIndex = self.rootStore.PokerTables.openTables.findIndex((table) => table.roomId === roomId)
      if (exitTableIndex >= 0) {
        const exitTable = self.rootStore.PokerTables.openTables[exitTableIndex]
        self.rootStore.PokerTables.exitTable(exitTable, false)
      }
      self.destroyConnector()
      self.roomId = roomId
      self.initializeConnector()
      yield self.connect()
    }
  }),

  reconnectTable: flow(function *() {
    self.setInitialized(false)
    self.connectStatus = -1
    self.destroyConnector()
    self.initializeConnector()
    yield self.connect()
  }),

  exit: (): void => {
    // Tell server player is leaving, but only
    // if player is sitting at the game table.
    // if (self.userSeated || self.userInGame) {
    // Note that table quit request is returning a corrupt JSON,
    // so we need to wrap this into a try/catch. Issue has been
    // reported to the backend team.
    try {
      self.c.quit()
    } catch (err) {
      Logger.log(`PokerTableView - exit - Error: ${err}`)
    }
  },

  destroy: (): void => {
    delete self.connector
    destroy(self)
  },

  destroyConnector: (): void => {
    self.c.removeAllListeners('error')
    self.c.removeAllListeners('failed')
    self.c.removeAllListeners('disconnect')
    self.c.removeAllListeners('reconnecting')
    self.c.removeAllListeners('connected')
    self.c.destroy()
  }
})

const pokerTableSetActions = (self) => ({
  setConnectStatus: (value: number) => {
    if (self.connectStatus !== value) self.connectStatus = value
    self.setConnected(value === CONNECT_STATUS.CONNECTED)
  },

  setInitialized: (value: boolean) => {
    if (self.initialized !== value) self.initialized = value
  },

  setPointsReady: (value: boolean) => {
    if (self.pointsReady !== value) self.pointsReady = value
  },

  setBlocksReady: (value: boolean) => {
    if (self.blocksReady !== value) self.blocksReady = value
  },

  setBlocksVisible: (value: boolean) => {
    if (self.blocksVisible !== value) self.blocksVisible = value
  },

  setHideBlocker: (value: boolean) => {
    if (self.hideBlocker !== value) self.hideBlocker = value
  },

  setWillDestroy: (value: boolean) => {
    if (value !== self.willDestroy) self.willDestroy = value
  },

  setForceActive: (value: boolean) => {
    if (value !== self.forceActive) self.forceActive = value
  },

  setReplacingTable: (value: boolean) => {
    if (value !== self.isReplacingTable) self.isReplacingTable = value
  },

  setUserSeated(value: boolean) {
    if (value !== self.userSeated) self.userSeated = value
  },

  setUserAvatar(avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) {
    self.eventQueueManager.emit('model', 'table-set-user-avatar', { avatarId, activeAvatar, avatarExternalImage })
  },

  setConnected(value: boolean) {
    if (value !== self.connected) self.connected = value
  },

  setTableTabTimer(value: boolean) {
    self.userTabTimer = value
  },

  setTableClosed(value: boolean) {
    if (value !== self.isTableClosed) self.isTableClosed = value
  },

  setTableExiting(value: boolean) {
    if (value !== self.isTableExiting) self.isTableExiting = value
  },

  setPingDisconnect(value: boolean) {
    if (value !== self.pingDisconnect) self.pingDisconnect = value
  }
})

const pokerTableEventActions = (self) => ({
  setShiftSeats: (value: number) => {
    self.shiftSeatsProgress = value
  },

  closeTableBuyIn() {
    const timestamp = null
    self.eventQueueManager.emit('model', 'table-buy-in-hide', { timestamp })
  },

  unReserveSeat(seatId: number) {
    const unReserveSeatState = {
      seatId: Number(seatId),
      status: 'none',
      timestamp: Date.now()
    }
    self.eventQueueManager.emit('model', 'table-player-status', unReserveSeatState)
  },

  async reJoinTable() {},

  async joinSimilarTable() {},

  quitLobby(seatId) {
    self.c.leaveSeat(seatId)
  }
})

const pokerTableViews = (self) => ({
  get tableIndex() {
    return self.rootStore.PokerTables?.openTables?.findIndex((table) => table.roomId === self.roomId)
  },

  get isAnimationShiftSeats(): boolean {
    return self.shiftSeatsProgress === SEAT_SHIFT_PROGRESS.IN_PROGRESS
  },

  get isAnimationShiftSeatsFinished(): boolean {
    return self.shiftSeatsProgress === SEAT_SHIFT_PROGRESS.COMPLETED
  },

  get c(): TableConnector {
    return self.connector
  },

  get isReconnecting(): boolean {
    return [CONNECT_STATUS.RECONNECTING, CONNECT_STATUS.DISCONNECT, CONNECT_STATUS.ERROR].includes(self.connectStatus)
  },

  get isCannotConnect(): boolean {
    return self.connectStatus === CONNECT_STATUS.CANNOT_CONNECT
  },

  get isAlive(): boolean {
    return isAlive(self) && !self.isDetached
  },

  // get connected() {
  //   return self.connectStatus === CONNECT_STATUS.CONNECTED
  // },

  get isReady(): boolean {
    return isAlive(self) && self.connected && self.initialized && self.pointsReady && self.hideBlocker
  },

  get isActive(): boolean {
    return (
      isAlive(self) &&
      self.rootStore.PokerTables.isFocused && // If we want to force game table to be active, this flag takes over
      (self.forceActive ||
        // Otherwise, we only have one active table, which deactivates when PokerTableMain blurs
        self.rootStore.PokerTables.activeTable === self)
    )
  },

  get isAudible(): boolean {
    return (
      isAlive(self) &&
      config.ENABLE_AUDIO && // Sound not play any sounds if config is disabled
      self.rootStore.PokerTables.isReady && // Sound not play any sounds if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not play sounds if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY play sounds for an active table
      self.rootStore.PokerTables.isSoundSelected
    ) // Should ONLY play sounds if sound is selected in settings modal
  },

  get isSoundAllowed(): boolean {
    return isAlive(self) &&
      self.rootStore.PokerTables.isSoundSelected // Should ONLY play sounds if sound is selected in settings modal
  },

  get canVibrate(): boolean {
    return (
      isAlive(self) &&
      self.rootStore.PokerTables.isReady && // Sound not vibrate if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not vibrate if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY vibrate for an active table
      self.rootStore.PokerTables.isVibrationSelected
    ) // Should ONLY vibrate if vibration is selected in settings modal
  },

  get isVibrationAllowed(): boolean {
    return isAlive(self) &&
      self.rootStore.PokerTables.isVibrationSelected // Should ONLY vibrate if vibration is selected in settings modal
  },

  get numberOfCards() {
    return GameVariantsCards[self.gameId]
  },

  get isPracticeTable() {
    return self.coinTypeId === COIN_TYPE.PRACTICE
  },

  get isTourney() {
    return ![LOBBY_ID.RING_GAME, LOBBY_ID.ZOOM_GAME, LOBBY_ID.ALL_IN_OR_FOLD].includes(self.lobbyId)
  },

  get isZoom() {
    return LOBBY_ID.ZOOM_GAME === self.lobbyId
  },

  get isPrivateTable() {
    return self.lobbyId === LOBBY_ID.PRIVATE_TABLE
  },

  get isOFC() {
    return self.lobbyId === LOBBY_ID.OPEN_FACE
  },

  get isTableAllInFold() {
    return self.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
  },

  get isTutorial() {
    return LOBBY_ID.TUTORIAL === self.lobbyId
  },

  get isSuperHoldem() {
    return self.gameId === GAME_ID.SUPER_HOLD_EM
  },

  get isPLO() {
    return [GAME_ID.PLO_4, GAME_ID.PLO_5, GAME_ID.PLO_6].includes(self.gameId)
  },

  get isStackBB(): boolean {
    const pokerTables = self.rootStore?.PokerTables
    return (
      (pokerTables?.isBBTourneySelected && self.isTourney) ||
      (pokerTables?.isBBCashGameSelected && !self.isTourney)
    )
  },
  get isLeaderboardEnabled() {
    return Device.isFull && !self.isTourney && !self.isTableClosed && !self.isTutorial && !self.isPracticeTable && !self.isPrivateTable
  },

  get currentTheme(): CurrentTheme {
    const { backgroundType, backCardType, frontCardType } = self.rootStore.PokerTables.pokerTableSettings.currentTheme
    return { deskType: backgroundType, backgroundType, backCardType, frontCardType }
  },

  get tableLbConfig() {
    const config = {
      lbRankDelta: 3,
      tableMessageEnabled: false,
      tableMessageInterval: 60000,
      tableNudgeEnabled: false,
      tableNudgeInterval: 60000,
      ceilCoins: false
    }
    if (self.rootStore.AppStaticConfigStore.leaderboardConfig?.tableMessageConfig && self.c.gameState?.gameBigBlind) {
      const blindsKey = Object.keys(self.rootStore.AppStaticConfigStore.leaderboardConfig.tableMessageConfig).find((key) =>
        key.includes(`_${self.c.gameState?.gameBigBlind}_`)
      )
      if (blindsKey) {
        const lbConfig = self.rootStore.AppStaticConfigStore.leaderboardConfig.tableMessageConfig[blindsKey]
        config.lbRankDelta = lbConfig.lbRankDelta ?? config.lbRankDelta
        config.tableMessageEnabled = lbConfig.tableMessageEnabled ?? config.tableMessageEnabled
        config.tableMessageInterval = lbConfig.tableMessageInterval ?? config.tableMessageInterval
        config.tableNudgeEnabled = lbConfig.tableNudgeEnabled ?? config.tableNudgeEnabled
        config.tableNudgeInterval = lbConfig.tableNudgeInterval ?? config.tableNudgeInterval
        config.ceilCoins = lbConfig.ceilCoins ?? config.ceilCoins
      }
    }
    return config
  },

  get currentStage(): TOURNAMENT_STAGE {
    return TOURNAMENT_STAGE.UNKNOWN
  },

  get tableTournamentRankConfig() {
    return {
      tableNudgeEnabled: false,
      tableNudgeInterval: 60000,
      rankChangeInterval: 2
    }
  }

})

const pokerTableLeaderboardActions = (self) => ({
  setLbCurrentRank: (value: number) => {
    self.lbCurrentRank = value
  },

  setLbWinnerData: (value: LeaderboardEventDataType) => {
    self.lbWinnerData = value
  },

  setLeaderboardData: (value: LeaderboardDataType) => {
    self.leaderboardData = value
  }
})

export const PokerTableViewModel = types
  .model('PokerTableView')
  .extend(withRootStore)
  .props(pokerTableProps)
  .volatile(pokerTableInstances)
  .volatile(pokerTableInitState)
  .volatile(pokerTableGameState)
  .volatile(pokerTableLeaderboardState)
  .actions(pokerTableModelHooks)
  .actions(pokerTableSetActions)
  .actions(pokerTableEventActions)
  .actions(pokerTableLeaderboardActions)
  .views(pokerTableViews)

export type PokerTableView = Instance<typeof PokerTableViewModel>
