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
  userPosition: types.string,
  holeCards: types.array(types.string),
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
  totalPot: types.integer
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

const PokerTableUserRaiseOption = types.model({
  min: types.number,
  max: types.number,
})

const PokerTableUserTurnOptions = types.model({
  callAmount: types.number,
  fold: types.boolean,
  check: types.boolean,
  raise: PokerTableUserRaiseOption,
})

const PokerTableUserAdvanceTurnOptions = types.model({
  roundMaxBet: types.number,
  advanceBet: types.number,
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
  usersCount: types.integer,
})

const PokerTableGameChipsDetailsModel = types.model({
  seatId: types.integer,
  amount: types.integer,
})

const PokerTableProfitLossModel = types.model({
  username: types.string,
  userId: types.number,
  profit: types.number,
  buyIn: types.number
})

const PokerTableStatsModel = types.model({
  numberOfPlayedHands: types.number,
  wonHands: types.number,
  profit: types.number,
  showDown: types.number,
  noShowDown: types.number,
  flopSeen: types.number,
  flopSeenOnSB: types.number,
  flopSeenOnBB: types.number,
  flopSeenOther: types.number,
  totalBuyin: types.number,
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

  /** @param eventQueue: {PokerTableEventModel[]} */
  eventQueue: [],

  // Table state (constants)
  /** @param gameNumberOfSeats: {types.integer} */
  gameNumberOfSeats: 0,

  /** @param gameNumberOfCards: {types.integer} */
  gameNumberOfCards: 0,

  /** @param gameMinBuyIn: {types.number} */
  gameMinBuyIn: 0,

  /** @param gameMaxBuyIn: {types.number} */
  gameMaxBuyIn: 0,

  /** @param gameAntiBankingTime: {types.number} */
  gameAntiBankingTime: 0,

  /** @param gameAnonymous: {types.boolean} */
  gameAnonymous: false,

  /** @param gameBigBlind: {types.number} */
  gameBigBlind: 0,

  /** @param gameSmallBlind: {types.number} */
  gameSmallBlind: 0,

  /** @param gameChips: {PokerTableGameChipsDetailsModel[]} */
  gameChips: types.array(PokerTableGameChipsDetailsModel),

  // Table options (constants)
  /** @param gameOptionRit: {types.boolean} */
  gameOptionRit: false,

  /** @param gameOptionStraddle: {types.boolean} */
  gameOptionStraddle: false,

  /** @param gameShowPostBlind: {types.boolean} */
  gameShowPostBlind: false,

  // Table UI flags / info
  /** @param showRitCheckbox: {types.boolean} */
  showRitCheckbox: false,

  /** @param showStraddleCheckbox: {types.boolean} */
  showStraddleCheckbox: false,

  /** @param showPostBlindCheckbox: {types.boolean} */
  showPostBlindCheckbox: false,

  /** @param gameshowRebuy: {types.boolean} */
  gameShowRebuy: false,

  /** @param sitOutOptions: {PokerTableSitOutModel} */
  sitOutOptions: {},

  /** @param chatHistory: {PokerTableChatHistoryItemModel[]} */
  chatHistory: [],

  /** @param handHistory: {PokerTableHandHistoryItemModel[]} */
  handHistory: [],

  /** @param waitingListDetails: {PokerTableWaitingListDetailsModel} */
  waitingListDetails: null,

  /** @param gamePots: {types.integer[]} */
  gamePots: [], // types.array(types.integer)

  // Game state (core params)
  /** @param userNotes: {PokerTableUserNoteModel[]} */
  userNotes: [],

  /** @param userSeats: {PokerTableUserSeatModel[]} */
  userSeats: [],

  /** @param gameStats: {PokerTableProfitLossModel} */
  userProfitLossList: [],

  /** @param gameStats: {PokerTableStatsModel} */
  gameStats: {},

  /** @param openCards: {types.string[]} */
  openCards: [],

  // dealCards: types.array(types.string),

  /** @param gameTotalPotAmount: {types.integer} */
  gameTotalPotAmount: null,

  /** @param userSeated: {types.boolean} */
  userSeated: false,

  /** @param userInGame: {types.boolean} */
  userInGame: false,

  /** @param userSeatId: {types.integer} */
  userSeatId: null,

  /** @param userState: {types.string} */
  userState: '',

  /** @param userState: {types.number} */
  currentBetAmount: 0,

  /** @param userTurnOptions: {PokerTableUserTurnOptions} */
  userTurnOptions: null,

  /** @param userAdvanceTurnOptions: {PokerTableUserAdvanceTurnOptions} */
  userAdvanceTurnOptions: null,

  /** @param turnSeatId: {types.integer} */
  turnSeatId: null,

  /** @param dealSeatId: {types.integer} */
  dealSeatId: null,

  /** @param flopState: {types.string} */
  flopState: null,

  /** @param userStake: {types.number} */
  userStake: 0,

  /** @param reserveSeatMessage: {types.string} */
  reserveSeatMessage: '',

  /** @param reservedSeatId: {types.number} */
  reservedSeatId: null,

  /** @param reserveTimer: {types.number} */
  reserveSeatTimer: 0,

  /** @param topUpMessage: {types.string} */
  topUpMessage: '',

  /** @param topUpAvailabilityMessage: {types.string} */
  topUpAvailabilityMessage: '',

  /** @param topUpMessageStatus: {types.number} */
  topUpMessageStatus: null,

  /** @param isTopUpAllowed: {types.boolean} */
  isTopUpAllowed: false,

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

  setReserveSeatMessage: (value: string) => {
    if (value !== self.reserveSeatMessage) self.reserveSeatMessage = value
  },

  setCurrentBetAmount: (value: number) => {
    if (value !== self.currentBetAmount) self.currentBetAmount = value
  }
})

const pokerTableUpdateMain = (self) => ({

  updateMain: (event, params) => {

    const time = Date.now() - params.timestamp

    if (params) {
      Object.keys(params).forEach(key => { self[key] = params[key] })
    }

    if (event === 'table-init') {

    } else if (event === 'table-chat-message') {

      self.chatHistory = [...self.chatHistory, params.chatMessage]

    } else if (event === 'table-winner') {

      const { userCards } = params

      if (userCards.length) {
        userCards.forEach(cardsInfo => {
          self.userSeats.forEach((user, index) => {
            if (user.seatId === cardsInfo.seatId) {
              self.userSeats[index].cards = cardsInfo.cards
            }
          })
        })
      }

    } else if (event === 'table-show-cards') {

      const { userCards } = params

      if (userCards.length) {
        userCards.forEach(cardsInfo => {
          self.userSeats.forEach((user, index) => {
            if (user.seatId === cardsInfo.seatId) {
              self.userSeats[index].cards = cardsInfo.cards
            }
          })
        })
      }

    } else if (event === 'table-join-seat') {

      self.userSeats.push(params.joinSeat)

    } else if (event === 'table-free-seat') {

      const userPosition = self.userSeats.findIndex(user => user.seatId === params.removeSeat.seatId)
      self.userSeats.splice(userPosition)

    }

    if (event === 'table-ui') {

      // Update game-table UI flags and values

    }

  },

})

const pokerTableUpdateModal = (self) => ({

  reserveSeat: flow(function*(seatId: number, isReserve: boolean) {
    const data = yield self.c.reserveSeat(seatId, isReserve)
    Object.keys(data).forEach(key => { self[key] = data[key] })
    return data
  }),

  getUserTopUpAvailability: flow(function*(seatId: number, override: number) {
    const data = yield self.c.getUserTopUpAvailability(seatId, override)
    Object.keys(data).forEach(key => { self[key] = data[key] })
    return data
  }),

  topUpUserChips: flow(function*(topUpAmount: number) {
    const data = yield self.c.topUpUserChips(topUpAmount)
    Object.keys(data).forEach(key => { self[key] = data[key] })
    return data
  }),

  getGameHandHistory: flow(function*() {
    const data = yield self.c.getGameHandHistory()
    Object.keys(data).forEach(key => { self[key] = data[key] })
    return data
  }),

  getUserStatistics: flow(function*() {
    const data = yield self.c.getUserStatistics()
    Object.keys(data).forEach(key => { self[key] = data[key] })
    return data
  }),

  getProfitLossDetails: flow(function*() {
    const data = yield self.c.getProfitLossDetails()
    Object.keys(data).forEach(key => { self[key] = data[key] })
    return data
  }),

  updatePlayerNotes: flow(function*(username: string, note: string, color: string) {
    const data = yield self.c.updatePlayerNotes(username, note, color)
    Object.keys(data).forEach(key => { self[key] = data[key] })
    return data
  }),

  sendChatMessage: flow(function*(msg: string) {
    yield self.c.sendChatMessage(msg)
  }),

  joinGame: flow(function*(seatId: number, buyInAmount: number, extraParam: any) {
    yield self.c.joinGame(seatId, buyInAmount, extraParam)
  }),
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
    return self.userInGame ? self.userSeats.find(user => user.seatId === self.userSeatId)?.cards : null
  },

  get tableTabTimer() {
    return self.userInGame && self.userSeatId === self.turnSeatId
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
  .actions(pokerTableUpdateModal)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
