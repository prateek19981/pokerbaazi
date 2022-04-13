import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'
import { joinedZoomLobby, RoomHandler, SfsConnector, joinedRoom } from '@services'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'
import { Api } from '../../services/account-api/network/api'
import unset from 'lodash/unset'
import { useGameState } from '../../screens/poker-tables/poker-table-main/poker-table-main-state'
import { Logger } from '../../services/logger'

export enum CONNECT_STATUS {
  DISCONNECT = 0,
  RECONNECTING = 1,
  CANNOT_CONNECT = 2,
  CONNECTED = 3,
  ERROR = 4,
}

const CONNECTION_ERROR = {
  IO_SERVER_DISCONNECT: 'io server disconnect',
  INVALID_NAMESPACE: 'Invalid namespace',
}

enum TABLE_QUIT {
  DUE_TO_BUST_OUT = 1,
  DUE_TO_FOLD,
  DUE_TO_SHUFFLING,
  DUE_TO_PLAYER_REQUEST,
  DUE_TO_DISCONNECTION,
  DUE_TO_SITOUT
}

const pokerTableProps = {
  roomId: types.string,
  serverAddress: types.string,
  gameId: types.integer,
  id: types.identifier,
  lobbyId: types.integer,
}

const pokerTableInstances = () => ({
  connector: SfsConnector,
  room: RoomHandler,
})

const pokerTableInitState = () => ({
  willDestroy: false,
  forceActive: false,

  connectStatus: -1,

  initialized: false,
  pointsReady: false,
  blocksReady: false,
  blocksVisible: false,
  hideBlocker: false,

  connected: false,
  newGameEngine: true,

  zoomLobbyAddress: null,
  currentUserBustOut: false,

  amount: null
})

const pokerTableGameState = (self) => ({
  /** @param eventQueueManager: {EventQueueManager} */
  eventQueueManager: new EventQueueManager(self.roomId),

  /** @param exitInProgress: {types.boolean} */
  exitInProgress: false,

  /** @param isReplacingTable: {types.boolean} */
  isReplacingTable: false,

  /** @param userSeated: {types.boolean} */
  userSeated: false,

  /** @param userTabTimer: {types.boolean} */
  userTabTimer: false,

  /** @param isJoiningSimilarTable: {types.boolean} */
  isJoiningSimilarTable: false
})

const pokerTableModelHooks = (self) => ({
  afterAttach: flow(function* () {
    self.initializeConnector()
  }),

  beforeDetach: flow(function* () {
    try {
      Logger.addLog(`${Date.now()} PokerTableViewNew::beforeDetach, roomId: ${self.roomId}`)
      self.connector.removeListener('connected', self.connectedListener)
      self.connector.removeListener('disconnected', self.disconnectedListener)
      self.connector.removeListener('connection_failed', self.disconnectedListener)
      self.connector.removeListener('login_success', self.loginSuccessListener)
      self.connector.removeListener('room_joined', self.roomJoinListener)
      self.connector.removeListener('room_join_error', self.roomJoinFailureListener)
      self.room.removeListener('auto_quit_table', self.quitTableListener)
      self.room.removeListener('zoom-lobby-player-status', self.sitOutListener)
      self.rootStore.sfsLobbyConnector && self.rootStore.sfsLobbyConnector.removeListener('login_success', self.lobbyConnectedListener)
      self.rootStore.sfsLobbyConnector && self.rootStore.sfsLobbyConnector.removeListener('disconnected', self.lobbyDisconnectedListener)
      self.connector.removeListener('zoom-lobby-restored', self.zoomLobbyRestored)
      // self.rootStore.zoomLobbyConnector[self.zoomLobbyAddress]?.removeListener(
      //   'login_success',
      //   self.zoomLobbyConnectedListener,
      // )
    } catch (e) {
      Logger.addLog(`Error while detaching ${self.roomId} : ${e}`)
    }
  }),

  initializeConnector: flow(function* () {
    const [address] = self.serverAddress.split(';')
    self.connector = self.env.getSfsConnector(address)
    joinedRoom[self.roomId] = new RoomHandler()
    self.room = joinedRoom[self.roomId]
    self.connector.on('zoom-lobby-restored', self.zoomLobbyRestored)
    self.rootStore.sfsLobbyConnector && self.rootStore.sfsLobbyConnector.on('login_success', self.lobbyConnectedListener)
    self.rootStore.sfsLobbyConnector && self.rootStore.sfsLobbyConnector.on('disconnected', self.lobbyDisconnectedListener)
    self.connector.on('connected', self.connectedListener)
    self.connector.on('disconnected', self.disconnectedListener)
    self.connector.on('connection_failed', self.disconnectedListener)
    self.connector.on('login_success', self.loginSuccessListener)
    self.connector.on('room_joined', self.roomJoinListener)
    self.connector.on('room_join_error', self.roomJoinFailureListener)
    self.room.on('auto_quit_table', self.quitTableListener)
    self.room.on('zoom-lobby-player-status', self.sitOutListener)
  }),

  // zoomLobbyConnectedListener: () => {
  //   if (isAlive(self)) {
  //     // In case of session expiration adding main lobby listener again
  //     if (self.rootStore.sfsLobbyConnector &&
  //       !self.rootStore.sfsLobbyConnector.listeners('disconnected').includes(self.lobbyDisconnectedListener)) {
  //       self.rootStore.sfsLobbyConnector.on('disconnected', self.lobbyDisconnectedListener)
  //       self.rootStore.sfsLobbyConnector.setReconnectedAfterJoiningTable(true)
  //     }
  //     // Reconnecting table once zoom lobby is connected
  //     !self.connector.sfs.isConnected && self.connect()
  //   }
  // },

  lobbyConnectedListener: () => {
    if (isAlive(self)) {
      Logger.addLog("Lobby connected listener")
      const [address] = self.serverAddress.split(';')
      if (!self.connected && !self.rootStore.zoomLobbyConnector[address]) {
        self.connect()
      }
    }
  },

  lobbyDisconnectedListener: () => {
    if (isAlive(self)) {
      self.rootStore.sfsLobbyConnector && self.rootStore.sfsLobbyConnector.setReconnectedAfterJoiningTable(true)
    }
  },

  connectedListener: () => {
    if (isAlive(self)) {
      Logger.addLog(`Connected listener`)
      self.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
      self.setInitialized(false)
      self.setConnectStatus(CONNECT_STATUS.CONNECTED)
    }
  },

  disconnectedListener: () => {
    if (isAlive(self)) {
      Logger.addLog(`Disconnected listener ${self.serverAddress}`)
      self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
      self.setInitialized(false)
      if (!self.connector.isConnectionInProgress && !self.connector.isLoginInProgress) {
        self.connector.removeAllSfsListeners()
      }
      self.connector.connected = false
      self.connector.setReconnectedAfterJoiningTable(true)
      self.room.setTableShifted(false)
      if (self.rootStore.isSfsLobbyConnected) {
        // Wait for the main lobby to get connected if it is not connected
        self.connect()
      }
    }
  },

  loginSuccessListener: () => {
    if (isAlive(self)) {
      self.initialize()
    }
  },

  roomJoinListener: (data) => {
    if (isAlive(self)) {
      if (data.roomName === self.roomId && data.configId) {
        const zoomLobbyData = joinedZoomLobby.get(data.configId)
        if (zoomLobbyData && zoomLobbyData.lobbyAddress) {
          self.zoomLobbyAddress = zoomLobbyData.lobbyAddress
          // self.rootStore.zoomLobbyConnector[zoomLobbyData.lobbyAddress].on(
          //   'login_success',
          //   self.zoomLobbyConnectedListener,
          // )
        }
      }
    }
  },

  roomJoinFailureListener: (data) => {
    if (isAlive(self)) {
      Logger.addLog(`RoomJoinFailure - ${JSON.stringify(data)} - initialized - ${self.initialized}`)
      if (data.errorMessage === 'Requested Room does not exist') {
        // If room doesn't exist remove the table
        self.autoExitTable()
      }

      if (data.errorCode === 19) {
        if (!self.initialized) {
          self.room.initRequest()
        }
      }
    }
  },

  quitTableListener: (data) => {
    if (isAlive(self)) {
      // Code = 1 -> QUIT_TABLE_DUE_TO_BUST_OUT
      // Code = 2 -> QUIT_TABLE_DUE_TO_FOLD
      // Code = 3 -> QUIT_TABLE_DUE_TO_SHUFFLING
      // Code = 4 -> QUIT_TABLE_DUE_TO_PLAYER_REQUEST
      // Code = 5 -> QUIT_TABLE_DUE_TO_DISCONNECTION
      // Code = 6 -> QUIT_TABLE_DUE_TO_SITOUT

      try {
        if (data.isSuccess) {
          if (data.code === TABLE_QUIT.DUE_TO_BUST_OUT || data.code === TABLE_QUIT.DUE_TO_SITOUT) {
            self.room.setInit(false)
            const currentUserName = SfsConnector.username
            self.eventQueueManager.emit('model', 'table-zoom-players-hide', {
              seatIds: self.room.userList
                .filter((users) => users.username !== currentUserName)
                .map((users) => users.seatId),
              userWasSeated: false,
              timestamp: Date.now(),
            })
          } else if (data.code === TABLE_QUIT.DUE_TO_FOLD) {
            const currentUserName = SfsConnector.username
            self.eventQueueManager.emit('model', 'table-zoom-players-hide', {
              seatIds: self.room.userList
                .filter((users) => users.username !== currentUserName)
                .map((users) => users.seatId),
              userWasSeated: false,
              timestamp: Date.now(),
            })
            self.room.setUserList(self.room.userList
              .filter((users) => users.username === currentUserName))
            self.eventQueueManager.emit('model', 'table-reset', {
              timestamp: null,
            })
          } else if (data.code === TABLE_QUIT.DUE_TO_SHUFFLING) {
            const currentUserName = SfsConnector.username
            self.eventQueueManager.emit('model', 'table-zoom-players-hide', {
              seatIds: self.room.userList
                .filter((users) => users.username !== currentUserName)
                .map((users) => users.seatId),
              userWasSeated: false,
              timestamp: Date.now(),
            })
          } else if (data.code === TABLE_QUIT.DUE_TO_PLAYER_REQUEST) {
            if (self.rootStore.PokerTables.openTables.length === 1) {
              self.eventQueueManager.emit('model', 'table-zoom-exit', {
                timestamp: null,
              })
            }
            self.autoExitTable()
            self.room.setUserList([])
          }
          self.rootStore.sfsLobbyConnector?.setReconnectedAfterJoiningTable(false)
          // self.room.setUserList([])
          self.room.setPlayersChanged(false)
          if (self.rootStore.PokerTables.openTables.length === 0) {
            self.rootStore.PokerTables.setJoinSimilarInProgress(false)
          }

        }
      } catch (e) {
        Logger.addLog(`Error in auto quit - ${e}`)
      }
    }
  },

  sitOutListener: (data) => {
    if (isAlive(self)) {
      const currentUserName = SfsConnector.username
      const currentUser = data.respList.find(user => user.playerName === currentUserName)
      if (currentUser) {
        const seatId = self.room.userList.find(user => user.username === currentUserName).seatId
        if (currentUser.caption === 'Sitout') {
          const reJoin = { isAutoSitout: false }
          const result: any = {
            status: 'sitOut',
            seatId,
            timestamp: null,
          }
          self.eventQueueManager.emit('model', 'table-player-status', result)

          self.amount = currentUser.playerChips
          if (currentUser.playerChips === 0) {
            reJoin.isAutoSitout = true
            self.eventQueueManager.emit('model', 'table-update-auto-sitout-status', reJoin)
            const zoomLobbyProperties = joinedZoomLobby.get(self.room.roomProperties.configId)
            const zoomBuyIn = {
              smallBlind: self.room.roomProperties.smallBlind,
              bigBlind: self.room.roomProperties.bigBlind,
              tableId: self.id,
              maxBuyIn: self.room.roomProperties.maxBuyIn,
              minBuyIn: self.room.roomProperties.minBuyIn,
              roomName: zoomLobbyProperties.lobbyName,
              serverAddress: self.zoomLobbyAddress,
              bustOut: true,
            }
            const gameState: any = {}

            gameState.gameTableMessagesDetails = {
              id: 299,
              message: 'You need to add more chips to the table in order to continue.',
              timestamp: null,
            }
            gameState.zoomBuyIn = zoomBuyIn
            // gameState.gameHandId = this.parseInt(this.gameHandId)

            // Show no balance message
            self.eventQueueManager.emit('model', 'table-common-message-show', gameState)
          }
          self.eventQueueManager.emit('model', 'table-rejoin-show', reJoin)

        } else if (currentUser.caption === "Active") {
          const playerStatus: any = {
            status: 'none',
            seatId,
            timestamp: null,
          }
          const gameState = { timestamp: null }
          const sitOutState = { isAutoSitout: false }
          const userBalanceDetails = { betChipsInfo: [], timestamp: null }

          userBalanceDetails.betChipsInfo = [{
            balance: currentUser.playerChips,
            seatId,
          }]
          self.eventQueueManager.emit('model', 'table-player-status', playerStatus)
          self.eventQueueManager.emit('model', 'table-player-balance', userBalanceDetails)
          self.eventQueueManager.emit('model', 'table-update-auto-sitout-status', sitOutState)
          self.eventQueueManager.emit('model', 'table-rejoin-hide', gameState)
          self.eventQueueManager.emit('model', 'table-show-finding-opponents', gameState)

        }
      }
    }
  },

  zoomLobbyRestored: () => {
    if (isAlive(self)) {
      const configId = self.room?.roomProperties?.configId
      if (configId) {
        const newZoomLobbyData = joinedZoomLobby.get(configId)
        if (newZoomLobbyData.lobbyAddress !== self.zoomLobbyAddress) {
          self.zoomLobbyAddress = newZoomLobbyData.lobbyAddress
        }
      }
    }
  },

  changeToNewTable: flow(function* (data) {
    try {
      self.setUserBustOut(false)
      if (data.serverAddress !== self.serverAddress) {
        self.room.setInit(false)
        const prevSeatId = self.room.previousUserSeatId
        self.destroyConnector()
        const gameState = useGameState(self.roomId)
        gameState.resetGameState(self.roomId)
        useGameState(data.tableName)
        self.roomId = data.tableName
        self.serverAddress = data.serverAddress
        self.initializeConnector()
        self.room?.setTableShifted(false)
        self.room.previousUserSeatId = prevSeatId
        if (self.connector.connected && self.connector.sfs.isConnected) {
          yield self.connector.joinRoomRequest(self.roomId)
        } else {
          yield self.connect()
        }
      } else {
        // Sometimes previousTable is same as current table
        if (data.tableName !== self.roomId) {
          const gameState = useGameState(self.roomId)
          gameState.resetGameState(self.roomId)
          useGameState(data.tableName)
          joinedRoom[data.tableName] = joinedRoom[self.roomId]
          joinedRoom[self.roomId] = undefined
          unset(joinedRoom, self.roomId)
          self.roomId = data.tableName
        }
        self.room.setTableShifted(true)
        yield self.connector.joinRoomRequest(self.roomId)
      }
    } catch (e) {
      Logger.addLog(`Error in change to new table - ${e}`)
    }
  }),

  connect: flow(function* () {
    try {
      if (!self.connector.isLoginInProgress) {
        if (!self.connector.connected || !self.connector.sfs?.isConnected) {
          self.connector.initSFS()
        } else {
          self.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
          self.setInitialized(false)
          self.setConnectStatus(CONNECT_STATUS.CONNECTED)
        }
      }
      // yield self.connector.connect()
    } catch (e) {
      console.error(e, 'connect')
    }

    // Flags are set in socket handlers.
    // See error, connected, disconnect.
  }),

  initialize: flow(function* () {
    if (!self.connector.isLoginInProgress) {
      // Checking table availability after reconnection
      Logger.addLog(`isReconnectedAfterJoiningTable - ${self.rootStore.sfsLobbyConnector.isReconnectedAfterJoiningTable}`)
      if (self.rootStore.sfsLobbyConnector.isReconnectedAfterJoiningTable) {
        Logger.addLog(`Current table - ${self.roomId} included - ${self.rootStore.sfsLobbyConnector.userJoinedTables.includes(self.roomId)}`)
        if (self.rootStore.sfsLobbyConnector.userJoinedTables.includes(self.roomId)) {
          if (self.connector.connected && self.connector.sfs.isConnected) {
            yield self.connector.joinRoomRequest(self.roomId)
            self.setReplacingTable(false)
          } else {
            self.connector.connected = false
            self.connect()
          }
        } else {
          const timestamp = null
          self.eventQueueManager.emit('model', 'table-closed-message', { timestamp, message: 'This table is closed' })
          self.rootStore.sfsLobbyConnector.setReconnectedAfterJoiningTable(false)
          self.autoExitTable()
        }
      } else {
        if (self.connector.connected && self.connector.sfs.isConnected) {
          yield self.connector.joinRoomRequest(self.roomId)
          self.setReplacingTable(false)
        } else {
          self.connector.connected = false
          self.connect()
        }
      }
    }
  }),

  getPlayerStats: flow(function* (isTourney, userIds) {
    if (userIds.length) {
      const payload = {
        gameType: isTourney ? 'tournament' : 'cash',
        userId: userIds.join(),
        miniGameType: self.room.roomProperties.miniGameTypeId,
      }
      yield Api.getMyCareerStats(payload)
    }
  }),

  getUserBalanceInfo: flow(function* () {
    return yield self.room.getUserBalanceInfo()
  }),

  replaceTable: flow(function* (roomId: number) {
    if (self.roomId !== roomId) {
      self.setReplacingTable(true)
      const exitTableIndex = self.rootStore.PokerTables.openTables.findIndex((table) => table.roomId === roomId)
      if (exitTableIndex >= 0) {
        const exitTable = self.rootStore.PokerTables.openTables[exitTableIndex]
        yield self.rootStore.PokerTables.exitTable(exitTable, false)
      }
      self.destroyConnector()
      self.roomId = roomId
      self.initializeConnector()
      yield self.connect()
    }
  }),

  autoExitTable: flow(function* () {
    const exitTableIndex = self.rootStore.PokerTables.openTables.findIndex((table) => table.roomId === self.roomId)
    if (exitTableIndex >= 0) {
      const exitTable = self.rootStore.PokerTables.openTables[exitTableIndex]
      yield self.rootStore.PokerTables.exitTable(exitTable, false)
    }
  }),

  resetTable: flow(function*() {
    self.setInitialized(false)
    self.connectStatus = -1
    self.destroyConnector()
  }),

  reconnectTable: flow(function* () {
    // self.setInitialized(false)
    // self.connectStatus = -1
    // self.destroyConnector()
    // self.initializeConnector()
    // yield self.connect()
  }),

  exit: flow(function* () {
    try {
      if (self.room.userList.length === 1) {
        self.c.leaveSeat()
      } else {
        self.c.quit()
      }
    } catch (err) {}
    // }
  }),

  destroy: flow(function* () {
    unset(joinedRoom, self.roomId)
    destroy(self)
  }),

  destroyConnector: flow(function* () {
    self.connector.removeListener('connected', self.connectedListener)
    self.connector.removeListener('disconnected', self.disconnectedListener)
    self.connector.removeListener('connection_failed', self.disconnectedListener)
    self.connector.removeListener('login_success', self.loginSuccessListener)
    self.connector.removeListener('room_joined', self.roomJoinListener)
    self.connector.removeListener('room_join_error', self.roomJoinFailureListener)
    self.room.removeListener('auto_quit_table', self.quitTableListener)
    self.room.removeListener('zoom-lobby-player-status', self.sitOutListener)
    // self.rootStore.zoomLobbyConnector[self.zoomLobbyAddress]?.removeListener(
    //   'login_success',
    //   self.zoomLobbyConnectedListener,
    // )
    self.rootStore.sfsLobbyConnector.removeListener('login_success', self.lobbyConnectedListener)
    self.rootStore.sfsLobbyConnector.removeListener('disconnected', self.lobbyDisconnectedListener)
    self.connector.removeListener('zoom-lobby-restored', self.zoomLobbyRestored)
    self.c.destroy()
  }),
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

  setExitInProgress: (value: boolean) => {
    if (value !== self.exitInProgress) self.exitInProgress = value
  },

  setReplacingTable: (value: boolean) => {
    if (value !== self.isReplacingTable) self.isReplacingTable = value
  },

  setUserSeated(value: boolean) {
    if (value !== self.userSeated) self.userSeated = value
  },

  setUserAvatar(avatarId: number) {
    self.eventQueueManager.emit('model', 'table-set-user-avatar', avatarId)
  },

  setConnected(value: boolean) {
    if (value !== self.connected) self.connected = value
  },

  setTableTabTimer(value: boolean) {
    self.userTabTimer = value
  },

  setGameId(gameId: number) {
    self.gameId = gameId
  },

  setRoom: function (room) {
    self.room = room
  },

  setUserBustOut(isBustOut:boolean) {
    if (isBustOut !== self.currentUserBustOut) self.currentUserBustOut = isBustOut
  },

  setIsJoiningSimilarTable(value: boolean) {
    if (value !== self.isJoiningSimilarTable) self.isJoiningSimilarTable = value
  }
})

const pokerTableEventActions = (self) => ({
  closeTableBuyIn() {
    const timestamp = null
    self.eventQueueManager.emit('model', 'table-buy-in-hide', { timestamp })
  },

  unReserveSeat(seatId: number) {
    const unReserveSeatState = {
      seatId: Number(seatId),
      status: 'none',
      timestamp: Date.now(),
    }
    self.eventQueueManager.emit('model', 'table-player-status', unReserveSeatState)
  },

  openZoomTableBuyIn() {
    const zoomLobbyProperties = joinedZoomLobby.get(self.room.roomProperties.configId)
    self.rootStore.zoomLobbyConnector[self.zoomLobbyAddress].joinZoomGameRequest(self.amount, zoomLobbyProperties.lobbyName, true)
  },
})

const pokerTableViews = (self) => ({
  get c(): RoomHandler {
    return self.room
  },

  get isReconnecting() {
    return self.connectStatus === CONNECT_STATUS.RECONNECTING || self.connectStatus === CONNECT_STATUS.DISCONNECT
  },

  get isCannotConnect() {
    return self.connectStatus === CONNECT_STATUS.CANNOT_CONNECT
  },

  // get connected() {
  //   return self.connectStatus === CONNECT_STATUS.CONNECTED
  // },

  get isReady() {
    return isAlive(self) && self.connected && self.initialized && self.pointsReady && self.hideBlocker
  },

  get isActive() {
    return (
      isAlive(self) &&
      self.rootStore &&
      self.rootStore.PokerTables &&
      self.rootStore.PokerTables.isFocused && // If we want to force game table to be active, this flag takes over
      (self.forceActive ||
        // Otherwise, we only have one active table, which deactivates when PokerTableMain blurs
        self.rootStore.PokerTables.activeTable === self)
    )
  },

  get isAudible() {
    return (
      isAlive(self) &&
      self.rootStore &&
      self.rootStore.PokerTables &&
      self.rootStore.PokerTables.isReady && // Sound not play any sounds if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not play sounds if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY play sounds for an active table
      self.rootStore.PokerTables.isSoundSelected
    ) // Should ONLY play sounds if sound is selected in settings modal
  },

  get canVibrate() {
    return (
      isAlive(self) &&
      self.rootStore &&
      self.rootStore.PokerTables &&
      self.rootStore.PokerTables.isReady && // Sound not vibrate if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not vibrate if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY vibrate for an active table
      self.rootStore.PokerTables.isVibrationSelected
    ) // Should ONLY vibrate if vibration is selected in settings modal
  },

  get isEventQueueEnabled() {
    return self.rootStore.PokerTables.isEventQueueEnabled
  },
})

export const PokerTableViewNewModel = types
  .model('PokerTableViewNew')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(pokerTableProps)
  .volatile(pokerTableInstances)
  .volatile(pokerTableInitState)
  .volatile(pokerTableGameState)
  .actions(pokerTableModelHooks)
  .actions(pokerTableSetActions)
  .actions(pokerTableEventActions)
  .views(pokerTableViews)

export interface PokerTableViewNew extends Instance<typeof PokerTableViewNewModel> {}
