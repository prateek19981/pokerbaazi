import { Instance, flow, types } from 'mobx-state-tree'
import { TableConnector } from '@services'
import { RootStore } from '@models'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

const pokerTableProps = {
  id: types.identifier,
  gameType: types.integer,
  roomId: types.integer,
  gameId: types.integer,
  tourneyId: types.integer,
  lobbyId: types.integer,
  serverId: types.integer,
  serverUrl: types.string,
}

const pokerTableInstances = (self) => ({
  connector: TableConnector,
})

const pokerTableInitState = (self) => ({
  connected: false,
  initialized: false,
  pointsReady: false,
  spawnBlocks: false,
  hideBlocker: false,
  queueEvents: true,
})

const pokerTableGameState = (self) => ({

  testValue: '',
  testArray: [],
  testObject: {},

  // Table event queue
  eventQueue: [],

  // Table state (constants)
  gameTitle: '',
  gameNumberOfSeats: 2,
  gameNumberOfCards: 2,
  gameMinBuyIn: 0,
  gameMaxBuyIn: 0,

  // Table options (constants)
  gameOptionRit: false,

  // Table UI flags / info
  showRitCheckbox: false,
  showBuyInModal: false,
  chatHistory: [],
  handHistory: [],

  // Game state (core params)
  userSeats: [],
  openCards: [],
  userCards: [],
  userSeated: false,
  userInGame: false,
  userSeatId: null,
  turnSeatId: null,

  // Game state (boolean flags)
  hasRit: false,
  hasStraddle: false,

})

const pokerTableModelHooks = (self) => ({

  fireEvent: (event, params) => {
    return self.emit('model', event, params)
  },

  attachEventHandler: (eventHandler: (event: string, params: any) => void) => {
    self.connector.on('model', eventHandler)
  },

  detachEventHandler: () => {
    self.connector.removeAllListeners('model')
  },

  // We have to use 'afterAttach' instead of 'afterCreate' to use the 'self.env'
  afterAttach: flow(function*() {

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
      self.setConnected(true)
      self.setInitialized(false)
      self.setHideBlocker(true)
    })

    self.connector.on('disconnect', () => {
      self.setConnected(false)
      self.setInitialized(false)
      self.setHideBlocker(false)
    })

    self.connector.attachEventHandler((event, params) => {
      console.log('Model received an event: ', event, params)
      // applyPatch(self, params) // Apply updates
      self.applyPatch(params)
      self.fireEvent(event, params) // Pass through
    })

    self.connector.connect()

    // leaveSeat -> onJoinSeat
    // userJoinGame -> onFreeSeat
    // postBlindStatus -> setPostBlindStatus
    // showChatMessage -> setChatMessageDetails
    // seatInfo
    // lastUserTurnDetails
    // advancePlayerAction
    // showSpinner
    // winnerInfo
    // showRebuy
    // sitOutDetails
    // tableInitData
    // reserveSeat
    // topUpDetails
    // tableUsersProfitLoss
    // userStatistics
    // tableInfo
    // tourneyMessage
    // joinedTableInfo
    // showAddOnDetails
    // topUpAvailability
    // dealCards
    // userTurnDetails
    // flopValue
    // updatePlayerNotes
    // resetGameTable
    // seatInfo
    // cancelReservedSeat
    // sitOutAction
    // reservedTimerAction
    // waitingList

    // self.connector.attachEventHandler((event, data) => {
    //   console.log(event, JSON.stringify(data))
    // })

  }),

  beforeDestroy: flow(function*() {

    // FIXME: Do we need a condition here?
    //   E.g. `if (self.userSeated || self.userInGame)`
    yield self.connector.quit()
    self.connector.disconnect()

  }),

})

const pokerTableSetActions = (self) => ({

  testChangeValue: () => { self.testValue = Date.now() + '' },
  testChangeArray: () => { self.testArray.push(Date.now()) },
  testChangeObject: () => { self.testObject[Date.now()] = Date.now() },

  connect: () => {
    self.connector.connect()
  },
  setConnected: (value: boolean) => {
    self.connected = value
  },

  setInitialized: (value: boolean) => {
    self.initialized = value
  },

  setPointsReady: (value: boolean) => {
    self.pointsReady = value
  },

  setSpawnBlocks: (value: boolean) => {
    self.spawnBlocks = value
  },

  setHideBlocker: (value: boolean) => {
    self.hideBlocker = value
  },

  setQueueEvents: (value: boolean) => {
    if (value !== self.queueEvents) {
      self.queueEvents = value
    }
  },

})

const pokerTableViews = (self) => ({

  get c(): TableConnector {
    return self.connector
  },

  get isReady() {
    return self.connected && self.initialized && self.pointsReady && self.spawnBlocks && self.hideBlocker
  },

  get isActive() {
    return self.rootStore.PokerTables.activeTable === self
  },

  get isAudible() {
    return self.isActive && self.rootStore.PokerTables.shouldHideBlocker && !self.rootStore.PokerTables.blockerVisible
  },

  get tableTabCards() {
    return self.userCards && self.userCards.length ? self.userCards : null
  },

  get tableTabTimer() {
    return self.userInGame && self.seatId === self.turnSeatId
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
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
