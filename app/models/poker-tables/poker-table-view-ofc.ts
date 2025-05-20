import { Reserved } from '@baazi-games/connector-services/connector-ws/methods/ofc/modals'
import { config } from '@config'
import { IAICMemberData, IAICMultipleMemberData } from '@models'
import { delay } from '@utils'
import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'

import { ErrorHandler, Logger, OFCConnector, OpenFaceEvents } from '@services'
import { CONNECT_STATUS, LOBBY_ID, SEAT_SHIFT_PROGRESS } from '@constants'
import { Environment } from '../environment'

import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'
import { StatsUsersInterface } from './index'

const pokerTableProps = {
  id: types.identifier,
  gameType: types.integer,
  roomId: types.integer,
  gameId: types.integer,
  tourneyId: types.integer,
  lobbyId: types.integer,
  serverId: types.integer,
  serverUrl: types.string,
  numberOfSeats: types.number
}

const pokerTableInstances = (): { connector: OFCConnector | null } => ({
  connector: null
})

const pokerTableInitState = () => ({
  willDestroy: false,
  forceActive: false,
  initialized: false,
  connectStatus: CONNECT_STATUS.NONE,
  blocksReady: false,
  blocksVisible: false,
  hideBlocker: false,
  pointsReady: false,
  connected: false,
  isDetached: false,
  isTableExiting: false,
  shiftSeatsProgress: SEAT_SHIFT_PROGRESS.DEFAULT,
  shouldShiftSeats: true,
  isFantasyHand: false,
  isTableClosed: false,
  pingDisconnect: false

})

const pokerTableGameState = (self) => ({

  /** @param eventQueueManager: {EventQueueManager} */
  eventQueueManager: new EventQueueManager(self.roomId),

  /** @param isReplacingTable: {types.boolean} */
  isReplacingTable: false,

  /** @param userSeated: {types.boolean} */
  userSeated: false,

  /** @param userTabTimer: {types.boolean} */
  userTabTimer: false,

  /** @param isJoiningSimilarTable: {types.boolean} */
  isJoiningSimilarTable: false,

  /** @param fantasyGroupId: {types.integer} */
  fantasyGroupId: 1,

  /** @param pointValue: {types.integer} */
  pointValue: 1,

  /** @param coinType: {types.integer} */
  coinType: 1

})

const pokerTableLeaderboardState = () => ({
  lbCurrentRank: 0,
  lbWinnerData: null,
  leaderboardData: null
})

const pokerTableModelHooks = (self) => ({
  afterAttach: (): void => {
    self.initializeConnector()
  },

  beforeDetach: (): void => {
    try {
      ErrorHandler.addBreadcrumb(`OFCTableStore::beforeDetach - roomId: ${self.serverUrl}|${self.roomId}`)
      self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
      if (self.connector) {
        self.connector.removeAllListeners('error')
        self.connector.removeAllListeners('failed')
        self.connector.removeAllListeners('disconnect')
        self.connector.removeAllListeners('reconnecting')
        self.connector.removeAllListeners('connected')
        self.connector.disconnect()
      }
      self.isDetached = true
    } catch (error) {
      Logger.error(`OFCTableStore::beforeDetach - roomId: ${self.serverUrl}|${self.roomId}, error: ${error}`, error)
    }
  },

  initializeConnector: (): void => {
    ErrorHandler.addBreadcrumb(`OFCTableStore::initializeConnector - roomId: ${self.serverUrl}|${self.roomId}`)
    self.connector = Environment.getOFCConnector(
      self.gameType,
      self.roomId,
      self.gameId,
      self.tourneyId,
      self.lobbyId,
      self.serverId,
      self.serverUrl
    )

    if (self.connector) {

      self.connector.on('connected', () => {
        ErrorHandler.addBreadcrumb(`OFCTableStore::connected - roomId: ${self.serverUrl}|${self.roomId}`)
        if (isAlive(self)) {
          self.eventQueueManager.emit('model', OpenFaceEvents.TableConnect, { timestamp: null })
          self.setPingDisconnect(false)
          self.setInitialized(false)
          self.setConnectStatus(CONNECT_STATUS.CONNECTED)
        }
      })

      self.connector.on('disconnect', (data) => {
        ErrorHandler.addBreadcrumb(`OFCTableStore::disconnect - roomId: ${self.serverUrl}|${self.roomId}, data: ${data}`)
        if (isAlive(self)) {
          self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
          self.setInitialized(false)
          if (self.c?.isIOServerDisconnect(data)) {
            self.connect()
          }
        }
      })

      self.connector.on('reconnect_attempt', () => {
        ErrorHandler.addBreadcrumb(`OFCTableStore::reconnect_attempt - roomId: ${self.serverUrl}|${self.roomId}`)
        if (isAlive(self)) {
          self.setConnectStatus(CONNECT_STATUS.RECONNECTING)
        }
      })

      self.connector.on('reconnect_failed', () => {
        ErrorHandler.addBreadcrumb(`OFCTableStore::reconnect_failed - roomId: ${self.serverUrl}|${self.roomId}`)
        if (isAlive(self)) {
          self.setConnectStatus(CONNECT_STATUS.CANNOT_CONNECT)
        }
      })

      self.connector.on('error', (data) => {
        ErrorHandler.addBreadcrumb(`OFCTableStore::error - roomId: ${self.serverUrl}|${self.roomId}, data: ${data}`)
        if (isAlive(self)) {
          self.setConnectStatus(CONNECT_STATUS.ERROR)
          if (self.c?.isInvalidNamespace(data)) {
            self.rootStore.PokerTables.removeTable(self)
          } else if (self.c?.isInvalidSession(data)) {
            self.rootStore.AuthStore.authenticateOGE(true, false)
          }
        }
      })

      self.connector.on('connect_error', (data) => {
        ErrorHandler.addBreadcrumb(`OFCTableStore::connect_error - roomId: ${self.serverUrl}|${self.roomId}, data: ${data}`)
        if (isAlive(self)) {
          self.setConnectStatus(CONNECT_STATUS.ERROR)
          if (self.c?.isInvalidNamespace(data)) {
            self.rootStore.PokerTables.removeTable(self)
          } else if (self.c?.isInvalidSession(data)) {
            self.rootStore.AuthStore.authenticateOGE(true, false)
          }
        }
      })

    }
  },

  connect: flow(function *() {
    ErrorHandler.addBreadcrumb(`OFCTableStore::connect - roomId: ${self.serverUrl}|${self.roomId}`)
    try {
      yield self.connector?.connect()
    } catch (error) {
      Logger.error(`OFCTableStore::connect - roomId: ${self.serverUrl}|${self.roomId}, error: ${error}`, error)
    }

    // Flags are set in socket handlers.
    // See error, connected, disconnect.
  }),

  initialize: flow(function *() {
    yield self.connector?.init(self.isReplacingTable, self.shouldShiftSeats)
    self.setReplacingTable(false)
    self.setShouldShiftSeats(true)
  }),

  getGamePlayerStats: flow(function *(users: StatsUsersInterface[]) {
    yield delay(10)
    ErrorHandler.addBreadcrumb(`OFCTableStore::getGamePlayerStats - users: ${JSON.stringify(users)}`)
    // Not Handled
  }),

  getGameAICStatus: flow(function *(users: StatsUsersInterface[], showPowerUpAnimation: boolean, powerUpAnimationEnded: boolean) {
    try {
      if (!users?.length) {
        return
      }
      Logger.log(`TableStore::getGameAICStatus - roomId: ${self.serverAddress}|${self.roomId}, users: ${JSON.stringify(users)}`)
      const userIds: number[] = users.map((user) => user.userId)

      if (!userIds.length) {
        return
      }

      const usersAICData: IAICMultipleMemberData | undefined = yield self.rootStore.AICStore.fetchUserAICData(userIds)
      if (!usersAICData) {
        return
      }

      users.forEach((user) => {
        const data: IAICMemberData = usersAICData?.[user.userId] || ({} as IAICMemberData)
        data.isOpponent = self.c?.gameState.userSeatId !== user?.seatId
        data.isTourney = self.isTourney
        const isPlayerAicMember = usersAICData?.[user.userId]?.aicActiveMember
          ? new Date(usersAICData?.[user.userId]?.membershipExpiryDate).getTime() > Date.now()
          : false
        const isPlayerPowerActive = usersAICData?.[user.userId]?.isPowerActive
          ? new Date(usersAICData?.[user.userId]?.powerUpEndTime).getTime() > Date.now()
          : false
        data.aicActiveMember = isPlayerAicMember
        data.isPowerActive = isPlayerPowerActive
        data.showPowerUpAnimation = showPowerUpAnimation
        data.powerUpAnimationEnded = powerUpAnimationEnded
        self.c?.fireAnimationEvent(OpenFaceEvents.AicUpdateLatestStatus, { seatId: user.seatId, userId: user?.userId, data, timestamp: Date.now() })
      })
    } catch (error) {
      Logger.error(`TableStore::getGameAICStatus - roomId: ${self.serverAddress}|${self.roomId}, error: ${error}`, error)
    }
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
    // if the player is sitting at the game table.
    // if (self.userSeated || self.userInGame)
    // Note that table quit request is returning a corrupt JSON,
    // so we need to wrap this into a try/catch. Issue has been
    // reported to the backend team.
    Logger.log(`OFCTableStore::exit - roomId: ${self.serverUrl}|${self.roomId}`)
    try {
      self.c.quit()
    } catch (error) {
      Logger.error(`OFCTableStore::exit - roomId: ${self.serverUrl}|${self.roomId}, error: ${error}`, error)
    }
    // }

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
  },

  quit(isExit = true, isExitNextHand = false): void {
    self.connector?.quit(isExit, isExitNextHand)
  },

  joinWaiting(add?: boolean): void {
    self.connector?.joinWaitingList(add)
  },

  joinSeat(seatId: number, buyInAmount: number): void {
    self.connector?.joinSeat(seatId, buyInAmount)
  },

  reserveSeat(seatId: number, reserve?: boolean): void {
    self.connector?.reserveSeat(seatId, reserve)
  },

  sitOut(seatId: number, sitOut?: boolean): void {
    self.connector?.sitOut(seatId, sitOut)
  },

  ready(seatId: number, isReady?: boolean): void {
    self.connector?.readyButton(seatId, isReady)
  },

  cardArrange(options: {
    cards: Array<{
      card: string
      swapCardValue: string
      from: { handType: number; position: number }
      to: { handType: number; position: number }
    }>
    resetRound?: boolean
    resetHand?: number
  }) {
    self.connector?.cardArrange(options.cards, options.resetRound, options.resetHand)
  },

  cardConfirm(options: { backhand: Array<string>; middlehand: Array<string>; fronthand: Array<string>; discard: Array<string> }): void {
    self.connector?.cardArrangeConfirm(options.backhand, options.middlehand, options.fronthand, options.discard)
  },

  serverPingListener: ({ pingDropped }: { pingDropped: boolean }) => {
    self.setPingDisconnect(pingDropped)
  }
})

const pokerTableSetActions = (self) => ({

  setConnectStatus: (value: number): void => {
    if (self.connectStatus !== value) self.connectStatus = value
    self.setConnected(value === CONNECT_STATUS.CONNECTED)
  },

  setInitialized: (value: boolean): void => {
    if (self.initialized !== value) self.initialized = value
  },

  setPointsReady: (value: boolean): void => {
    if (self.pointsReady !== value) self.pointsReady = value
  },

  setBlocksReady: (value: boolean): void => {
    if (self.blocksReady !== value) self.blocksReady = value
  },

  setBlocksVisible: (value: boolean): void => {
    if (self.blocksVisible !== value) self.blocksVisible = value
  },

  setHideBlocker: (value: boolean): void => {
    if (self.hideBlocker !== value) self.hideBlocker = value
  },

  setWillDestroy: (value: boolean): void => {
    if (value !== self.willDestroy) self.willDestroy = value
  },

  setForceActive: (value: boolean): void => {
    if (value !== self.forceActive) self.forceActive = value
  },

  setReplacingTable: (value: boolean): void => {
    if (value !== self.isReplacingTable) self.isReplacingTable = value
  },

  setUserSeated(value: boolean): void {
    if (value !== self.userSeated) self.userSeated = value
  },

  setUserAvatar(avatarId: number): void {
    self.eventQueueManager.emit('model', OpenFaceEvents.SetUserAvatar, avatarId)
  },

  setConnected(value: boolean): void {
    if (value !== self.connected) self.connected = value
  },

  setTableTabTimer(value: boolean): void {
    self.userTabTimer = value
  },

  setTableExiting(value: boolean): void {
    if (value !== self.isTableExiting) self.isTableExiting = value
  },

  setIsFantasyHand(value: boolean): void {
    if (value !== self.isFantasyHand) self.isFantasyHand = value
  },

  setTableClosed(value: boolean): void {
    if (value !== self.isTableClosed) self.isTableClosed = value
  },

  setPingDisconnect(value: boolean): void {
    if (value !== self.pingDisconnect) self.pingDisconnect = value
  }

})

const pokerTableEventActions = (self) => ({
  setShiftSeats: (value: number): void => {
    self.shiftSeatsProgress = value
  },

  setShouldShiftSeats: (value: boolean): void => {
    if (value !== self.shouldShiftSeats) {
      self.shouldShiftSeats = value
    }
  },

  closeTableBuyIn(): void {
    self.eventQueueManager.emit('model', OpenFaceEvents.OpenBuyInModal, { show: false })
  },

  unReserveSeat(seatId: number): void {
    const unReserveSeatState: Reserved = {
      seatId: Number(seatId),
      reserve: false
    }
    self.eventQueueManager.emit('model', OpenFaceEvents.Reserve, unReserveSeatState)
  },

  setFantasyGroupId(fantasyGroupId: number): void {
    if (self.fantasyGroupId !== fantasyGroupId) {
      self.fantasyGroupId = fantasyGroupId
    }
  },

  setPointValue(pointValue: number): void {
    if (self.pointValue !== pointValue) {
      self.pointValue = pointValue
    }
  },

  setCoinType(coinType: number): void {
    if (self.coinType !== coinType) {
      self.coinType = coinType
    }
  }
})

const pokerTableViews = (self) => ({
  get c(): OFCConnector { // Support for the old external interface
    return self.connector
  },

  get isReconnecting(): boolean {
    return self.connectStatus === CONNECT_STATUS.RECONNECTING || self.connectStatus === CONNECT_STATUS.DISCONNECT || self.connectStatus === CONNECT_STATUS.ERROR
  },

  get isCannotConnect(): boolean {
    return self.connectStatus === CONNECT_STATUS.CANNOT_CONNECT
  },

  get isAnimationShiftSeats(): boolean {
    return self.shiftSeatsProgress === SEAT_SHIFT_PROGRESS.IN_PROGRESS
  },

  get isAnimationShiftSeatsFinished(): boolean {
    return self.shiftSeatsProgress === SEAT_SHIFT_PROGRESS.COMPLETED
  },

  get tableIndex(): number {
    return self.rootStore.PokerTables?.openTables?.findIndex((table) => table.roomId === self.roomId)
  },

  // get connected() {
  //   return self.connectStatus === CONNECT_STATUS.CONNECTED
  // },

  get isReady(): boolean {
    return self.isTableClosed || (isAlive(self) && self.connected && self.initialized && self.pointsReady && self.hideBlocker)
  },

  get isAlive(): boolean {
    return isAlive(self) && !self.isDetached
  },

  get isActive(): boolean {
    return isAlive(self) && self.rootStore.PokerTables.isFocused && // If we want to force the game table to be active, this flag takes over
      (
        self.forceActive ||
        // Otherwise, we only have one active table, which deactivates when PokerTableMain blurs
        self.rootStore.PokerTables.activeTable === self
      )
  },

  get isAudible(): boolean {
    return isAlive(self) &&
      config.ENABLE_AUDIO && // Sound not play any sounds if config is disabled
      self.rootStore.PokerTables.isReady && // Sound not play any sounds if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not play sounds if we're not at PokerTableMain (e.g., on a lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY play sounds for an active table
      self.rootStore.PokerTables.isSoundSelected // Should ONLY play sounds if sound is selected in settings modal
  },

  get isEmojiAudible(): boolean {
    return (
      isAlive(self) &&
      config.ENABLE_AUDIO && // Sound not play any sounds if config is disabled
      self.rootStore.PokerTables.isReady && // Sound not play any sounds if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not play sounds if we're not at PokerTableMain (e.g., on a lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY play sounds for an active table
      self.rootStore.PokerTables.isEmojiSoundSelected
    ) // Should ONLY play emoji sounds if sound is selected in settings modal
  },

  get canVibrate(): boolean {
    return isAlive(self) &&
      self.rootStore.PokerTables.isReady && // Sound not vibrate if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not vibrate if we're not at PokerTableMain (e.g., on a lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY vibrate for an active table
      self.rootStore.PokerTables.isVibrationSelected // Should ONLY vibrate if vibration is selected in settings modal
  },

  get isEventQueueEnabled(): boolean {
    return self.rootStore.PokerTables.isEventQueueEnabled
  },

  get isOFC(): boolean {
    return self.lobbyId === LOBBY_ID.OPEN_FACE
  },

  get configId(): string {
    return self.roomId
  },

  get isLeaderboardEnabled(): boolean {
    return false
  },

  get tableLbConfig() {
    return {
      lbRankDelta: 3,
      tableMessageEnabled: false,
      tableMessageInterval: 60000,
      tableNudgeEnabled: false,
      tableNudgeInterval: 60000,
      ceilCoins: false
    }
  }

})

const pokerTableLeaderboardActions = (self) => ({

  setLbCurrentRank: (value: number): void => {
    self.lbCurrentRank = value
  },

  setLbWinnerData: (value: ObjectType | null): void => {
    self.lbWinnerData = value
  },

  setLeaderboardData: (value: ObjectType | null): void => {
    self.leaderboardData = value
  }

})

export const PokerTableModelOFC = types
  .model('PokerTableViewOFC')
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

export type PokerTableViewOFC = Instance<typeof PokerTableModelOFC>
