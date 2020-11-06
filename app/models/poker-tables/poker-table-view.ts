import { flow, Instance, types } from 'mobx-state-tree'
import { TableConnector } from '@services'
import SocketClient from 'socket.io-client'
import EventEmitter from 'events'
import { animationEvents } from './../../services/connector-ws/connector'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { getGameVariant } from '../../utils/game'
import { RootStore } from '@models'
import { hash } from '@utils'

const EVENT_MAX_AGE = 5000 // In miliseconds

// Sit out options in a table drawer menu
const sitOutMap = {
  sitOutAll: false,
  sitOutTourney: false,
  sitOutNextHand: false,
  sitOutNextBB: false,
  sitOutCash: false,
}

// FIXME: Implement following EXPLICIT table lifecycle flow:
//
//   - 01. Accepting tableId(s) as a parameter to PokerTableMain
//   - 02. Create new PokerTableView model instances and add them to openTables
//   - 03. Attach event listeneres to the connector instance
//     - 04. Connect game table socket -> setConnected(true)
//       - 05. Attach event listeneres to PokerTableView instance
//         - 06. Send game table init request -> setInitialized(true)
//           - 07. Create animation blocks -> setSpawnBlocks(true)
//             - 08. Execute queued table events (captured after init and before dom ready, no sounds, no animation)
//               - 09. Apply all event with sounds and animations in a loop
//             - 10. Enable queueing of events
//           - 11. Detach all animation blocks from the DOM (TBD)
//         - 12. Send table quit request
//       - 13. Detach event listeners from PokerTableView instance
//     - 14. Disconnect game table socket
//   - 15. Detach event listeneres from the connector instance
//   - 16. Terminate/detach PokerTableView instance

// FIXME: Add encode/decode actions to/from base64(JSON.stringify).
//  - Make sure we don't decode multiple times to extract specific values
//  - CACHE (maybe, in volatile state).
//  - HOOKS (https://mobx-state-tree.js.org/overview/hooks)
//
export const PokerTableIdModel = types.model('PokerTableIdModel', {
  id: types.string,
  roomId: types.integer,
  gameId: types.integer,
  tournamentId: types.integer,
  serverId: types.integer,
  lobbyId: types.integer,
  gameType: types.integer,
  serverURL: types.maybe(types.string),
})

const pokerTableProps = {

  // FIXME: Can we mold these two into one?
  //   https://mobx-state-tree.js.org/concepts/references
  identifier: types.identifier,
  id: PokerTableIdModel,
}

const pokerTableInstances = (self) => ({
  connector: TableConnector,
  events: EventEmitter.EventEmitter,
  socket: SocketClient,
})

const pokerTableVolatile = (self) => ({

  connected: false,
  initialized: false,
  pointsReady: false,
  spawnBlocks: false,
  hideBlocker: false,

  // FIXME: Provide a clean structure for all game table fields.

  shouldQueueEvents: true,
  isSeatInfoReceived: false,
  straddle: false,
  rit: false,
  tableInfo: { numberOfSeats: 0 },
  playerNotes: types.frozen(),
  smallBlind: 0,
  bigBlind: 0,
  isReserved: false,
  reservedSeatId: -1,
  reserveSeatActionMessage: '',
  balance: 0,
  reserveTimer: 0,
  whoseTurnSeatId: 0,
  minBuyIn: 0,
  maxBuyIn: 0,
  userProfitList: [],
  userGameStatisticsDetails: {},
  seatId: -1,
  isSeated: false,
  ritCheckBox: false,
  topUpLoad: false,
  topUpAvailabilityMessage: '',
  sitOutMap: sitOutMap,
  isPlaying: false,
  addedChips: 0,
  topUpMessage: '',
  eventQueue: [],
  allSeatsInfo: {},
  totalPotAmount: 0,
  topUpMessageStatus: 0,
  currentTurnSeatId: -2,
  tournamentMessageDetails: {},
  userCards: [],
  flopValue: types.optional(types.enumeration(['preFlop', 'postFlop']), 'preFlop'),
  isFolded: false,
  userLastBetAmount: false,
  userActions: null,
  advanceActions: null,
  handStrengthDetails: {},
  postBlindStatus: 0,
  waitingListUserIds: [],
  chatMessageDetails: [],

})

const pokerTableInitHooks = (self) => ({

  afterAttach: flow(function*() {

    // console.log('afterAttach')

    self.events = new EventEmitter.EventEmitter()
    self.connector = self.env.getTableConnector(self.id)

    // FIXME: Shouldn't we also setHideBlocker(false)?
    self.connector.on('connected', () => self.setConnected(true) || self.setInitialized(false))
    self.connector.on('disconnect', () => self.setConnected(false) || self.setInitialized(false))

    const onJoinSeat = (data) => {
      self.allSeatsInfo = {
        ...self.allSeatsInfo,
        [data.seatId]: data
      }
    }

    const onFreeSeat = (data) => {

      if (data.seatId === self.seatId) {
        self.isPlaying = false
        self.isSeated = false
        self.seatId = -1
        self.topUpLoad = false
        self.userCards = []
        self.sitOutMap = sitOutMap
        self.postBlindStatus = 0
      }

      const allSeatsInfo = { ...self.allSeatsInfo }
      delete allSeatsInfo[data.seatId]
      self.allSeatsInfo = allSeatsInfo

    }

    const setPostBlindStatus = (data) => {
      if (data && data.seatId === self.seatId && Object.entries(self.allSeatsInfo).length > 2 && self.lobbyId === 1) {
        self.postBlindStatus = data.postBlindStatus
      }
    }

    const setChatMessageDetails = (data) => {
      self.chatMessageDetails = [...self.chatMessageDetails, data]
    }

    self.connector.on('leaveSeat', onFreeSeat)
    self.connector.on('userJoinGame', onJoinSeat)
    self.connector.on('postBlindStatus', setPostBlindStatus)
    self.connector.on('showChatMessage', (data) => setChatMessageDetails(data))

    const veryImportantUpdates = (data) => {
      switch (data.eventType) {
        case 'seatInfo': {
          if (self.isSeatInfoReceived !== true) {
            self.isSeatInfoReceived = true
          }
          if ((self.seatId > -1) && data.allSeatsInfo) {
            self.isFolded = data.allSeatsInfo[self.seatId] && data.allSeatsInfo[self.seatId].caption === 'fold'
          }
          break
        }
        case 'lastUserTurnDetails': {
          if (data && (data.seatId === self.seatId)) {
            self.userLastBetAmount = data.betAmount
            self.isFolded = data.lastUserTurnAction === 'fold'
          }
          break
        }
        case 'advancePlayerAction': {
          if (data && data.userAdvanceTurnOptions) {
            const userAdvanceTurnOptions = data.userAdvanceTurnOptions
            userAdvanceTurnOptions.currentBetAmount = self.userLastBetAmount
            if (self.isPlaying && !self.isFolded && self.seatId !== +userAdvanceTurnOptions.seatId) {
              self.advanceActions = userAdvanceTurnOptions
              self.userActions = null
            } else {
              self.advanceActions = null
            }
          }
          break
        }
        case 'showSpinner': {
          if (data) {
            const { seatId, userTurnOptions, timerName } = data
            if (userTurnOptions && self.seatId === +seatId) {
              if (timerName === 'TurnTime' || ((timerName === 'ExtraTime' || timerName === 'DisconnectedTime') && !self.userActions)) {
                self.userActions = {
                  callAmount: userTurnOptions.callAmount,
                  check: userTurnOptions.check,
                  fold: userTurnOptions.fold,
                  raised: userTurnOptions.raised,
                }
              }
              self.advanceActions = null
            } else {
              self.userActions = null
            }
          }
          break
        }
        case 'winnerInfo': {
          self.userActions = null
          self.advanceActions = null
          if (self.postBlindStatus) {
            self.setWaitForBigBlindTurn(!!self.postBlindStatus)
            self.setWaitForBigBlindState(true, self.postBlindStatus === 2)
          }
          break
        }
        case 'showRebuy': {
          self.userActions = null
          self.advanceActions = null
          self.rootStore.PokerModals.setCommonModal(self.tableId)
          break
        }
      }
    }

    const animationEventsHandler = (data) => {
      data.timestamp = new Date().getTime()
      self.veryImportantUpdates(data)
      if (self.shouldQueueEvents || !self.isTableReady || !self.isSeatInfoReceived) {
        self.addEventToQueue(data.eventType, data)
      } else {
        self.events.emit(data.eventType, data)
      }
    }

    // FIXME: Get rid of this method.
    const populateFieldsFromResponse = (identifier: string, data: any) => {
      if (!data) return
      if (identifier === 'topUpDetails' && !self.isSeated) return
      else if (identifier === 'reservedTimerAction') self.showBuyInPopUp()
      for (const [key, value] of Object.entries(data)) {
        if (key === 'id') {
          Object.keys(value).forEach(key => {
            self.id[key] = value[key]
          })
          continue
        }
        if (key === 'totalPotAmount' && !value) continue
        self[key] = value
      }
    }

    const TABLE_METHODS = [
      'sitOutDetails',
      'tableInitData',
      'reserveSeat',
      'topUpDetails',
      // 'tableUsersProfitLoss',
      'userStatistics',
      'tableInfo',
      'tourneyMessage',
      'joinedTableInfo',
      'showAddOnDetails',
      'topUpAvailability',
      'dealCards',
      'userTurnDetails',
      'flopValue',
      'updatePlayerNotes',
      'resetGameTable',
      'seatInfo',
      'cancelReservedSeat',
      'sitOutAction',
      'reservedTimerAction',
      'waitingList',
    ]

    // Updating PokerTableView fields
    TABLE_METHODS.forEach((event: string) => {
      self.connector.on(event, data => populateFieldsFromResponse(event, data))
    })

    // Animation-related events
    animationEvents.forEach((event: string) => {
      self.connector.on(event, data => animationEventsHandler({ ...data, eventType: event }))
    })

    // FIXME: Can we get rid of it?
    self.socket = yield self.connector.connect()

  }),

  beforeDetach: flow(function*() {
    // console.log('beforeDetach')
    self.connector.disconnect()
    delete self.connector
  }),

})

const pokerTableViewActions = (self) => ({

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

  setShouldQueueEvents: (shouldQueueEvents: boolean) => {
    if (shouldQueueEvents !== self.shouldQueueEvents) {
      self.shouldQueueEvents = shouldQueueEvents
    }
  },

  getShouldQueueEvents: () => {
    return self.shouldQueueEvents
  },

  connect: flow(function*() {
    return yield self.connector.connect()
  }),

  disconnect: flow(function*() {
    self.connector.disconnect()
    delete self.connector
  }),

  initialize: flow(function*() {

    // FIXME: How do we update our model?
    //   - Eevent handlers or explicitly returning the result here and applying to an instance.
    //   - While applying initial state to the model, we SHOULD NOT play animation.
    //   - Should bypass event queue.

    const initTableState = yield self.connector.init(
      self.id.roomId,
      self.id.tournamentId,
      self.id.serverId,
      self.id.gameType
    )

    self.setInitialized(true)

  }),

  joinWaitingList: flow(function*(add: boolean) {
    yield self.connector.joinWaitingList(self.id.roomId, self.id.gameType, add)
  }),

  reserveSeat: flow(function*(seatId: number, reserve: boolean) {
    self.showHideBuyIn = true
    self.reserveSeatActionMessage = ''
    yield self.connector.reserveSeat(self.id.roomId, seatId, self.id.gameType, reserve)
    !reserve && (self.reserveTimer = 0)
  }),

  joinGame: flow(function*(seatId: number, buyInAmount: number, autoBuyIn: boolean) {
    yield self.connector.joinGame(self.id.roomId, seatId, buyInAmount, autoBuyIn, self.id.gameType)
  }),

  getUserStatistics: flow(function*() {
    yield self.connector.getUserStatistics(self.id.roomId, self.id.gameType)
  }),

  getProfitLossDetails: flow(function*() {
    yield self.connector.getProfitLossDetails(self.id.roomId, self.id.gameType)
  }),

  setUserAdvanceAction: flow(function*(checkKey: number, betAmount: number) {
    yield self.connector.setUserAdvanceAction(self.id.roomId, checkKey, betAmount, self.id.gameType)
  }),

  sendChatMessage: flow(function*(message: string) {
    yield self.connector.sendChatMessage(self.id.roomId, message, self.id.gameType)
  }),

  sendSmiley: flow(function*(smileyId: number) {
    yield self.connector.sendSmiley(self.id.roomId, smileyId, self.id.gameType)
  }),

  getUserTopUpAvailability: flow(function*(override: number) {
    yield self.connector.getUserTopUpAvailability(self.id.roomId, self.seatId, override, self.id.gameType)
  }),

  topUpUserChips: flow(function*(topUpAmount: number) {
    yield self.connector.topUpUserChips(self.id.roomId, topUpAmount, self.id.gameType)
  }),

  setRunItTwice: flow(function* setRunItTwice(runItTwice: boolean) {
    yield self.connector.setRunItTwice(self.id.roomId, runItTwice, self.id.gameType)
  }),

  setWaitForBigBlindState: flow(function*(isAutoPost: boolean, status: boolean) {
    yield self.connector.setWaitForBigBlindState(
      self.id.roomId,
      self.id.tournamentId,
      self.id.serverId,
      status,
      self.seatId,
      isAutoPost,
      self.id.gameType,
    )
    self.postBlindStatus = status ? 2 : 1
  }),

  userSitOut: flow(function*(doSitOut: boolean, sitOutType: number) {
    yield self.connector.userSitOut(self.id.roomId, doSitOut, sitOutType, self.id.gameType)
  }),

  updatePlayerNotes: flow(function*(userName: string, message: string, type: string, color: string, clickAction: string) {
    yield self.connector.updatePlayerNotes(userName, self.id.roomId, message, color, type, self.id.gameType, clickAction)
  }),

  // setUserShowCard: flow(function*(showCardNo1: number, showCardNo2: number) {
  //   yield self.connector.setUserShowCard(self.id.roomId, showCardNo1, showCardNo2, self.id.gameType)
  // }),
  //
  // setStraddle: flow(function*(straddle: boolean) {
  //   yield self.connector.setStraddle(self.id.roomId, straddle, self.id.gameType)
  // }),

  leaveSeat: flow(function*() {
    yield self.connector.leaveSeat(self.id.roomId, self.seatId, 1, self.id.gameType)
    self.isSeated = false
    self.isPlaying = false
  }),

  quit: flow(function*() {
    yield self.connector.quit(self.id.roomId, self.id.gameType)
  }),

  gameCallAction: flow(function*() {
    yield self.connector.gameCallAction(self.id.roomId, self.id.gameType)
  }),

  gameCheckAction: flow(function*() {
    yield self.connector.gameCheckAction(self.id.roomId, self.id.gameType)
  }),

  gameRaiseAction: flow(function*(betAmount: number) {
    yield self.connector.gameRaiseAction(self.id.roomId, betAmount, self.id.gameType)
  }),

  gameFoldAction: flow(function*() {
    yield self.connector.gameFoldAction(self.id.roomId, self.id.gameType)
  }),

  addOnUserChips: flow(function*() {
    yield self.connector.addOnUserChips(self.id.roomId, self.id.gameType)
  }),

  // reBuyAvailability: flow(function*(seatId) {
  //   yield self.connector.reBuyAvailability(self.id.roomId, self.id.gameType, seatId)
  // }),

  // setAutoAddOn: flow(function*(seatId) {
  //   yield self.connector.setAutoAddOn(self.id.roomId, seatId, self.id.gameType)
  // }),

  // autoReBuyUserChips: flow(function*(finalReBuy, doubleReBuy, leaveTourney) {
  //   yield self.connector.autoReBuyUserChips(self.id.roomId, self.id.gameType, finalReBuy, doubleReBuy, leaveTourney)
  // }),

  burstPopUp: flow(function*() {
    yield self.connector.showNoBalancePopUp(self.id.roomId, self.id.gameType)
  }),

  getGameHandHistory: flow(function*() {
    const response = yield self.connector.getGameHandHistory(self.id.roomId, self.id.gameType)
    self.handStrengthDetails = response
  }),

  // getUserAddOnAvailability: flow(function*(seatId) {
  //   yield self.connector.getUserAddOnAvailability(self.id.roomId, seatId, self.id.gameType)
  // }),

  reBuyChips: flow(function*() {
    yield self.connector.reBuyChips(self.id.roomId, self.id.gameType)
  }),

  // setAutoReBuy: flow(function*(seatId) {
  //   yield self.connector.setAutoReBuy(self.id.roomId, seatId, self.id.gameType)
  // }),

  setWaitForBigBlindTurn: flow(function*(bbTarget: boolean) {
    yield self.connector.setWaitForBigBlindTurn(self.id.roomId, bbTarget, self.id.gameType)
  }),

  getEventQueue: () => {
    const currentTime = Date.now()
    return self.eventQueue.map(event => ({
      ...event,
      eventData: {
        ...event.eventData,
        timestamp: currentTime - event.eventData.timestamp < EVENT_MAX_AGE ? event.eventData.timestamp : null,
      },
    }))
  },

  addEventToQueue: (eventType: string, eventData?: any) => {
    if (eventType === 'resetGameTable') {
      self.eventQueue = []
    } else {
      self.eventQueue = self.getEventQueue().filter(event => {
        if (!event.eventData.timestamp) {
          self.events.emit(event.eventType, event.eventData)
          return false
        }
        return true
      })
    }
    eventData.timestamp = Date.now()
    self.eventQueue.push({ eventType, eventData })
  },

  executeEventQueue: () => {
    if (self.isTableReady && !self.shouldQueueEvents && self.isSeatInfoReceived) {
      self.getEventQueue().forEach(event => {
        self.events.emit(event.eventType, event.eventData)
      })
      self.clearEventQueue()
    }
  },

  clearEventQueue: () => {
    self.eventQueue = []
  },

  // FIXME: Should call same way we are calling all other modals
  showBuyInPopUp: () => {
    self.rootStore.PokerModals.setShowBuyIn({ tableId: self.id.roomId + '', isVisible: true, seatId: -1 })
  },

  removeConnection: flow(function*(quitTable = false) {
    if (self.connector) {
      if (quitTable) {
        yield self.quit()
      }
      self.connector.removeAllListeners()
      self.connector.disconnect()
      // We will be deleting self.connector in beforeDetach
      // delete self.connector
      self.alreadyOpen = false
    }
  }),

  attachEventHandler: callback => {
    animationEvents.forEach(eventType => {
      self.events.on(eventType, params => callback(eventType, params))
    })
  },

  detachEventHandler: () => {
    self.events.removeAllListeners()
  },

})

const pokerTableViews = (self) => ({

  get isTableActive() { return self.rootStore.PokerTables && self.rootStore.PokerTables.activeTable === self },
  get isTableReady() { return self.connected && self.initialized && self.pointsReady && self.spawnBlocks && self.hideBlocker },
  get shouldPlaySounds() { return self.isTableActive && self.rootStore.PokerTables.shouldHideBlocker && !self.rootStore.PokerTables.blockerVisible },

  get tableTabCards() { return self.userCards ? (self.userCards.length ? self.userCards : null) : null },
  get tableTabTimer() { return self.seatId === self.currentTurnSeatId && self.isPlaying },

  // FIXME: Initialize field in the constructor
  get gameVariant() { return getGameVariant(self.id.gameId).toUpperCase() },

  get useBigBlindFormat() { return self.rootStore.PokerModals.getPokerTableSettings.useBigBlindFormat },

  // FIXME: We don't need to depend on the game table instance just to get userId
  get userId() { return self.rootStore.AuthDetails.userId },

  get hashId() { return self.id.id },
  get roomId() { return self.id.roomId },
  get gameId() { return self.id.gameId },
  get tournamentId() { return self.id.tournamentId },
  get serverId() { return self.id.serverId },
  get lobbyId() { return self.id.lobbyId },
  get gameType() { return self.id.gameType },
  get serverURL() { return self.id.serverURL },

})

export const PokerTableViewModel = types
  .model('PokerTableView')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(pokerTableInstances)
  .props(pokerTableProps)
  .volatile(pokerTableVolatile)
  .actions(pokerTableInitHooks)
  .actions(pokerTableViewActions)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
