import { flow, getParent, Instance, types } from 'mobx-state-tree'
import { PokerTableViewRoomConfigModel } from './poker-table-view-room-config'
import { PokerTableViewUserProfitDetailsModel } from './poker-table-view-user-profit-details'
import { PokerTableViewUserGameStatisticsDetailsModel } from './poker-table-view-user-game-statistics'
import { PokerTableViewTourneyMessageDetailsModel } from './poker-table-view-tourney-message-details'
import { PokerTableViewSitOutDetailsModel } from './poker-table-view-sit-out-details'
import { PokerTableViewAnimationEventModel } from './poker-table-view-animation-event'
import * as TABLE_METHODS from './poker-table-view-methods'
import { TableConnector } from '@services'
import EventEmitter from 'events'
import { PokerTableMain } from '../poker-tables/poker-table-main'
import { animationEvents } from './../../services/connector-ws/connector'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

// TODO BJ: For an inactive table we SHOULD CALL animation methods with time=null
//   This will apply animation immediately, to it's last frame.

// TODO BJ: Applying the same constant timeout to all queued events
// TODO BJ: Make sure every animation has it's separate duration (in a table).
//   If we don't, then our queue animation expiration will introduce inconsistencies.
//   Keep all animation durations in a single place (maybe export from animation components).
const EVENT_MAX_AGE = 5000 // In miliseconds

const pokerTableViewActions = self => {
  let tableConnector: TableConnector
  const eventEmitter = new EventEmitter.EventEmitter()

  const setInitialData = (
    roomId: number,
    tournamentId: number,
    serverId: number,
    lobbyId: number,
    gameType: number,
  ) => {
    if (roomId !== self.roomId) {
      self.roomId = roomId
      self.tournamentId = tournamentId
      self.serverId = serverId
      self.lobbyId = lobbyId
      self.gameType = gameType
    }
  }

  const initialize = flow(function*() {
    tableConnector = self.env.lobbyConnector.getTableConnector(
      self.roomId,
      self.tournamentId,
      self.serverId,
      self.lobbyId,
    )
    const tableConnectorId = tableConnector ? tableConnector.getId() : null
    self.setupResponseHandler()
    const socket = yield tableConnector.getSocket()
    yield tableConnector.init(self.roomId, self.tournamentId, self.serverId, self.gameType)
    self.isConnected = socket.connected
    self.identifier = tableConnectorId
    self.isInitialized = true
  })

  const setConnected = (isConnected: boolean) => {
    self.isConnected = isConnected
  }

  const onLeaveSeat = data => {
    if (data.seatId === self.seatId) {
      self.isPlaying = false
      self.isSeated = false
      self.seatId = -1
    }
    const seatInfoDataList = { ...self.seatInfoDataList }
    delete seatInfoDataList[data.seatId]
    self.seatInfoDataList = seatInfoDataList
  }

  const onJoinSeat = data => {
    self.seatInfoDataList = { ...self.seatInfoDataList, [data.seatId]: data }
  }

  const populateFieldsFromResponse = (identifier: string, data: any) => {
    if (!data) return

    try {
      for (const [key, value] of Object.entries(data)) {
        if (key === 'totalPotAmount' && !value) continue
        self[key] = value
      }
    } catch (err) {
      console.error('Error while populating fields with identifier: ' + identifier + ' in poker table view model', err)
    }
  }

  const setupResponseHandler = () => {
    tableConnector = self.tableConnector
    self.getEventEmitter()
    TABLE_METHODS.events.map((event: string) => {
      tableConnector.on(event, data => {
        self.populateFieldsFromResponse(event, data)
      })
    })

    tableConnector.on('leaveSeat', self.onLeaveSeat)
    tableConnector.on('userJoinGame', self.onJoinSeat)

    tableConnector.on('disconnect', () => {
      self.isConnected && self.setConnected(false)
    })
    tableConnector.on('connected', () => {
      !self.isConnected && self.setConnected(true)
    })
  }

  const joinWaitingList = flow(function*(room: object, session: string, add: boolean) {
    yield tableConnector.joinWaitingList(self.roomId, add, self.gameType)
  })

  const reserveSeat = flow(function*(seatId: number, reserve: boolean) {
    self.showHideBuyIn = true
    self.reserveTimer = 0
    self.reserveSeatActionMessage = ''
    yield tableConnector.reserveSeat(self.roomId, seatId, self.gameType, reserve)
  })

  const joinGame = flow(function*(seatId: number, buyInAmount: number, autoBuyIn: boolean) {
    yield tableConnector.joinGame(self.roomId, seatId, buyInAmount, autoBuyIn, self.gameType)
  })

  const getUserStatistics = flow(function*() {
    yield tableConnector.getUserStatistics(self.roomId, self.gameType)
  })

  const getProfitLossDetails = flow(function*() {
    yield tableConnector.getProfitLossDetails(self.roomId, self.gameType)
  })

  const setUserAdvanceAction = flow(function*(checkKey: number, betAmount: number) {
    yield tableConnector.setUserAdvanceAction(self.roomId, checkKey, betAmount, self.gameType)
  })

  const sendChatMessage = flow(function*(message: string) {
    yield tableConnector.sendChatMessage(self.roomId, message, self.gameType)
  })

  const sendSmiley = flow(function*(smileyId: number) {
    yield tableConnector.sendSmiley(self.roomId, smileyId, self.gameType)
  })

  const getUserTopUpAvailability = flow(function*(seatId: number) {
    yield tableConnector.getUserTopUpAvailability(self.roomId, seatId, 0, self.gameType)
  })

  const topUpUserChips = flow(function*(topUpAmount: number) {
    yield tableConnector.topUpUserChips(self.roomId, topUpAmount, self.gameType)
  })

  const setRunItTwice = flow(function* setRunItTwice(runItTwice: boolean) {
    yield tableConnector.setRunItTwice(self.roomId, runItTwice, self.gameType)
  })

  const setWaitForBigBlindState = flow(function*(isAutoPost: boolean, status: string, seatId: number) {
    yield tableConnector.setWaitForBigBlindState(
      self.roomId,
      self.tournamentId,
      self.serverId,
      status,
      seatId,
      isAutoPost,
      self.gameType,
    )
  })

  const userSitOut = flow(function*(doSitOut: boolean, sitOutType: number) {
    yield tableConnector.userSitOut(self.roomId, doSitOut, sitOutType, self.gameType)
  })

  const updatePlayerNotes = flow(function*(
    userName: string,
    message: string,
    type: string,
    color: string,
    clickAction: string,
  ) {
    yield tableConnector.updatePlayerNotes(userName, self.roomId, message, color, type, self.gameType, clickAction)
  })

  const setUserShowCard = flow(function*(showCardNo1: number, showCardNo2: number) {
    yield tableConnector.setUserShowCard(self.roomId, showCardNo1, showCardNo2, self.gameType)
  })

  const setStraddle = flow(function*(straddle: boolean) {
    yield tableConnector.setStraddle(self.roomId, straddle, self.gameType)
  })

  const leaveSeat = flow(function*() {
    yield tableConnector.leaveSeat(self.roomId, self.seatId, 1, self.gameType)
    self.isSeated = false
    self.isPlaying = false
  })

  const quit = flow(function*() {
    yield tableConnector.quit(self.roomId, self.gameType)
  })

  const gameCallAction = flow(function*() {
    yield tableConnector.gameCallAction(self.roomId, self.gameType)
  })

  const gameCheckAction = flow(function*() {
    yield tableConnector.gameCheckAction(self.roomId, self.gameType)
  })

  const gameRaiseAction = flow(function*(betAmount: number) {
    yield tableConnector.gameRaiseAction(self.roomId, betAmount, self.gameType)
  })

  const gameFoldAction = flow(function*() {
    yield tableConnector.gameFoldAction(self.roomId, self.gameType)
  })

  const addOnUserChips = flow(function*() {
    yield tableConnector.addOnUserChips(self.roomId, self.gameType)
  })

  const reBuyAvailability = flow(function*(seatId) {
    yield tableConnector.reBuyAvailability(self.roomId, self.gameType, seatId)
  })

  const setAutoAddOn = flow(function*(seatId) {
    yield tableConnector.setAutoAddOn(self.roomId, seatId, self.gameType)
  })

  const autoReBuyUserChips = flow(function*(finalReBuy, doubleReBuy, leaveTourney) {
    yield tableConnector.autoReBuyUserChips(self.roomId, self.gameType, finalReBuy, doubleReBuy, leaveTourney)
  })

  const burstPopUp = flow(function*() {
    yield tableConnector.burstPopUp(self.roomId, self.gameType)
  })

  const getGameHandHistory = flow(function*() {
    yield tableConnector.getGameHandHistory(self.roomId, self.gameType)
  })

  const getUserAddOnAvailability = flow(function*(seatId) {
    yield tableConnector.getUserAddOnAvailability(self.roomId, seatId, self.gameType)
  })

  const reBuyChips = flow(function*() {
    yield tableConnector.reBuyChips(self.roomId, self.gameType)
  })

  const setAutoReBuy = flow(function*(seatId) {
    yield tableConnector.setAutoReBuy(self.roomId, seatId, self.gameType)
  })

  const setWaitForBigBlindTurn = flow(function*(seatId) {
    yield tableConnector.setWaitForBigBlindTurn(self.roomId, seatId, self.gameType)
  })

  const getSimilarTable = flow(function*() {
    const res = yield self.env.lobbyConnector.getSimilarTable(self.roomId, self.gameType, self.lobbyId)

    if (res) {
      return {
        roomId: res.id,
        tournamentId: res.tournamentId,
        serverId: +res.serverId,
        lobbyId: res.lobbyId,
        gameType: res.gameType,
      }
    } else {
      getParent<PokerTableMain>(self, 2).exitTable()
      return null
    }
  })

  const disconnectGameSocket = () => {
    self.env.lobbyConnector.removeTableConnector(tableConnector)
    self.alreadyOpen = false
  }

  const setSeatInfoReceived = (isSeatInfoReceived: boolean) => {
    if (self.isSeatInfoReceived !== isSeatInfoReceived) {
      self.isSeatInfoReceived = isSeatInfoReceived
    }
  }

  const getEventQueue = () => {
    const currentTime = Date.now()
    return self.eventQueue.map(event => ({
      ...event,
      eventData: {
        ...event.eventData,
        timestamp: currentTime - event.eventData.timestamp < EVENT_MAX_AGE ? event.eventData.timestamp : null,
      },
    }))
  }

  const addEventToQueue = (eventType: string, eventData?: any) => {
    eventData.timestamp = Date.now()
    self.eventQueue.push({ eventType, eventData })
  }

  const executeEventQueue = () => {
    if (self.isTableReady && !self.shouldQueueEvents && self.isSeatInfoReceived) {
      // console.log('/*********************************************/')
      // console.log(Date.now())
      // console.log(`Event Queue [${self.roomId}]=> `, JSON.stringify(getEventQueue()))
      // console.log('/*********************************************/')
      getEventQueue().forEach(event => {
        eventEmitter.emit(event.eventType, event.eventData)
      })
      self.clearEventQueue()
    }
  }

  const clearEventQueue = () => {
    self.eventQueue = []
  }

  const getEventEmitter = () => {
    if (self.tableConnector.listeners('lastUserTurnDetails').length === 0) {
      const eventHandler = data => {
        data.timestamp = new Date().getTime()
        if (self.shouldQueueEvents || !self.isTableReady || !self.isSeatInfoReceived) {
          // console.log('/*****************************ADDED TO EVENT QUEUE*****************************************/')
          // console.log(data.eventType, JSON.stringify(data))
          self.addEventToQueue(data.eventType, data)
          if (data.eventType === 'seatInfo') {
            self.setSeatInfoReceived(true)
          }
        } else {
          // console.log('/*****************************EVENT EMIT*****************************************/')
          // console.log(data.eventType, JSON.stringify(data))
          eventEmitter.emit(data.eventType, data)
        }
      }
      animationEvents.forEach(eventType => {
        self.tableConnector.on(eventType, data => {
          eventHandler({ ...data, eventType })
        })
      })
    }
    return eventEmitter
  }

  const removeConnection = flow(function*() {
    if (tableConnector) {
      tableConnector.removeAllListeners()
      yield self.quit()
      self.disconnectGameSocket()
    }
  })

  const setTableInitialized = initialized => {
    self.isInitialized = initialized
  }

  const attachEventHandler = callback => {
    animationEvents.forEach(eventType => {
      eventEmitter.on(eventType, params => callback(eventType, params))
    })
  }
  const cleanEventHandler = callback => {
    eventEmitter.removeAllListeners()
  }

  const setDomReady = isDomReady => {
    self.isDomReady = isDomReady
  }

  const setShouldQueueEvents = (shouldQueueEvents: boolean) => {
    if (shouldQueueEvents !== self.shouldQueueEvents) {
      self.shouldQueueEvents = shouldQueueEvents
    }
  }
  const getShouldQueueEvents = () => {
    return self.shouldQueueEvents
  }

  return {
    setInitialData,
    initialize,
    joinWaitingList,
    cleanEventHandler,
    reserveSeat,
    joinGame,
    getUserStatistics,
    getProfitLossDetails,
    setUserAdvanceAction,
    sendChatMessage,
    sendSmiley,
    getUserTopUpAvailability,
    topUpUserChips,
    setRunItTwice,
    setWaitForBigBlindState,
    userSitOut,
    updatePlayerNotes,
    setUserShowCard,
    setStraddle,
    leaveSeat,
    quit,
    gameCallAction,
    gameCheckAction,
    gameRaiseAction,
    gameFoldAction,
    addOnUserChips,
    reBuyAvailability,
    setAutoAddOn,
    autoReBuyUserChips,
    burstPopUp,
    getGameHandHistory,
    getUserAddOnAvailability,
    reBuyChips,
    setAutoReBuy,
    setWaitForBigBlindTurn,
    getSimilarTable,
    setupResponseHandler,
    removeConnection,
    onLeaveSeat,
    onJoinSeat,
    setConnected,
    setTableInitialized,
    disconnectGameSocket,
    populateFieldsFromResponse,
    setShouldQueueEvents,
    getShouldQueueEvents,
    addEventToQueue,
    getEventQueue,
    clearEventQueue,
    getEventEmitter,
    executeEventQueue,
    setDomReady,
    setSeatInfoReceived,
    attachEventHandler,
  }
}

const pokerTableProps = {
  /**
   * Unique identifier for a model.
   */
  identifier: 0,

  /**
   * Whether socket is connected or not.
   */
  isConnected: false,

  /**
   * Whether game table is initialized or not.
   */
  isInitialized: false,

  /**
   * Whether table DOM is ready or not.
   */
  isDomReady: false,

  /**
   * Should events added to queue.
   */
  shouldQueueEvents: true,

  /**
   * Whether seat information is received or not.
   */
  isSeatInfoReceived: false,

  /**
   * Whether the table is straddle type or not.
   */
  straddle: types.optional(types.maybeNull(types.boolean), false),

  /**
   * Whether the table is RIT or not.
   */
  rit: types.optional(types.maybeNull(types.boolean), false),

  /**
   * Room id.
   */
  roomId: types.optional(types.maybeNull(types.number), 0),

  /**
   * Tournament id.
   */
  tournamentId: types.optional(types.maybeNull(types.number), 0),

  /**
   * Server id.
   */
  serverId: types.optional(types.maybeNull(types.number), 0),

  /**
   * Lobby id.
   */
  lobbyId: types.optional(types.maybeNull(types.number), 0),

  /**
   * Game type.
   */
  gameType: types.optional(types.maybeNull(types.number), 0),

  /**
   * Details of table.
   */
  roomSpecs: types.optional(PokerTableViewRoomConfigModel, {}),

  /**
   * Player notes for self player.
   */
  playerNotes: types.frozen(),

  /**
   * Small Blind value of a table.
   */
  smallBlind: types.optional(types.maybeNull(types.number), 0),

  /**
   * Big Blind value of a table.
   */
  bigBlind: types.optional(types.maybeNull(types.number), 0),

  /**
   * A flag to check whether seat is reserved or not.
   */
  isReserved: types.optional(types.maybeNull(types.boolean), false),

  /**
   * Message on reserving seat.
   */
  reserveSeatActionMessage: types.optional(types.maybeNull(types.string), ''),

  /**
   * Balance of the user.
   */
  balance: types.optional(types.maybeNull(types.number), 0),

  /**
   * Timer to reserve seat.
   */
  reserveTimer: types.optional(types.maybeNull(types.number), 0),

  /**
   * Seat id of user whose turn is there.
   */
  whoseTurnSeatId: types.optional(types.maybeNull(types.number), 0),

  /**
   * Minimum buy in of a table.
   */
  minBuyIn: types.optional(types.maybeNull(types.number), 0),

  /**
   * Maximum buy in of a table.
   */
  maxBuyIn: types.optional(types.maybeNull(types.number), 0),

  /**
   * Seat id of the new user reserving the seat on the table.
   */
  newUserReserveSeatId: -1,

  /**
   * Details of user profit.
   */
  userProfitList: types.optional(types.array(PokerTableViewUserProfitDetailsModel), []),

  /**
   * User statistics of current playing games.
   */
  userGameStatisticsDetails: types.optional(PokerTableViewUserGameStatisticsDetailsModel, {}),

  /**
   * Messages details we get in between tournament games.
   */
  tournamentMessageDetails: types.optional(PokerTableViewTourneyMessageDetailsModel, {}),

  /**
   * Seat id of user.
   */
  seatId: types.optional(types.maybeNull(types.number), -1),

  /**
   * The amount user is having when he sits on game table.
   */
  buyInAmount: types.optional(types.maybeNull(types.number), 0),

  /**
   * Flag whether user is on the table or not.
   */
  isSeated: types.optional(types.maybeNull(types.boolean), false),

  /**
   * Seat id of user whose turn is there.
   */
  currentTurnSeatId: types.optional(types.maybeNull(types.number), -2),

  /**
   * Remaining time of user turn.
   */
  timerCounter: types.optional(types.maybeNull(types.number), -2),

  /**
   * Whether RIT checkbox is checked or not.
   */
  ritCheckBox: types.optional(types.maybeNull(types.boolean), false),

  /**
   * Whether user wants to top up its account or not.
   */
  topUpLoad: types.optional(types.maybeNull(types.boolean), false),

  /**
   * Message regarding top up availability.
   */
  topUpAvailabilityMessage: types.optional(types.maybeNull(types.string), ''),

  /**
   * Details of all sit out options for user.
   */
  sitOutMap: types.optional(PokerTableViewSitOutDetailsModel, {}),

  /**
   * Cards to show on user avatar.
   */
  userCards: types.optional(types.array(types.string), []),

  /**
   * Whether user is playing or not.
   */
  isPlaying: false,

  /**
   * Chips user has added.
   */
  addedChips: types.optional(types.maybeNull(types.number), 0),

  /**
   * Amount which is user have on current table.
   */
  currentTableAmount: types.optional(types.maybeNull(types.number), 0),

  /**
   * Message after topup is successfull.
   */
  topUpMessage: types.optional(types.maybeNull(types.string), ''),

  /**
   * Table animation pending events queue.
   */
  eventQueue: types.array(PokerTableViewAnimationEventModel),

  /**
   * Whether it is a pre-flop or post-flop.
   */
  flopValue: types.optional(types.enumeration(['preFlop', 'postFlop']), 'preFlop'),

  /**
   * Total pot amount on table.
   */
  totalPotAmount: 0,

  /**
   * All details of user sitting on table.
   */
  seatInfoDataList: types.frozen(),
}

const pokerTableViews = self => ({
  get tableConnector() {
    if (self.roomId) {
      return self.env.lobbyConnector.getTableConnector(self.roomId, self.tournamentId, self.serverId, self.lobbyId)
    }
    return null
  },

  get isTableReady() {
    return self.isConnected && self.isInitialized && self.isDomReady
  },

  get tableEventEmitter() {
    return self.getEventEmitter()
  },

  get tableTabCards() {
    return self.userCards
  },

  get tableTabTimer() {
    return self.seatId === self.currentTurnSeatId
  },
})

export const PokerTableViewModel = types
  .model('PokerTableView')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(pokerTableProps)
  .actions(pokerTableViewActions)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
