import { Instance, flow, types, applyPatch } from 'mobx-state-tree'
import { TableConnector } from '@services'
import { RootStore } from '@models'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { translate } from '../../i18n'

const PokerTableEventModel = types.model({
  event: types.string,
  params: types.frozen(),
  timestamp: types.integer,
})

const PokerTableChatHistoryItemModel = types.model({
  seatId: types.integer,
  avatarId: types.number,
  username: types.string,
  message: types.string,
  timestamp: types.integer,
})

const PokerTableHandHistoryPlayerDetails = types.model({
  username: types.string,
  winningAmount: types.integer,
  winType: types.string,
  cardFlip: types.boolean,
  userCards: types.array(types.string),
  userPosition: types.string
})

const PokerTableHandHistoryUserAction = types.model({
  username: types.string,
  userAction: types.string,
  userPosition: types.string,
  amount: types.integer,
  time: types.string
})

const PokerTableHandHistoryRoundDetails = types.model({
  preFlop: types.array(PokerTableHandHistoryUserAction),
  flop: types.array(PokerTableHandHistoryUserAction),
  turn: types.array(PokerTableHandHistoryUserAction),
  river: types.array(PokerTableHandHistoryUserAction)
})

const PokerTableHandHistoryItemModel = types.model({
  handId: types.integer,
  numberOfPlayers: types.integer,
  hasRit: types.boolean,
  numberOfHoleCards: types.integer,
  communityCards: types.array(types.string),
  communityCardsRIT: types.array(types.string),
  playerDetails: types.array(PokerTableHandHistoryPlayerDetails),
  roundDetails: PokerTableHandHistoryRoundDetails,
  timestamp: types.integer,
})

const PokerTableUserNoteModel = types.model({
  username: types.string,
  color: types.integer,
  notes: types.string,
})

const PokerTableUserSeatModel = types.model({
  seatId: types.integer,
  userId: types.number,
  avatarId: types.number,
  username: types.string,
  stake: types.number, // balance
  level: types.string,
  state: types.maybeNull(types.string), // caption
  cards: types.array(types.string),
})

const PokerTableSitOutModel = types.model({
  sitOutAll: types.boolean,
  sitOutTourney: types.boolean,
  sitOutNextHand: types.boolean,
  sitOutNextBB: types.boolean,
  sitOutCash: types.boolean,
})

const PokerTableWaitingListDetailsModel = types.model({
  showCheckbox: types.boolean,
  joined: types.boolean,
  userPosition: types.integer,
})

const PokerTablePotsDetailsModel = types.model({
  totalPotAmount: types.integer,
  splitPotAmountList: types.array(types.integer),
})

const PokerTableGameChipsDetailsModel = types.model({
  seatId: types.integer,
  amount: types.integer,
})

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

  // Table event queue
  //
  // [{
  //   event: types.string,
  //   params: types.frozen(),
  //   timestamp: types.integer,
  // }]
  //
  eventQueue: [],

  // Table state (constants)
  gameNumberOfSeats: types.integer,
  gameNumberOfCards: types.integer,
  gameMinBuyIn: types.number,
  gameMaxBuyIn: types.number,
  gameAntiBankingTime: types.number,
  gameAnonymous: types.boolean,
  gameBigBlind: types.number,
  gameSmallBlind: types.number,
  gameChips: types.array(PokerTableGameChipsDetailsModel),

  // Table options (constants)
  gameOptionRit: types.boolean,
  gameOptionStraddle: types.boolean,
  gameShowPostBlind: types.boolean,

  // Table UI flags / info
  showRitCheckbox: types.boolean,
  showStraddleCheckbox: types.boolean,
  showPostBlindCheckbox: types.boolean,
  // showBuyInModal: types.boolean, // This flag should be in poker-modals.
  sitOutOptions: PokerTableSitOutModel,
  chatHistory: types.array(PokerTableChatHistoryItemModel),
  handHistory: types.array(PokerTableHandHistoryItemModel),
  waitingList: types.array(PokerTableWaitingListDetailsModel),
  gamePots: types.array(PokerTablePotsDetailsModel),

  // Game state (core params)
  userNotes: types.array(PokerTableUserNoteModel),
  userSeats: types.array(PokerTableUserSeatModel),
  openCards: types.array(types.string),
  userCards: types.array(types.string),
  // dealCards: types.array(types.string),
  userSeated: types.boolean,
  userInGame: types.boolean,
  userSeatId: types.maybeNull(types.integer),
  userState: types.string,
  turnSeatId: types.maybeNull(types.integer),
  dealSeatId: types.maybeNull(types.integer),
  flopState: types.string,

  // Game state (boolean flags)
  // hasRit: types.boolean, // Conflicting with gameOptionRit && showRitCheckbox.
  // hasStraddle: types.boolean, // Conflicting with gameOptionStraddle && showStraddleCheckbox.

})

const pokerTableModelHooks = (self) => ({

  afterAttach: flow(function*() {

    console.log('PokerTableView::afterAttach: ', self.roomId)

    self.connector = self.env.getTableConnector(
      self.gameType,
      self.roomId,
      self.gameId,
      self.tourneyId,
      self.lobbyId,
      self.serverId,
      self.serverUrl,
    )

    self.connector.on('error', (data) => {
      console.log('Connection error: ', data)
    })

    self.connector.on('connected', () => {
      // console.log('Table connected: ', self.roomId)
      self.setConnected(true)
      self.setInitialized(false)
    })

    self.connector.on('disconnect', () => {
      // console.log('Table disconnect: ', self.roomId)
      self.setConnected(false)
      self.setInitialized(false)
    })

    // self.connector.connect()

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

  beforeDetach: flow(function*() {

    console.log('PokerTableView::beforeDetach: ', self.roomId)

  }),

  connect: flow(function*() {
    yield self.connector.connect()
  }),

  initialize: flow(function*() {
    yield self.connector.init()
    self.setInitialized(true)
  }),

})

const pokerTableSetActions = (self) => ({

  setConnected: (value: boolean) => {
    if (self.connected !== value) self.connected = value
  },

  setInitialized: (value: boolean) => {
    if (self.initialized !== value) self.initialized = value
  },

  setPointsReady: (value: boolean) => {
    if (self.pointsReady !== value) self.pointsReady = value
  },

  setSpawnBlocks: (value: boolean) => {
    if (self.spawnBlocks !== value) self.spawnBlocks = value
  },

  setHideBlocker: (value: boolean) => {
    if (self.hideBlocker !== value) self.hideBlocker = value
  },

  setQueueEvents: (value: boolean) => {
    if (value !== self.queueEvents) self.queueEvents = value
  },

})

const pokerTableUpdateMain = (self) => ({

  updateMain: (event, params) => {

    const time = Date.now() - params.timestamp

    if (event === 'table-init') {

      self.gameNumberOfSeats = params.gameState.gameNumberOfSeats
      self.gameNumberOfCards = params.gameState.gameNumberOfCards

    }

    if (event === 'table-ui') {

      // Update game-table UI flags and values

    }

  },

})

const pokerTableViews = (self) => ({

  get c(): TableConnector {
    return self.connector
  },

  get isReconnecting() {
    return !self.connected && self.hideBlocker
  },

  get isReady() {
    return self.connected && self.initialized && self.pointsReady && self.spawnBlocks && self.hideBlocker
  },

  get isActive() {
    return self.rootStore.PokerTables.activeTable === self
  },

  get isAudible() {
    return self.isActive && self.rootStore.PokerTables.isReady && !self.rootStore.PokerTables.blockerVisible
  },

  get tableTabCards() {
    return self.userCards && self.userCards.length ? self.userCards : null
  },

  get tableTabTimer() {
    return self.userInGame && self.seatId === self.turnSeatId
  },

  get gameTitle() {
    return translate(`gameVariants.variant-${self.gameId}`).toUpperCase()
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
  .actions(pokerTableUpdateMain)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
