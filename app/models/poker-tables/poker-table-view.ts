import { flow, getParent, Instance, types } from 'mobx-state-tree'
import { PokerTableViewTourneyMessageDetailsModel } from './poker-table-view-tourney-message-details'
import * as TABLE_METHODS from './poker-table-view-methods'
import { TableConnector } from '@services'
import EventEmitter from 'events'
import { PokerTableMain } from '../poker-tables/poker-table-main'
import { animationEvents } from './../../services/connector-ws/connector'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'

const EVENT_MAX_AGE = 5000 // In miliseconds

const pokerTableViewActions = self => {
  let connector: TableConnector
  const eventEmitter = new EventEmitter.EventEmitter()

  const setInitialData = (
    roomId: number,
    tournamentId: number,
    serverId: number,
    lobbyId: number,
    gameType: number,
    serverURL?: string,
  ) => {
    if (roomId !== self.roomId) {
      self.roomId = roomId
      self.tournamentId = tournamentId
      self.serverId = serverId
      self.lobbyId = lobbyId
      self.gameType = gameType
      self.serverURL = serverURL
    }
    connector = self.connector
  }

  const initialize = flow(function*() {
    self.setupResponseHandler(connector)
    self.getEventEmitter()
    const socket = yield connector.getSocket()
    yield connector.init(self.roomId, self.tournamentId, self.serverId, self.gameType)
    self.isConnected = socket.connected
    self.identifier = connector ? connector.getId() : null
    self.isInitialized = true
  })

  const reInitialize = flow(function*() {
    const socket = yield connector.getSocket()
    yield connector.init(self.roomId, self.tournamentId, self.serverId, self.gameType)
    self.isConnected = socket.connected
    self.isInitialized = true
  })

  const setConnected = (isConnected: boolean) => {
    if (self.isConnected !== isConnected) {
      self.isConnected = isConnected
    }
  }

  const onLeaveSeat = data => {
    if (data.seatId === self.seatId) {
      self.isPlaying = false
      self.isSeated = false
      self.seatId = -1
      self.topUpLoad = false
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
    if (identifier === 'topUpDetails' && !self.isSeated) return
    for (const [key, value] of Object.entries(data)) {
      if (key === 'totalPotAmount' && !value) continue
      self[key] = value
    }
  }

  const setupResponseHandler = (connector) => {
    TABLE_METHODS.events.map((event: string) => {
      connector.on(event, data => {
        self.populateFieldsFromResponse(event, data)
      })
    })

    connector.on('leaveSeat', self.onLeaveSeat)
    connector.on('userJoinGame', self.onJoinSeat)
    connector.on('disconnect', () => self.setConnected(false))
    connector.on('connected', () => self.setConnected(true))
    connector.on('reconnect', () => self.reInitialize())
  }

  const joinWaitingList = flow(function*(room: object, session: string, add: boolean) {
    yield connector.joinWaitingList(self.roomId, add, self.gameType)
  })

  const reserveSeat = flow(function*(seatId: number, reserve: boolean) {
    self.showHideBuyIn = true
    self.reserveTimer = 0
    self.reserveSeatActionMessage = ''
    yield connector.reserveSeat(self.roomId, seatId, self.gameType, reserve)
  })

  const joinGame = flow(function*(seatId: number, buyInAmount: number, autoBuyIn: boolean) {
    yield connector.joinGame(self.roomId, seatId, buyInAmount, autoBuyIn, self.gameType)
  })

  const getUserStatistics = flow(function*() {
    yield connector.getUserStatistics(self.roomId, self.gameType)
  })

  const getProfitLossDetails = flow(function*() {
    yield connector.getProfitLossDetails(self.roomId, self.gameType)
  })

  const setUserAdvanceAction = flow(function*(checkKey: number, betAmount: number) {
    yield connector.setUserAdvanceAction(self.roomId, checkKey, betAmount, self.gameType)
  })

  const sendChatMessage = flow(function*(message: string) {
    yield connector.sendChatMessage(self.roomId, message, self.gameType)
  })

  const sendSmiley = flow(function*(smileyId: number) {
    yield connector.sendSmiley(self.roomId, smileyId, self.gameType)
  })

  const getUserTopUpAvailability = flow(function*(override: number) {
    yield connector.getUserTopUpAvailability(self.roomId, self.seatId, override, self.gameType)
  })

  const topUpUserChips = flow(function*(topUpAmount: number) {
    yield connector.topUpUserChips(self.roomId, topUpAmount, self.gameType)
  })

  const setRunItTwice = flow(function* setRunItTwice(runItTwice: boolean) {
    yield connector.setRunItTwice(self.roomId, runItTwice, self.gameType)
  })

  const setWaitForBigBlindState = flow(function*(isAutoPost: boolean, status: boolean) {
    yield connector.setWaitForBigBlindState(
      self.roomId,
      self.tournamentId,
      self.serverId,
      status,
      self.seatId,
      isAutoPost,
      self.gameType,
    )
  })

  const userSitOut = flow(function*(doSitOut: boolean, sitOutType: number) {
    yield connector.userSitOut(self.roomId, doSitOut, sitOutType, self.gameType)
  })

  const updatePlayerNotes = flow(function*(
    userName: string,
    message: string,
    type: string,
    color: string,
    clickAction: string,
  ) {
    yield connector.updatePlayerNotes(userName, self.roomId, message, color, type, self.gameType, clickAction)
  })

  const setUserShowCard = flow(function*(showCardNo1: number, showCardNo2: number) {
    yield connector.setUserShowCard(self.roomId, showCardNo1, showCardNo2, self.gameType)
  })

  const setStraddle = flow(function*(straddle: boolean) {
    yield connector.setStraddle(self.roomId, straddle, self.gameType)
  })

  const leaveSeat = flow(function*() {
    yield connector.leaveSeat(self.roomId, self.seatId, 1, self.gameType)
    self.isSeated = false
    self.isPlaying = false
  })

  const quit = flow(function*() {
    yield connector.quit(self.roomId, self.gameType)
  })

  const gameCallAction = flow(function*() {
    yield connector.gameCallAction(self.roomId, self.gameType)
  })

  const gameCheckAction = flow(function*() {
    yield connector.gameCheckAction(self.roomId, self.gameType)
  })

  const gameRaiseAction = flow(function*(betAmount: number) {
    yield connector.gameRaiseAction(self.roomId, betAmount, self.gameType)
  })

  const gameFoldAction = flow(function*() {
    yield connector.gameFoldAction(self.roomId, self.gameType)
  })

  const addOnUserChips = flow(function*() {
    yield connector.addOnUserChips(self.roomId, self.gameType)
  })

  const reBuyAvailability = flow(function*(seatId) {
    yield connector.reBuyAvailability(self.roomId, self.gameType, seatId)
  })

  const setAutoAddOn = flow(function*(seatId) {
    yield connector.setAutoAddOn(self.roomId, seatId, self.gameType)
  })

  const autoReBuyUserChips = flow(function*(finalReBuy, doubleReBuy, leaveTourney) {
    yield connector.autoReBuyUserChips(self.roomId, self.gameType, finalReBuy, doubleReBuy, leaveTourney)
  })

  const burstPopUp = flow(function*() {
    yield connector.showNoBalancePopUp(self.roomId, self.gameType)
  })

  const getGameHandHistory = flow(function*() {
    yield connector.getGameHandHistory(self.roomId, self.gameType)
  })

  const getUserAddOnAvailability = flow(function*(seatId) {
    yield connector.getUserAddOnAvailability(self.roomId, seatId, self.gameType)
  })

  const reBuyChips = flow(function*() {
    yield connector.reBuyChips(self.roomId, self.gameType)
  })

  const setAutoReBuy = flow(function*(seatId) {
    yield connector.setAutoReBuy(self.roomId, seatId, self.gameType)
  })

  const setWaitForBigBlindTurn = flow(function*(bbTarget) {
    yield connector.setWaitForBigBlindTurn(self.roomId, bbTarget, self.gameType)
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
    self.env.lobbyConnector.removeTableConnector(connector)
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
    self.eventQueue = getEventQueue().filter(event => {
      if (!event.eventData.timestamp) {
        eventEmitter.emit(event.eventType, event.eventData)
        return false
      }
      return true
    })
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
    if (connector && connector.listeners('lastUserTurnDetails').length === 0) {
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
        connector.on(eventType, data => {
          eventHandler({ ...data, eventType })
        })
      })
    }
    return eventEmitter
  }

  const removeConnection = flow(function*() {
    if (connector) {
      connector.removeAllListeners()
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
  const cleanEventHandler = () => {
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
    reInitialize,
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

const pokerTableViews = self => ({

  get connector() {
    return !self.roomId ? null : self.env.lobbyConnector.getTableConnector(
      self.roomId,
      self.tournamentId,
      self.serverId,
      self.lobbyId,
      self.serverURL
    )
  },

  get isTableActive() {
    return self.rootStore.PokerTables.getActiveTable() === self
  },

  get isTableReady() {
    return self.isConnected && self.isInitialized && self.isDomReady
  },

  get shouldPlaySounds() {
    return self.isTableActive && self.rootStore.PokerTables.areAllTablesReady
  },

  // get tableEventEmitter() {
  //   return self.getEventEmitter()
  // },

  get tableTabCards() {
    return self.userCards
  },

  get tableTabTimer() {
    return self.seatId === self.currentTurnSeatId
  },
})

const pokerTableVolatile = self => ({
  /**
   * Unique identifier for a model.
   */
  identifier: 0,

  /**
   * Room id.
   */
  roomId: 0,

  /**
   * Tournament id.
   */
  tournamentId: 0,

  /**
   * Server id.
   */
  serverId: 0,

  /**
   * Lobby id.
   */
  lobbyId: 0,

  /**
   * Game type.
   */
  gameType: 0,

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
  straddle: false,

  /**
   * Whether the table is RIT or not.
   */
  rit: false,

  /**
   * Details of table.
   */
  roomSpecs: {},

  /**
   * Player notes for self player.
   */
  playerNotes: types.frozen(),

  /**
   * Small Blind value of a table.
   */
  smallBlind: 0,

  /**
   * Big Blind value of a table.
   */
  bigBlind: 0,

  /**
   * A flag to check whether seat is reserved or not.
   */
  isReserved: false,

  /**
   * Message on reserving seat.
   */
  reserveSeatActionMessage: '',

  /**
   * Balance of the user.
   */
  balance: 0,

  /**
   * Timer to reserve seat.
   */
  reserveTimer: 0,

  /**
   * Seat id of user whose turn is there.
   */
  whoseTurnSeatId: 0,

  /**
   * Minimum buy in of a table.
   */
  minBuyIn: 0,

  /**
   * Maximum buy in of a table.
   */
  maxBuyIn: 0,

  /**
   * Details of user profit.
   */
  userProfitList: [],

  /**
   * User statistics of current playing games.
   */
  userGameStatisticsDetails: {},

  /**
   * Seat id of user.
   */
  seatId: -1,

  /**
   * Flag whether user is on the table or not.
   */
  isSeated: false,

  /**
   * Whether RIT checkbox is checked or not.
   */
  ritCheckBox: false,

  /**
   * Whether user wants to top up its account or not.
   */
  topUpLoad: false,

  /**
   * Message regarding top up availability.
   */
  topUpAvailabilityMessage: '',

  /**
   * Details of all sit out options for user.
   */
  sitOutMap: {},

  /**
   * Whether user is playing or not.
   */
  isPlaying: false,

  /**
   * Chips user has added.
   */
  addedChips: 0,

  /**
   * Message after topup is successfull.
   */
  topUpMessage: '',

  /**
   * Table animation pending events queue.
   */
  eventQueue: [],

  /**
   * All details of user sitting on table.
   */
  seatInfoDataList: {},

  /**
   * Total pot amount on table.
   */
  totalPotAmount: 0,

  /**
   * Status of top up of user.
   */
  topUpMessageStatus: 0,

  /**
   * Seat id of user whose turn is there.
   */
  currentTurnSeatId: -2,

  /**
   * Messages details we get in between tournament games.
   */
  tournamentMessageDetails: types.optional(PokerTableViewTourneyMessageDetailsModel, {}),

  /**
   * Cards to show on user avatar.
   */
  userCards: types.optional(types.array(types.string), []),

  /**
   * Whether it is a pre-flop or post-flop.
   */
  flopValue: types.optional(types.enumeration(['preFlop', 'postFlop']), 'preFlop'),
})

export const PokerTableViewModel = types
  .model('PokerTableView')
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(pokerTableVolatile)
  .actions(pokerTableViewActions)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
