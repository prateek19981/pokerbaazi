import { Instance, flow, isAlive, types, destroy } from 'mobx-state-tree'
import { TableConnector } from '@services'
import { RootStore } from '@models'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import EventEmitter from "events"
import { EventQueueManager } from './event-queue-manager'
import { Device } from '@utils'
import { Api } from '../../services/account-api/network/api'

const EVENT_EXEC_TIMEOUT = 5000

export enum CONNECT_STATUS {
  DISCONNECT = 0,
  RECONNECTING = 1,
  CANNOT_CONNECT = 2,
  CONNECTED = 3,
  ERROR = 4,
}
const CONNECTION_ERROR = {
  IO_SERVER_DISCONNECT: 'io server disconnect',
  INVALID_NAMESPACE: 'Invalid namespace'
}

const pokerTableProps = {
  id: types.identifier,
  gameType: types.integer,
  roomId: types.integer,
  gameId: types.integer,
  tourneyId: types.integer,
  lobbyId: types.integer,
  serverId: types.integer,
  serverUrl: types.string
}

const pokerTableInstances = (self) => ({
  connector: TableConnector,
})

const pokerTableInitState = (self) => ({
  willDestroy: false,
  forceActive: false,

  connectStatus: -1,

  initialized: false,
  pointsReady: false,
  blocksReady: false,
  blocksVisible: false,
  hideBlocker: false,

  connected: false,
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

  afterAttach: flow(function*() {

    // console.log(Date.now(), 'PokerTableView::afterAttach, roomId: ', self.roomId)

    self.initializeConnector()
  }),

  beforeDetach: flow(function*() {

    console.log(Date.now(), 'PokerTableView::beforeDetach, roomId: ', self.roomId)
    self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
    self.c.removeAllListeners('error')
    self.c.removeAllListeners('failed')
    self.c.removeAllListeners('disconnect')
    self.c.removeAllListeners('reconnecting')
    self.c.removeAllListeners('connected')
    self.c.disconnect()
  }),

  initializeConnector: flow(function*() {

    self.connector = self.env.getTableConnector(
      self.gameType,
      self.roomId,
      self.gameId,
      self.tourneyId,
      self.lobbyId,
      self.serverId,
      self.serverUrl,
    )

    self.connector.on('connected', () => {
      if (isAlive(self)) {
        self.eventQueueManager.emit('model', 'table-connect', { timestamp: null })
        self.setInitialized(false)
        self.setConnectStatus(CONNECT_STATUS.CONNECTED)
      }
    })

    self.connector.on('disconnect', (data) => {
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
        self.setInitialized(false)
        if (data === CONNECTION_ERROR.IO_SERVER_DISCONNECT) {
          self.connect()
        }
      }
    })

    self.connector.on('reconnect_attempt', () => {
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.RECONNECTING)
      }
    })

    self.connector.on('reconnect_failed', () => {
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.CANNOT_CONNECT)
      }
    })

    self.connector.on('error', (data) => {
      console.log('error', data)
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.ERROR)
        if (data === CONNECTION_ERROR.INVALID_NAMESPACE) {
          self.rootStore.PokerTables.setLoadUserTables(true)
          self.rootStore.PokerTables.removeTable(self)
        }
      }
    })

    self.connector.on('connect_error', (data) => {
      console.log('connect_error', JSON.stringify(data))
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.ERROR)
        if (data === CONNECTION_ERROR.INVALID_NAMESPACE) {
          self.rootStore.PokerTables.setLoadUserTables(true)
          self.rootStore.PokerTables.removeTable(self)
        }
      }
    })

  }),

  connect: flow(function*() {
    try {
      yield self.connector.connect()
    } catch {}

    // Flags are set in socket handlers.
    // See error, connected, disconnect.
  }),

  initialize: flow(function*() {
    yield self.connector.init(self.isReplacingTable)
    self.setReplacingTable(false)
  }),

  getPlayerStats: flow(function*(isTourney, userIds) {
    if (userIds.length) {
      const payload = {
        gameType: isTourney ? 'tournament' : 'cash',
        userId: userIds.join(),
        miniGameType: self.gameType,
      }
      yield Api.getMyCareerStats(payload)
    }
  }),

  replaceTable: flow(function*(roomId: number) {
    if (self.roomId !== roomId) {
      self.setReplacingTable(true)
      const exitTableIndex = self.rootStore.PokerTables.openTables.findIndex(table => table.roomId === roomId)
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

  reconnectTable: flow(function*() {
    self.setInitialized(false)
    self.connectStatus = -1
    self.destroyConnector()
    self.initializeConnector()
    yield self.connect()
  }),

  exit: flow(function*() {

    // Tell server player is leaving, but only
    // if player is sitting at the game table.
    // if (self.userSeated || self.userInGame) {
    // Note that table quit request is returning a corrupt JSON,
    // so we need to wrap this into a try/catch. Issue has been
    // reported to the backend team.
    try { yield self.c.quit() } catch (err) { }
    // }

  }),

  destroy: flow(function*() {
    delete self.connector
    destroy(self)
  }),

  destroyConnector: flow(function*() {
    self.c.removeAllListeners('error')
    self.c.removeAllListeners('failed')
    self.c.removeAllListeners('disconnect')
    self.c.removeAllListeners('reconnecting')
    self.c.removeAllListeners('connected')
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
      timestamp: Date.now()
    }
    self.eventQueueManager.emit('model', 'table-player-status', unReserveSeatState)
  }

})

const pokerTableViews = (self) => ({

  get c(): TableConnector {
    return self.connector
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
    return isAlive(self) &&
      self.connected &&
      self.initialized &&
      self.pointsReady &&
      self.hideBlocker
  },

  get isActive() {
    return isAlive(self) &&
      self.rootStore &&
      self.rootStore.PokerTables &&
      self.rootStore.PokerTables.isFocused && // If we want to force game table to be active, this flag takes over
    (
      self.forceActive ||
      // Otherwise, we only have one active table, which deactivates when PokerTableMain blurs
      self.rootStore.PokerTables.activeTable === self
    )
  },

  get isAudible() {
    return isAlive(self) &&
      self.rootStore &&
      self.rootStore.PokerTables &&
      self.rootStore.PokerTables.isReady && // Shound not play any sounds if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not play sounds if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY play sounds for an active table
      self.rootStore.PokerTables.isSoundSelected // Should ONLY play sounds if sound is selected in settings modal
  },

  get canVibrate() {
    return isAlive(self) &&
      self.rootStore &&
      self.rootStore.PokerTables &&
      self.rootStore.PokerTables.isReady && // Shound not vibrate if at least one table is loading
      self.rootStore.PokerTables.isFocused && // Should not vibrate if we're not at PokerTableMain (e.g. on lobby)
      self.rootStore.PokerTables.activeTable === self && // Should ONLY vibrate for an active table
      self.rootStore.PokerTables.isVibrationSelected // Should ONLY vibrate if vibration is selected in settings modal
  },

  get isEventQueueEnabled() {
    return self.rootStore.PokerTables.isEventQueueEnabled
  },

})

export const PokerTableViewModel = types
  .model('PokerTableView')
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

export interface PokerTableView extends Instance<typeof PokerTableViewModel> { }
