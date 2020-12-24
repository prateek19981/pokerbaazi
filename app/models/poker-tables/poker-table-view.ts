import { Instance, flow, isAlive, types, applyPatch, detach, destroy } from 'mobx-state-tree'
import { TableConnector } from '@services'
import { RootStore } from '@models'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { translate } from '../../i18n'
import EventEmitter from "events"
import { getEventExpiry } from '../../screens/poker-table-view/poker-table-view.config'

const EVENT_EXEC_TIMEOUT = 5000

export enum CONNECT_STATUS {
  DISCONNECT = 0,
  RECONNECTING = 1,
  CANNOT_CONNECT = 2,
  CONNECTED = 3,
  ERROR = 4,
}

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

const PokerTablePlayerDetails = types.model({
  rank: types.number,
  walletAmount: types.number,
  userName: types.string,
  bountyAmount: types.number,
  status: types.number,
})

const PokerTableDetails = types.model({
  playerCount: types.number,
  status: types.number,
  maxStake: types.number,
  minStake: types.number,
  tourneyId: types.number,
  tableId: types.number,
  tableName: types.string,
})

const PokerTablePrizeDetails = types.model({
  label: types.string,
  visible: types.boolean,
  value: types.string,
})

const PokerTableStakeDetails = types.model({
  level: types.number,
  levelPeriod: types.number,
  smallBlind: types.number,
  bigBlind: types.number,
  ante: types.number,
})

const PokerTableWinnerDetails = types.model({
  rank: types.number,
  playerName: types.string,
  winAmount: types.number,
})

const PokerTableTourneyDetails = types.model({
  prizeAmount: types.number,
  reEntries: types.number,
  status: types.number,
  averageStake: types.number,
  smallestStake: types.number,
  largestStake: types.number,
  lateRegEndTime: types.number,
  lateRegAvailable: types.boolean,
  nextLevelIn: types.number,
  nextLevel: types.number,
  tourneyStatus: types.number,
  tourneyName: types.string,
  currentLevel: types.string,
  paidPlayers: types.number,
  entrants: types.number,
  isBounty: types.boolean,
  rank: types.string,
  playersEliminated: types.number,
  bountyCollected: types.number,
})

const PokerTableTourneyStakeModel = types.model({
  level: types.number,
  levelPeriod: types.number,
  smallBlind: types.number,
  bigBlind: types.number,
  ante: types.number,
})

const PokerTableMiniTourneyModel = types.model({
  tourneyDetails: PokerTableTourneyDetails,
  prizeList: types.array(PokerTablePrizeDetails),
  stakeDetails: types.array(PokerTableStakeDetails),
  playerEntriesList: types.maybeNull(types.array(PokerTablePlayerDetails)),
  tableList: types.maybeNull(types.array(PokerTableDetails)),
  winnerList: types.maybeNull(types.array(PokerTableWinnerDetails)),
})

const PokerTableMessagesModel = types.model({
  id: types.number,
  message: types.string,
  headerLabel: types.string,
  time: types.maybeNull(types.number), // In secs
  hideMessage: types.boolean,
  isAddOn: types.maybe(types.boolean)
})

const PokerTableTourneyWinnerModel = types.model({
  rank: types.number,
  amount: types.number,
  isBounty: types.boolean,
})

const PokerTableTourneyBreakModel = types.model({
  isAddOn: types.boolean,
  message: types.string,
  time: types.maybeNull(types.number) // In secs
})

const PokerTableReBuyDetails = types.model({
  balance: types.number,
  reBuyAmount: types.number,
  doubleReBuyAmount: types.maybe(types.number),
  reBuyChips: types.maybe(types.number),
  isDoubleRebuy: types.boolean,
  isAuto: types.boolean,
  isReBuyAllowed: types.boolean,
  time: types.number,
  message: types.string
})

const PokerTableAddOnDetails = types.model({
  balance: types.number,
  addOnAmount: types.number,
  isAddOnAllowed: types.boolean,
  message: types.string,
  addOnChips: types.number,
})

const PokerTableBountyDetails = types.model({
  earnedBountyAmount: types.number,
  eliminatedUsersCount: types.number,
  isBounty: types.boolean,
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
  willDestroy: false,
  forceActive: false,

  connectStatus: -1,

  initialized: false,
  pointsReady: false,
  blocksReady: false,
  blocksVisible: false,
  hideBlocker: false,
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

  /** @param gameOptionRitChecked: {types.boolean} */
  gameOptionRitChecked: false,

  /** @param gameOptionStraddleChecked: {types.boolean} */
  gameOptionStraddleChecked: false,

  /** @param gameOptionAutoReBuyChecked: {types.boolean} */
  gameOptionAutoReBuyChecked: false,

  /** @param gameOptionAutoDoubleReBuyChecked: {types.boolean} */
  gameOptionAutoDoubleReBuyChecked: false,

  /** @param gameOptionAutoAddOnChecked: {types.boolean} */
  gameOptionAutoAddOnChecked: false,

  /** @param gamePostBlind: {types.boolean} */
  gamePostBlind: false,

  // Table UI flags / info

  /** @param gameRitAllowed: {types.boolean} */
  gameRitAllowed: false,

  /** @param gameStraddleAllowed: {types.boolean} */
  gameStraddleAllowed: false,

  /** @param gameReBuyAllowed: {types.boolean} */
  gameReBuyAllowed: false,

  /** @param gameAutoReBuyAllowed: {types.boolean} */
  gameAutoReBuyAllowed: false,

  /** @param gameAutoDoubleReBuyAllowed: {types.boolean} */
  gameAutoDoubleReBuyAllowed: false,

  /** @param gameAutoAddOnAllowed: {types.boolean} */
  gameAutoAddOnAllowed: false,

  /** @param showPostBlindCheckbox: {types.boolean} */
  showPostBlindCheckbox: false,

  /** @param showTableMessages: {types.boolean} */
  showTableMessages: false,

  /** @param showTableMessages: {types.boolean} */
  showTableNoBalanceMessage: false,

  /** @param showTourneyBreak: {types.boolean} */
  showTourneyBreak: false,

  /** @param showRebuy: {types.boolean} */
  showRebuy: false,

  /** @param showAddOn: {types.boolean} */
  showAddOn: false,

  /** @param showBounty: {types.boolean} */
  showBounty: false,

  /** @param showTourneyWinner: {types.boolean} */
  showTourneyWinner: false,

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

  /** @param gameStats: {PokerTableMiniTourneyModel} */
  gameMiniTourney: {},

  /** @param gameStats: {PokerTableTourneyStakeModel} */
  gameTourneyStakeDetails: [],

  /** @param openCards: {types.string[]} */
  openCards: [],

  /** @param gameTotalPotAmount: {types.integer} */
  gameTotalPotAmount: null,

  /** @param userSeated: {types.boolean} */
  userSeated: false,

  /** @param userInGame: {types.boolean} */
  userInGame: false,

  /** @param userSeatId: {types.integer} */
  userSeatId: null,

  /** @param isAutoSitout: {types.boolean} */
  isAutoSitout: false,

  /** @param currentBetAmount: {types.number} */
  currentBetAmount: 0,

  /** @param userTurnOptions: {PokerTableUserTurnOptions} */
  userTurnOptions: null,

  /** @param raiseValue: {types.number} */
  raiseValue: 0,

  /** @param minRaiseValue: {types.number} */
  minRaiseValue: 0,

  /** @param maxRaiseValue: {types.number} */
  maxRaiseValue: 1,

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

  /** @param topUpAvailabilityMessage: {types.string} */
  topUpAvailabilityMessage: '',

  /** @param topUpMessageStatus: {types.number} */
  topUpMessageStatus: null,

  /** @param gameAddOn: {types.boolean} */
  gameAddOn: false,

  /** @param addOnAvailabilityMessage: {types.string} */
  addOnAvailabilityMessage: '',

  /** @param gameTableMessagesDetails: {PokerTableMessagesModel} */
  gameTableMessagesDetails: {},

  /** @param gameTourneyWinnerDetails: {PokerTableTourneyWinnerModel} */
  gameTourneyWinnerDetails: {},

  /** @param gameReBuyDetails: {PokerTableReBuyDetails} */
  gameReBuyDetails: {},

  /** @param gameAddOnDetails: {PokerTableAddOnDetails} */
  gameAddOnDetails: {},

  /** @param gameBountyDetails: {PokerTableBountyDetails} */
  gameBountyDetails: {},

  /** @param isReBuyAllowed: {types.boolean} */
  isReBuyAllowed: false,

  /** @param reBuyAvailabilityMessage: {types.string} */
  reBuyAvailabilityMessage: '',

  /** @param isTopUpAllowed: {types.boolean} */
  isTopUpAllowed: false,

  /** @param isTopUpPending: {types.boolean} */
  isTopUpPending: false,

  /** @param isTopUpSuccess: {types.boolean} */
  isTopUpSuccess: false,

  /** @param isSitOut: {types.boolean} */
  isSitOut: false,

  /** @param isFold: {types.boolean} */
  isFolded: false,

  /** @param tourneyBreakTimer: {types.number} */
  tourneyBreakTimer: null, // This param is for tourney break time. We update this after every minute and for last minute, we update it for every sec.

  /** @param isAddOnAvailable: {types.boolean} */
  isAddOnAvailable: false, // FIXME: Remove this param once it is added to required response by BE

  /** @param gameLevel: {types.number} */
  gameLevel: null, // FIXME: Remove this param once it is added to required response by BE

  /** @param disabled: {types.boolean} */
  exitInProgress: false

  // Game state (boolean flags)
  // hasRit: types.boolean, // Conflicting with gameOptionRit && showRitCheckbox.
  // hasStraddle: types.boolean, // Conflicting with gameOptionStraddle && showStraddleCheckbox.

})

const pokerTableModelHooks = (self) => ({

  afterAttach: flow(function*() {

    // console.log(Date.now(), 'PokerTableView::afterAttach, roomId: ', self.roomId)

    self.events = new EventEmitter.EventEmitter()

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
        self.setInitialized(false)
        self.setConnectStatus(CONNECT_STATUS.CONNECTED)
      }
    })

    self.connector.on('disconnect', () => {
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.DISCONNECT)
        self.events.emit('model', 'table-disconnect', { timestamp: null })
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

    self.connector.on('error', () => {
      if (isAlive(self)) {
        self.setConnectStatus(CONNECT_STATUS.ERROR)
      }
    })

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

  connect: flow(function*() {
    try {
      yield self.connector.connect()
    } catch {}

    // Flags are set in socket handlers.
    // See error, connected, disconnect.
  }),

  initialize: flow(function*() {
    yield self.connector.init()
  }),

  exit: flow(function*() {

    // Tell server player is leaving, but only
    // if player is sitting at the game table.
    if (self.userSeated || self.userInGame) {
      // Note that table quit request is returning a corrupt JSON,
      // so we need to wrap this into a try/catch. Issue has been
      // reported to the backend team.
      try { yield self.c.quit() } catch (err) {}
    }

  }),

  destroy: flow(function*() {
    delete self.connector
    destroy(self)
  }),

})

const pokerTableEventQueue = (self) => ({

  clearEventQueue: () => {
    self.eventQueue.splice(0, self.eventQueue.length)
  },

  addEventToQueue: (type: string, params?: any) => {

    // Remove previous spinner animation event because only latest spinner will be required
    if (type === 'table-spinner-timing-show') {
      const index = self.eventQueue.findIndex(event => event.type === 'table-spinner-timing-show')
      self.eventQueue.splice(index, 1)
    }

    self.eventQueue.push({ type, params })
  },

  executeEventQueue: (drainMode = false) => {
    let count = 0
    if (drainMode) {
      while (true) {
        const index = self.eventQueue.findIndex(e => (e.params.timestamp < (Date.now() - (getEventExpiry(e) || 0))))
        const event = index >= 0 ? self.eventQueue.splice(index, 1)[0] : null

        if (event) self.events.emit('model', event.type, { ...event.params, timestamp: null }); else break
        count++
      }

      if (count > 0) console.log(`Drained ${count} events, roomId: ${self.roomId}`)

    } else {
      while (self.eventQueue.length > 0) {
        const event = self.eventQueue.splice(0, 1)[0] // shift() - LIFO STACK
        self.events.emit('model', event.type, { ...event.params })
        count++
      }
      if (count > 0) console.log(`Executed ${count} events, roomId: ${self.roomId}`)
    }
  },

  executeInitEvent: () => {
    const index = self.eventQueue.findIndex(e => (e.type === 'table-init'))
    const event = index >= 0 ? self.eventQueue.splice(index, 1)[0] : null
    if (event) self.events.emit('model', event.type, { ...event.params, timestamp: null })
  },

  attachQueueHandler: (eventHandler: (event: string, params: any) => void) => {
    self.events.on('model', eventHandler)
  },

  detachQueueHandler: () => {
    self.events.removeAllListeners('model')
  },

  handleEvent: (type, event, params) => {

    // REALTIME EVENTS FROM THE CONNECTOR
    // const time = Date.now() - params.timestamp
    // console.log(`Event [${table.id}/${time}/${type}]: `, JSON.stringify(params))

    // Update table model immediately, queue is for animations only.
    if (type === 'data') {
      self.updateModel(event, params)

      // After handling tale-init, we're initialized.
      // Note that table-init is still in the queue
      // and will only execute in the end of table
      // initialization.
      if (event === 'table-init' && !self.initialized)
        self.setInitialized(true)

    } else if (type === 'animation') {

      // Ignore any events before table-init is received.
      if (event !== 'table-init' && !self.initialized)
        return

      // Reset event queue upon receiving table-reset, but
      // still process the event.
      if (event === 'table-reset')
        self.clearEventQueue()

      if (self.isReady &&
        !self.isActive &&
        !self.rootStore.PokerTables.isTableExitInProgress &&
        !self.rootStore.PokerTables.isJoinSimilarInProgress
      ) {
        self.executeEventQueue(true)
      }

      if ((
        !self.isReady ||
        !self.isActive ||
        !self.blocksVisible ||
        self.rootStore.PokerTables.isTableExitInProgress ||
        self.rootStore.PokerTables.isJoinSimilarInProgress
      ) && event !== 'table-reset') {
        // console.log(`RoomId: ${self.roomId} - ${event} - QUEUE`, self.isReady, self.isActive)
        self.addEventToQueue(event, params)
      } else {
        // console.log(`RoomId: ${self.roomId} - ${event} - PROCESS`, self.isReady, self.isActive)
        self.events.emit('model', event, params)
      }
    }
  },

  updateModel: (event, params) => {

    const time = Date.now() - params.timestamp

    if (params) {
      Object.keys(params).forEach(key => { self[key] = params[key] })
    }

    if (event === 'table-chat-message') {
      self.chatHistory = [...self.chatHistory, params.chatMessage]
    }

    else if (event === 'table-winner') {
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

      if (self.userSeated && self.showPostBlindCheckbox && !self.isTourney) {
        self.postBlind()
      }
    }

    else if (event === 'table-show-cards') {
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
    }

    else if (event === 'table-join-seat') {
      self.userSeats.push(params.joinSeat)
    }

    else if (event === 'table-free-seat') {
      const userPosition = self.userSeats.findIndex(user => user.seatId === params.seatId)
      self.userSeats.splice(userPosition, 1)
    }

    else if (event === 'table-reset') {
      const userSeatIndex = self.userInGame ? self.userSeats.findIndex(user => user.seatId === self.userSeatId) : -1
      if (userSeatIndex >= 0) { // Added this quick fix condition to prevent error 'seats[userPosition].cards is undefined' sometimes.
        const seats = [...self.userSeats]
        seats[userSeatIndex].cards = []
        self.userSeats = [...seats]
      }
    }

    else if (event === 'table-bet-chips') {
      if (params.betChipsInfo) {
        const user = params.betChipsInfo.find(user => user.seatId === self.userSeatId)
        if (user) self.currentBetAmount = user.amount // Why to store current bet amount ? We are not using it anywhere.

        params.betChipsInfo.forEach(user => {
          const userIndex = self.userSeats.findIndex(userInfo => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            self.userSeats[userIndex].stake = user.balance
          }
        })

      }
    }

    else if (event === 'table-block-user') {
      self.reserveSeatMessage = 'Please join another table as some one has already joined this table with the same IP address.'
    }

  },

})

const pokerTableSetActions = (self) => ({

  setConnectStatus: (value: number) => {
    if (self.connectStatus !== value) self.connectStatus = value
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

  toggleRit: () => {
    self.gameOptionRitChecked = !self.gameOptionRitChecked
    self.c.setRit(self.gameOptionRitChecked)
  },

  toggleStraddle: () => {
    self.gameOptionStraddleChecked = !self.gameOptionStraddleChecked
    self.c.setStraddle(self.gameOptionStraddleChecked)
  }

})

const pokerTableUpdateModal = (self) => ({

  getUserTopUpAvailability: flow(function*(seatId: number, override: number) {
    const data = yield self.c.getUserTopUpAvailability(seatId, override)
    Object.keys(data).forEach(key => { self[key] = data[key] })
    return data
  }),

  getGameHandHistory: flow(function*() {
    const data = yield self.c.getGameHandHistory()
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

  getUserStatistics: flow(function*() {
    const data = yield self.c.getUserStatistics()
    Object.keys(data).forEach(key => { self[key] = data[key] })
  }),

  getMiniTourneyDetails: flow(function*() {
    const data = yield self.c.getTourneyDetails(self.tourneyId, self.gameType)
    Object.keys(data).forEach(key => { self[key] = data[key] })
  }),

  getUserAddOnAvailability: flow(function*(override: number) {
    yield self.c.getUserAddOnAvailability(self.userSeatId)
    // Object.keys(data).forEach(key => { self[key] = data[key] })
    // return data
  }),

  topUpUserChips: flow(function*(topUpAmount: number) {
    self.isTopUpSuccess = false
    self.isTopUpPending = true
    yield self.c.topUpUserChips(topUpAmount)
  }),

  sendChatMessage: flow(function*(msg: string) {
    yield self.c.sendChatMessage(msg)
  }),

  joinGame: flow(function*(seatId: number, buyInAmount: number, extraParam: any) {
    yield self.c.joinGame(seatId, buyInAmount, extraParam)
  }),

  spectateTourneyTable: flow(function*(roomId: number, gameType: number) {
    const data = yield self.c.spectateTourneyTable(roomId, gameType)
    if (data && data.maxPlayers <= 8) {
      return data
    } else {
      console.warn('Current app does not support 9-player tables!')
    }
  }),

  reJoinTable: flow(function*() {
    if (self.isAutoSitout) {
      yield self.c.showNoBalancePopUp(self.userSeatId)
    } else {
      yield self.c.userSitOut(false, 1)
    }
  }),

  postBlind: flow(function*() {
    yield self.c.setWaitForBigBlindState(self.gamePostBlind, self.userSeatId)
    yield self.c.setWaitForBigBlindTurn(self.gamePostBlind)
  }),

  reBuyChips: flow(function*() {
    yield self.c.reBuyChips()
  }),

  autoReBuyChips: flow(function*(isDoubleReBuy: boolean, isFinalReBuy: boolean, isLeaveTourney: boolean) {
    yield self.c.autoReBuyUserChips(isDoubleReBuy, isFinalReBuy, isLeaveTourney)
  }),

  addOnChips: flow(function*() {
    yield self.c.addOnChips()
  }),

  setAutoReBuy: flow(function*(value: number, isDoubleReBuy: boolean) {
    if (isDoubleReBuy) self.gameOptionAutoDoubleReBuyChecked = !self.gameOptionAutoDoubleReBuyChecked
    else self.gameOptionAutoReBuyChecked = !self.gameOptionAutoReBuyChecked

    yield self.c.setAutoRebuy(value, isDoubleReBuy)
  }),

  setAutoAddOn: flow(function*(value: number) {
    self.gameOptionAutoAddOnChecked = !self.gameOptionAutoAddOnChecked
    yield self.c.setAutoAddOn(value)
  }),

  setReserveSeatMessage: (value: string) => {
    if (value !== self.reserveSeatMessage) self.reserveSeatMessage = value
  },

  setCurrentBetAmount: (value: number) => {
    if (value !== self.currentBetAmount) self.currentBetAmount = value
  },

  setShowReBuy: (value: boolean) => {
    if (value !== self.showRebuy) self.showRebuy = value
  },

  setShowAddOn: (value: boolean) => {
    if (value !== self.showAddOn) self.showAddOn = value
  },

  setGamePostBlind: (value: boolean) => {
    if (value !== self.gamePostBlind) self.gamePostBlind = value
  },

  setShowTourneyBreak: (value: boolean) => {
    if (value !== self.showTourneyBreak) self.showTourneyBreak = value
  },

  setShowBounty: (value: boolean) => {
    if (value !== self.showBounty) self.showBounty = value
  },

  setShowTourneyWinner: (value: boolean) => {
    if (value !== self.showTourneyWinner) self.showTourneyWinner = value
  },

  setHandHistory: () => {
    self.handHistory = []
  },

  setTableMessagesDetails: (value: boolean) => {
    self.gameTableMessagesDetails = {}
    if (value !== self.showTableMessages) self.showTableMessages = value
  },

})

const fixedMin = 0
const fixedMax = 1000

const pokerTableRaiseActions = self => ({

  setRaiseLabelRange: (min, max) => {
    self.minRaiseValue = Math.ceil(min)
    self.maxRaiseValue = Math.ceil(max)
  },

  getRaiseValueFromSliderValue: (value) => {
    const factor = (self.maxRaiseValue - self.minRaiseValue) / fixedMax
    return Math.ceil(factor * value + self.minRaiseValue)
  },

  getRaiseSliderValue: () => {
    const factor = fixedMax / (self.maxRaiseValue - self.minRaiseValue)
    return Math.ceil(factor * (self.raiseValue - self.minRaiseValue))
  },

  validateRaiseValue: (value: number) => {
    if (value < self.minRaiseValue) { value = self.minRaiseValue }
    else if (value > self.maxRaiseValue) { value = self.maxRaiseValue }
    else { value = Math.ceil(value) }

    return value
  },

  setRaiseValue: (value: number) => { self.raiseValue = value },

  onSliderIncrease: () => {
    const value = self.validateRaiseValue(self.raiseValue + self.gameBigBlind)
    self.setRaiseValue(value)
  },

  onSliderDecrease: () => {
    const value = self.validateRaiseValue(self.raiseValue - self.gameBigBlind)
    self.setRaiseValue(value)
  },

  onRaisePresetPress: (index: number) => {
    const { preFlopLabels, postFlopLabels } = self.rootStore.PokerTables.pokerTableSettings
    if (self.flopState === 'preFlop') {
      const value = self.validateRaiseValue(preFlopLabels[index] * self.gameBigBlind)
      self.setRaiseValue(value)
    } else {
      const value = self.validateRaiseValue((postFlopLabels[index] / 100) * self.gameTotalPotAmount)
      self.setRaiseValue(value)
    }
  },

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

  get connected() {
    return self.connectStatus === CONNECT_STATUS.CONNECTED
  },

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
      self.rootStore.PokerTables.activeTable === self // Should ONLY play sounds for an active table
  },

  get tableTabCards() {
    const userCards = self.userSeats.find(user => user.seatId === self.userSeatId)?.cards || []
    return self.userInGame && userCards.length ? userCards : null
  },

  get tableTabTimer() {
    return self.userInGame ? self.userSeatId === self.turnSeatId : null
  },

  get gameTitle() {
    return self.gameId ? translate(`gameVariants.variant-${self.gameId}`).toUpperCase() : ''
  },

  get isTourney() {
    return self.lobbyId !== 1
  }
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
  .actions(pokerTableEventQueue)
  .actions(pokerTableSetActions)
  .actions(pokerTableUpdateModal)
  .actions(pokerTableRaiseActions)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
