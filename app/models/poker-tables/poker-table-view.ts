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
// import { pokerTableViews } from './poker-table-view.views'
// import { pokerTableViewActions } from './poker-table-view.actions'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

// TODO BJ: For an inactive table we SHOULD CALL animation methods with time=null
//   This will apply animation immediately, to it's last frame.

// TODO BJ: Applying the same constant timeout to all queued events
// TODO BJ: Make sure every animation has it's separate duration (in a table).
//   If we don't, then our queue animation expiration will introduce inconsistencies.
//   Keep all animation durations in a single place (maybe export from animation components).
const EVENT_MAX_AGE = 50000 // In miliseconds

// TODO BJ: Move this into poker-table-main.ts
const MAX_GAME_TABLE_MODEL = 3

const pokerTableViewActions = self => {
  let tableConnector: TableConnector
  const eventEmitter = new EventEmitter.EventEmitter()

  const reconnectTable = flow(function*() {
    tableConnector = self.tableConnector
    const connectionState = tableConnector.getSocketConnectionState()
    if (!connectionState) {
      self.setConnected(false)
      const socket = yield tableConnector.getSocket()
      self.setConnected(true)
      yield self.initializeGameTable()
    }
  })

  // TODO BJ: Completely get rid of maintaining table index!
  const setTableIndex = index => {
    self.index = index
  }

  // TODO BJ: Explicitly apply model changes, do not assume server will never misbehave.
  const setTableData = data => {
    for (const [key, value] of Object.entries(data)) self[key] = value
  }

  const leaveSeatHandler = data => {
    if (data.seatId === self.seatId) {
      self.isPlaying = false
      self.isSeated = false
      self.seatId = -1
    }

    const seatInfoDataList = self.seatInfoDataList
    delete seatInfoDataList[data.seatId]
    self.seatInfoDataList = seatInfoDataList
  }

  const joinSeatHandler = data => {
    self.seatInfoDataList = { ...self.seatInfoDataList, [data.seatId]: data }
  }

  const setConnected = (isConnected: boolean) => {
    self.isConnected = isConnected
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

  const responseHandler = () => {
    tableConnector = self.tableConnector
    self.getEventEmitter()
    TABLE_METHODS.events.map((event: string) => {
      tableConnector.on(event, data => {
        self.populateFieldsFromResponse(event, data)
      })
    })

    tableConnector.on('leaveSeat', self.leaveSeatHandler)
    tableConnector.on('joinGame', self.joinSeatHandler)

    tableConnector.on('disconnect', () => {
      self.isConnected && self.setConnected(false)
    })
    tableConnector.on('connected', () => {
      !self.isConnected && self.setConnected(true)
    })
  }

  const init = flow(function*() {
    const socket = yield tableConnector.getSocket()
    self.isConnected !== socket.connected && self.setConnected(socket.connected)
    yield tableConnector.init(self.roomId, self.tournamentId, self.serverId, self.gameType)
  })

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
        index: self.index + 1,
      }
    } else {
      getParent<PokerTableMain>(self, 2).removeOpenTables(self.index + 1)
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
      // if (isSeatInfoReceived) {
      //   self.executeEventQueue()
      // }
    }
  }

  const getEventQueue = () => {
    const currentTime = new Date().getTime()
    return self.eventQueue.filter(event => currentTime - event.eventData.timestamp < EVENT_MAX_AGE)
  }

  const addEventToQueue = (eventType: string, eventData?: any) => {
    self.eventQueue = self.getEventQueue()
    eventData.timestamp = new Date().getTime()
    self.eventQueue.push({ eventType, eventData })
  }

  const executeEventQueue = () => {
    if (!self.shouldQueueEvents && self.isSeatInfoReceived) {
      // console.log('/*********************************************/')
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
        if (self.shouldQueueEvents || !self.isSeatInfoReceived) {
          self.addEventToQueue(data.eventType, data)
          if (data.eventType === 'seatInfo') {
            self.setSeatInfoReceived(true)
          }
        } else {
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

  const initializeGameTable = flow(function*() {
    self.responseHandler()
    yield self.init()
    self.setTableInitialized(true)
  })

  const removeGameTableConnection = flow(function*() {
    if (self.env.lobbyConnector) {
      const tableConnector = self.env.lobbyConnector.getTableConnectorById(self.identifier)
      if (tableConnector) {
        tableConnector.removeAllListeners()
        yield self.quit()
        self.disconnectGameSocket()
        getParent<PokerTableMain>(self, 2).removeOpenTables(self.index)
      }
    }
  })

  const setTableInitialized = initialized => {
    self.isInitialized = initialized
  }

  const createGameTableConnection = flow(function*(
    roomId: number,
    tournamentId: number,
    serverId: number,
    lobbyId: number,
    gameType: number,
    index: number,
  ) {
    self.setTableInitialized(false)
    const tableConnector = self.env.lobbyConnector.getTableConnector(roomId, tournamentId, serverId, lobbyId)
    const tableConnectorId = tableConnector ? tableConnector.getId() : null

    if (tableConnectorId && tableConnectorId !== self.identifier) {
      self.setTableData({ identifier: tableConnectorId, roomId, tournamentId, serverId, lobbyId, gameType, index })
      yield self.initializeGameTable()
    }

    self.setTableInitialized(true)
  })

  const attachEventHandler = callback => {
    animationEvents.forEach(eventType => {
      eventEmitter.on(eventType, params => callback(eventType, params))
    })

    // animationEvents.forEach(eventType => {
    //   self.tableConnector.on(eventType, data => {
    //     eventHandler({ ...data, eventType })
    //   })
    // })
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
      // if (!shouldQueueEvents) {
      //   executeEventQueue()
      // }
    }
  }
  const getShouldQueueEvents = () => {
    return self.shouldQueueEvents
  }

  return {
    init,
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
    responseHandler,
    createGameTableConnection,
    initializeGameTable,
    removeGameTableConnection,
    setTableIndex,
    leaveSeatHandler,
    joinSeatHandler,
    setConnected,
    setTableInitialized,
    setTableData,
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
    reconnectTable,
    attachEventHandler,
  }
}

const pokerTableProps = {
  /**
   * Unique identifier for a model.
   */
  identifier: 0,

  /**
   * Unique identifier for a model.
   */
  index: -1,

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
    // if (self.roomId !== 0) {
    return self.env.lobbyConnector.getTableConnector(self.roomId, self.tournamentId, self.serverId, self.lobbyId)
    // }
    // return null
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

  get getSeatInfoDataList() {
    return self.seatInfoDataList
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
