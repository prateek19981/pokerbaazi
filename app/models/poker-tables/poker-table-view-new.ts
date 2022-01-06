import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'
import { joinedZoomLobby, RoomHandler, SfsConnector } from '@services'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'
import { Api } from '../../services/account-api/network/api'
import unset from 'lodash/unset'
import { useGameState } from '../../screens/poker-tables/poker-table-main/poker-table-main-state'

export enum CONNECT_STATUS {
  DISCONNECT = 0,
  RECONNECTING = 1,
  CANNOT_CONNECT = 2,
  CONNECTED = 3,
  ERROR = 4,
}
const TABLE_QUIT_MSG = {
  NEW_TABLE: 'Shifting user to a new table',
  BURST_OUT: 'User burst out',
  LEFT_TABLE: 'User requested to leave table',
}
const CONNECTION_ERROR = {
  IO_SERVER_DISCONNECT: 'io server disconnect',
  INVALID_NAMESPACE: 'Invalid namespace',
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
})

const pokerTableModelHooks = (self) => ({
  afterAttach: flow(function* () {
    self.initializeConnector()
  }),

  beforeDetach: flow(function* () {
    console.log(Date.now(), 'PokerTableViewNew::beforeDetach, roomId: ', self.roomId)
    self.connector.removeListener('connected', self.connectedListener)
    self.connector.removeListener('disconnected', self.disconnectedListener)
    self.connector.removeListener('connection_failed', self.connectionFailedListener)
    self.connector.removeListener('login_success', self.loginSuccessListener)
    self.connector.removeListener('login_failure', self.loginFailureListener)
    self.connector.removeListener('room_joined', self.roomJoinListener)
    self.connector.removeListener('room_join_error', self.roomJoinFailureListener)
    // self.connector.removeListener('reconnected', self.reconnectedListener)
    self.room.removeListener('auto_quit_table', self.quitTableListener)
    self.rootStore.sfsLobbyConnector.removeListener('login_success', self.lobbyConnectedListener)
    self.rootStore.sfsLobbyConnector.removeListener('disconnected', self.lobbyDisconnectedListener)
  }),

  initializeConnector: flow(function* () {
    const [address] = self.serverAddress.split(';')
    console.log(address, 'address initialize connector')
    self.connector = self.env.getSfsConnector(address)
    self.connector.joinedRoom[self.roomId] = new RoomHandler()
    self.room = self.connector.joinedRoom[self.roomId]
    if (self.connector !== self.rootStore.sfsLobbyConnector) {
      self.rootStore.sfsLobbyConnector.on('login_success', self.lobbyConnectedListener)
      self.rootStore.sfsLobbyConnector.on('disconnected', self.lobbyDisconnectedListener)
    }
    self.connector.on('connected', self.connectedListener)
    self.connector.on('disconnected', self.disconnectedListener)
    self.connector.on('connection_failed', self.connectionFailedListener)
    self.connector.on('login_success', self.loginSuccessListener)
    self.connector.on('login_failure', self.loginFailureListener)
    self.connector.on('room_joined', self.roomJoinListener)
    self.connector.on('room_join_error', self.roomJoinFailureListener)
    // self.connector.on('reconnected', self.reconnectedListener)
    self.room.on('auto_quit_table', self.quitTableListener)
  }),

  lobbyConnectedListener: () => {
    if (isAlive(self)) {
      console.log(';lobby connected listener')
      self.connect()
    }
  },

  lobbyDisconnectedListener: () => {
    if (isAlive(self)) {
      console.log('lobby disconnected listener')
      self.rootStore.sfsLobbyConnector.setReconnectedAfterJoiningTable(true)
    }
  },

  connectedListener: () => {
    if (isAlive(self)) {
      self.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
      self.setInitialized(false)
      self.setConnectStatus(CONNECT_STATUS.CONNECTED)
    }
  },

  disconnectedListener: () => {
    if (isAlive(self)) {
      self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
      self.setInitialized(false)
      self.connector._removeAllListeners()
      self.connector.connected = false
      self.connector.setReconnectedAfterJoiningTable(true)
      if (self.rootStore.isSfsLobbyConnected && !self.rootStore.isAppMinimized) {
        self.connect()
      }
      // if (data === CONNECTION_ERROR.IO_SERVER_DISCONNECT) {
      // }
    }
  },
  // reconnectedListener: () => {
  //   if (isAlive(self)) {
  //     console.log(self.connector.isConnected, 'reconnectlistener')
  //     !self.connector.isConnected && self.connect()
  //     // if (data === CONNECTION_ERROR.IO_SERVER_DISCONNECT) {
  //     // }
  //   }
  // },

  connectionFailedListener: () => {
    if (isAlive(self)) {
    }
  },

  loginSuccessListener: () => {
    if (isAlive(self)) {
      self.initialize()
    }
  },

  loginFailureListener: () => {
    if (isAlive(self)) {
    }
  },

  roomJoinListener: (data) => {
    if (isAlive(self)) {
      // self.setRoom(data)
    }
  },

  roomJoinFailureListener: (data) => {
    if (isAlive(self)) {
      if (data.errorMessage === 'Requested Room does not exist') {
        // If room doesn't exist remove the table
        self.autoExitTable()
      }
    }
  },

  quitTableListener: (data) => {
    if (isAlive(self)) {
      console.log('Auto Quit Table', data)
      // Code = 1 -> QUIT_TABLE_DUE_TO_BRUST_OUT
      // Code = 2 -> QUIT_TABLE_DUE_TO_FOLD
      // Code = 3 -> QUIT_TABLE_DUE_TO_SHUFFLING
      // Code = 4 -> QUIT_TABLE_DUE_TO_PLAYER_REQUEST
      self.room.setUserList([])
      self.room.setPlayersChanged(false)
      if (data.isSuccess) {
        if (data.code === 1) {
          const zoomLobbyProperties = joinedZoomLobby.get(self.room.roomProperties.configId)
          self.eventQueueManager.emit('model', 'table-zoom-buy-in-open', {
            smallBlind: self.room.roomProperties.smallBlind,
            bigBlind: self.room.roomProperties.bigBlind,
            tableId: self.id,
            minBuyIn: self.room.roomProperties.minBuyIn,
            maxBuyIn: self.room.roomProperties.maxBuyIn,
            zoomLobbyName: zoomLobbyProperties.lobbyName,
          })
          const tableIndex = self.rootStore.PokerTables.openTables.findIndex((table) => table.roomId === self.roomId)
          self.connector.joinedRoom[`Zoom-buy-in-${tableIndex}`] = self.connector.joinedRoom[self.roomId]
          self.connector.joinedRoom[self.roomId] = undefined
          unset(self.connector.joinedRoom, self.roomId)
          self.roomId = `Zoom-buy-in-${tableIndex}`
        } else if (data.code === 2 || data.code === 3) {
          self.eventQueueManager.emit('model', 'table-reset', {
            timestamp: null,
          })
        } else {
          self.autoExitTable()
        }
      }
    }
  },

  changeToNewTable: flow(function* (data) {
    const gameState = useGameState(self.roomId)
    gameState.resetGameState(self.roomId)
    self.connector.joinedRoom[data.tableName] = self.connector.joinedRoom[self.roomId]
    self.connector.joinedRoom[self.roomId] = undefined
    unset(self.connector.joinedRoom, self.roomId)
    self.roomId = data.tableName
    self.eventQueueManager.emit('model', 'table-zoom-buy-in-hide', {
      timestamp: null,
      handleModal: false,
    })
    yield self.connector.joinRoomRequest(self.roomId)
    // self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
    // self.setInitialized(false)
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
      if (self.rootStore.sfsLobbyConnector.isReconnectedAfterJoiningTable) {
        if (self.rootStore.sfsLobbyConnector.joinedTables.includes(self.roomId)) {
          if (self.connector.connected && self.connector.sfs.isConnected) {
            console.log('send room join request')
            yield self.connector.joinRoomRequest(self.roomId)
            self.setReplacingTable(false)
          } else {
            console.log('initialised failed as not connected')
            self.connector.connected = false
            self.connect()
          }
        } else {
          console.log('send message for table closing')
          const timestamp = null
          self.eventQueueManager.emit('model', 'table-closed-message', { timestamp, message: 'This table is closed' })
          self.rootStore.sfsLobbyConnector.setReconnectedAfterJoiningTable(false)
          self.autoExitTable()
        }
      } else {
        if (self.connector.connected && self.connector.sfs.isConnected) {
          console.log('send room join request without reconnect')
          yield self.connector.joinRoomRequest(self.roomId)
          self.setReplacingTable(false)
        } else {
          console.log('initialised failed as not connected without isReconnect')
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
        miniGameType: self.gameType,
      }
      yield Api.getMyCareerStats(payload)
    }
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

  reconnectTable: flow(function* () {
    self.setInitialized(false)
    self.connectStatus = -1
    self.destroyConnector()
    self.initializeConnector()
    yield self.connect()
  }),

  exit: flow(function* () {
    try {
      yield self.c.leaveSeat()
    } catch (err) {}
    // }
  }),

  destroy: flow(function* () {
    // Resetting the value of isReconnectedAfterJoiningTable if there are no joinedRooms
    // console.log(Object.keys(self.connector.joinedRoom), 'how many joined rooms')
    // if (Object.keys(self.connector.joinedRoom).length === 1) {
    //   console.log('this is working')
    //   self.connector.setReconnectedAfterJoiningTable(false)
    //   self.rootStore.sfsLobbyConnector.setReconnectedAfterJoiningTable(false)
    // }
    unset(self.connector.joinedRoom, self.roomId)
    delete self.connector
    delete self.room
    destroy(self)
  }),

  destroyConnector: flow(function* () {
    self.connector.removeListener('connected', self.connectedListener)
    self.connector.removeListener('disconnected', self.disconnectedListener)
    self.connector.removeListener('connection_failed', self.connectionFailedListener)
    self.connector.removeListener('login_success', self.loginSuccessListener)
    self.connector.removeListener('login_failure', self.loginFailureListener)
    self.connector.removeListener('room_joined', self.roomJoinListener)
    self.connector.removeListener('room_join_error', self.roomJoinFailureListener)
    // self.connector.removeListener('reconnected', self.reconnectedListener)
    self.room.removeListener('auto_quit_table', self.quitTableListener)
    self.rootStore.sfsLobbyConnector.removeListener('login_success', self.lobbyConnectedListener)
    self.rootStore.sfsLobbyConnector.removeListener('disconnected', self.lobbyDisconnectedListener)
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

  setRoom: function (room) {
    self.room = room
  },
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
