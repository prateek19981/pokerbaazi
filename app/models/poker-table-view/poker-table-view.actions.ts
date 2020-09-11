import { flow, getParent } from 'mobx-state-tree'
import * as TABLE_METHODS from './poker-table-view-methods'
import { TableConnector } from '@services'
import EventEmitter from 'events'
import { PokerTableMain } from '../poker-table-main/poker-table-main'
import { animationEvents } from './../../services/connector-ws/connector'

const EVENT_MAX_AGE = 50000 // In miliseconds

const MAX_GAME_TABLE_MODEL = 3

export const pokerTableViewActions = self => {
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

  const setTableIndex = index => {
    self.index = index
  }

  const setTableData = data => {
    for (const [key, value] of Object.entries(data)) self[key] = value
  }

  const setUserSeatingInfo = data => {
    if (data.seatId === self.seatId) {
      self.isPlaying = false
      self.isSeated = false
      self.seatId = -1
    }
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

  const responseHandler = flow(function*() {
    tableConnector = self.tableConnector
    self.getEventEmitter()
    TABLE_METHODS.events.map((event: string) => {
      tableConnector.on(event, data => {
        self.populateFieldsFromResponse(event, data)
      })
    })

    tableConnector.on('leaveSeat', self.setUserSeatingInfo)

    tableConnector.on('disconnect', () => {
      self.isConnected && self.setConnected(false)
    })
    tableConnector.on('connected', () => {
      !self.isConnected && self.setConnected(true)
    })
  })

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
      console.log('/*********************************************/')
      console.log(`Event Queue [${self.roomId}]=> `, JSON.stringify(getEventQueue()))
      console.log('/*********************************************/')
      getEventQueue().forEach(event => {
        eventEmitter.emit(event.eventType, event.eventData)
      })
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
    setTableInitialized(false)
    const tableConnector = self.env.lobbyConnector.getTableConnector(roomId, tournamentId, serverId, lobbyId)
    const tableConnectorId = tableConnector ? tableConnector.getId() : null

    if (tableConnectorId && tableConnectorId !== self.identifier) {
      self.setTableData({ identifier: tableConnectorId, roomId, tournamentId, serverId, lobbyId, gameType, index })
      yield self.initializeGameTable()
    }

    setTableInitialized(true)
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
    setTableIndex,
    setUserSeatingInfo,
    setConnected,
    removeGameTableConnection,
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
