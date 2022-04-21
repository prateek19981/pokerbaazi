import { destroy, flow, Instance, isAlive, types } from 'mobx-state-tree'
import { joinedZoomLobby, RoomHandler, SfsConnector, joinedRoom } from '@services'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { EventQueueManager } from './event-queue-manager'
import { Api } from '../../services/account-api/network/api'
import unset from 'lodash/unset'
import { useGameState } from '../../screens/poker-tables/poker-table-main/poker-table-main-state'
import { Logger } from '../../services/logger'
import { config } from '@config'
import { GAME_ID, NUMBER_OF_CARDS } from '@constants'

export enum CONNECT_STATUS {
  DISCONNECT = 0,
  RECONNECTING = 1,
  CANNOT_CONNECT = 2,
  CONNECTED = 3,
  ERROR = 4,
}

enum TABLE_QUIT {
  DUE_TO_BUST_OUT = 1,
  DUE_TO_FOLD,
  DUE_TO_SHUFFLING,
  DUE_TO_PLAYER_REQUEST,
  DUE_TO_DISCONNECTION,
  DUE_TO_SITOUT,
  DUE_TO_DISABLED_CONFIG_ID
}

const pokerTableProps = {
  roomId: types.string,
  serverAddress: types.string,
  gameId: types.integer,
  id: types.identifier,
  lobbyId: types.integer,
  uniquePlayerId: types.integer,
  zoomConfigId: types.integer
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
  replacingTableInitialized: false,
  pointsReady: false,
  blocksReady: false,
  blocksVisible: false,
  hideBlocker: false,

  connected: false,
  newGameEngine: true,

  zoomLobbyAddress: null,
  currentUserBustOut: false,

  sitOutAmount: null,
  sitOutRefId: null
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
  isJoiningSimilarTable: false,

  replacingTableData: null
})

const pokerTableModelHooks = (self) => ({
  afterAttach: flow(function* () {
    if (self.roomId.includes('Dummy_')) {
      self.initializeDummyConnector()
    } else {
      self.initializeConnector()
    }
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
    } catch (e) {
      Logger.addLog(`Error while detaching ${self.roomId} : ${e}`)
    }
  }),

  initializeConnector: flow(function* () {
    const [address] = self.serverAddress.split(';')
    self.connector = config.SFS_SERVER.address === address ? self.env.getSfsLobbyConnector() : self.env.getSfsConnector(address)
    if (config.SFS_SERVER.address === address && !self.env.sfsConnector[address]) {
      self.env.sfsConnector[address] = self.env.getSfsLobbyConnector()
    }
    if (!joinedRoom[self.roomId]) {
      self.initializeRoom()
    }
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

  initializeDummyConnector: flow(function*() {
    self.initializeRoom()
    self.setConnectStatus(CONNECT_STATUS.CONNECTED)
    self.dummyTableInit()
  }),

  initializeRoom: flow(function*() {
    joinedRoom[self.roomId] = new RoomHandler()
    self.room = joinedRoom[self.roomId]
  }),

  dummyTableInit: flow(function*() {
    const gameState:any = useGameState(self.roomId)
    const zoomLobbyProperties = joinedZoomLobby.get(self.zoomConfigId)
    const userSeats = [
      {
        seatId: 0,
        userId: self.rootStore.AuthStore.userId,
        avatarId: self.rootStore.AuthStore.avatarId,
        username: SfsConnector.username,
        stake: zoomLobbyProperties.minBuyIn,
        level: '',
        device: '',
        location: '',
        state: '',
        cards: [],

      }]

    let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
    if (self.gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
    if (self.gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
    if (self.gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6

    gameState.state.gameNumberOfSeats = zoomLobbyProperties.gameNumberOfSeats
    gameState.state.gameNumberOfCards = gameNumberOfCards
    gameState.state.userSeated = true
    gameState.state.userInGame = false
    gameState.state.userSeatId = 0
    gameState.state.userSeats = userSeats

    self.room.fireDataEvent('table-init')
    self.room.fireAnimationEvent('table-init', { ...gameState.state, isDummyTable: true, isZoomGame: true, })
    self.room.fireAnimationEvent('table-show-finding-opponents', { timestamp: null })
  }),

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
      // self.setInitialized(false)
      self.setConnectStatus(CONNECT_STATUS.CONNECTED)

      if (self.initialized && !self.replacingTableInitialized) {
        self.initialize()
      }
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
          } else if (data.code === TABLE_QUIT.DUE_TO_PLAYER_REQUEST || data.code === TABLE_QUIT.DUE_TO_DISABLED_CONFIG_ID) {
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
          self.room.setSeatAnimShown(false)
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
        self.sitOutRefId = currentUser.id
        const seatId = self.room.userList.find(user => user.username === currentUserName).seatId
        if (currentUser.caption === 'Sitout') {
          const reJoin = { isAutoSitout: false }
          const result: any = {
            status: 'sitOut',
            seatId,
            timestamp: null,
          }
          self.eventQueueManager.emit('model', 'table-player-status', result)

          self.sitOutAmount = currentUser.playerChips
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
              sitOutRefId: self.sitOutRefId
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
            self.sitOutRefId = null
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

  replaceDummyTable: flow(function*(data) {
    if (data) {
      if (self.blocksReady) {
        const gameState = useGameState(self.roomId)
        gameState.resetGameState(self.roomId)
        useGameState(data.tableName)
        joinedRoom[data.tableName] = joinedRoom[self.roomId]
        joinedRoom[self.roomId] = undefined
        unset(joinedRoom, self.roomId)
        self.roomId = data.tableName
        self.serverAddress = data.serverAddress
        self.room.previousUserSeatId = 0
        self.initializeConnector()
        self.connect()
      } else {
        self.replacingTableData = data
      }
    }
  }),

  changeToNewTable: flow(function* (data) {
    try {
      self.setUserBustOut(false)
      if (data.serverAddress !== self.serverAddress) {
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
          // self.setInitialized(false)
          self.setConnectStatus(CONNECT_STATUS.CONNECTED)
        }
      }

      if (self.initialized && !self.replacingTableInitialized) {
        self.initialize()
      }
      // yield self.connector.connect()
    } catch (e) {
      console.error(e, 'connect')
    }

    // Flags are set in socket handlers.
    // See error, connected, disconnect.
  }),

  initialize: flow(function* () {
    if (self.roomId.includes('Dummy_')) {
      self.dummyTableInit()
    } else {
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

        if (self.initialized && !self.replacingTableInitialized) {
          Logger.addLog(`Setting replacing table flag true`)
          self.setReplacingTableInitialized(true)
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

  setReplacingTableInitialized: (value:boolean) => {
    if (self.replacingTableInitialized !== value) self.replacingTableInitialized = value
  },

  setPointsReady: (value: boolean) => {
    if (self.pointsReady !== value) self.pointsReady = value
  },

  setBlocksReady: (value: boolean) => {
    if (self.blocksReady !== value) self.blocksReady = value
    if (self.blocksReady && self.replacingTableData) {
      self.replaceDummyTable(self.replacingTableData)
    }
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

  reJoinZoomTable() {
    const zoomLobbyProperties = joinedZoomLobby.get(self.room.roomProperties.configId)
    self.rootStore.zoomLobbyConnector[self.zoomLobbyAddress].joinZoomGameRequest(self.sitOutAmount, zoomLobbyProperties.lobbyName, true, self.sitOutRefId)
    self.sitOutRefId = null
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
