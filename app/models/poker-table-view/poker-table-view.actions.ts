import { flow, getParent } from 'mobx-state-tree'
import * as TABLE_METHODS from '../_old-poker-table-view/table-methods'
import { TableConnector } from '@services'
import EventEmitter from 'events'
import { PokerTableMain } from '../poker-table-main/poker-table-main'

const EVENT_MAX_AGE = 5000 // In miliseconds

const MAX_GAME_TABLE_MODEL = 3

export const pokerTableViewActions = self => {
  let tableConnector: TableConnector
  const eventEmitter = new EventEmitter.EventEmitter()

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

  const setSocketConnected = (value: boolean) => {
    self.isSocketConnected = value
  }

  const populateFieldsFromResponse = (identifier: string, data: any) => {
    if (!data) return
    try {
      for (const [key, value] of Object.entries(data)) {
        self[key] = value
      }
    } catch (err) {
      console.error('Error while populating fields with identifier: ' + identifier + ' in poker table view model', err)
    }
  }

  const responseHandler = flow(function*() {
    tableConnector = self.tableConnector
    TABLE_METHODS.events.map((event: string) => {
      tableConnector.on(event, data => {
        try {
          self.populateFieldsFromResponse(event, data)
        } catch (e) {
          console.info('Error: ', e, ' at responseHandler in poker table view for event', event)
        }
      })
    })

    tableConnector.on('leaveSeat', self.setUserSeatingInfo)

    tableConnector.on('disconnect', () => {
      self.setSocketConnected(false)
    })
    tableConnector.on('connected', () => {
      !self.isSocketConnected && self.setSocketConnected(true)
    })
  })
  const init = flow(function*() {
    const socket = yield tableConnector.getSocket()
    self.setSocketConnected(socket.connected)
    yield tableConnector.init(self.roomId, self.tournamentId, self.serverId, self.gameType)
  })

  const joinWaitingList = flow(function*(room: object, session: string, add: boolean) {
    yield tableConnector.joinWaitingList(self.roomId, add, self.gameType)
  })

  const reserveSeat = flow(function*(seatId: number, reserve: boolean) {
    self.showHideBuyIn = true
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
        index: self.index + 1,
      }
    } else {
      getParent<PokerTableMain>(self, 2).removeOpenTables(self.index + 1)
      return null
    }
  })

  const setVisibility = (isVisible: boolean) => {
    if (isVisible !== self.isVisible) {
      self.isVisible = isVisible
    }
  }

  const disconnectGameSocket = () => {
    self.env.lobbyConnector.removeTableConnector(tableConnector)
    self.alreadyOpen = false
  }

  const addEventToQueue = (eventType: string, eventData?: any) => {
    const currentTime = new Date().getTime()
    self.eventQueue = self.eventQueue.filter(event => currentTime - event.eventData.timestamp < EVENT_MAX_AGE)
    eventData.timestamp = new Date().getTime()
    self.eventQueue.push({ eventType, eventData })
  }

  const getEventQueue = () => {
    const currentTime = new Date().getTime()
    return self.eventQueue.filter(event => currentTime - event.eventData.timestamp < EVENT_MAX_AGE)
  }

  const executeEventQueue = () => {
    getEventQueue().forEach(event => {
      // console.log('Event Queue => ', event.eventType, JSON.stringify(event.eventData))
      eventEmitter.emit(event.eventType, event.eventData)
    })
  }
  const clearEventQueue = () => {
    self.eventQueue = []
  }
  const getEventEmitter = () => {
    if (tableConnector.listeners('lastUserTurnDetails').length === 0) {
      const dealCards = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmitter.emit('dealCards', data)
        } else {
          self.addEventToQueue('dealCards', data)
        }
      }

      const dealCardsOpen = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmitter.emit('showCardsOnAvatar', data)
        } else {
          self.addEventToQueue('showCardsOnAvatar', data)
        }
      }

      const lastUserTurnDetails = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmitter.emit('lastUserTurnDetails', data)
        } else {
          self.addEventToQueue('lastUserTurnDetails', data)
        }
      }

      const showSpinner = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmitter.emit('showSpinner', data)
        } else {
          self.addEventToQueue('showSpinner', data)
        }
      }

      const stopShowSpinner = () => {
        const data = { timestamp: new Date().getTime() }
        if (self.isVisible) {
          eventEmitter.emit('stopShowSpinner', data)
        } else {
          self.addEventToQueue('stopShowSpinner', data)
        }
      }

      const showWinning = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmitter.emit('showWinning', data)
        } else {
          self.addEventToQueue('showWinning', data)
        }
      }

      const dealerShow = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmitter.emit('showStaticChips', data)
        } else {
          self.addEventToQueue('showWinning', data)
        }
      }

      const resetGameTableConfig = () => {
        const data = { timestamp: new Date().getTime() }
        if (self.isVisible) {
          eventEmitter.emit('showStaticChips', data)
        } else {
          self.addEventToQueue('resetGameTable', data)
        }
      }

      tableConnector
        .on('dealCards', dealCards)
        .on('showStaticBackCards', dealCards)
        .on('showCardsOnAvatar', dealCardsOpen)
        .on('lastUserTurnDetails', lastUserTurnDetails)
        .on('showSpinner', showSpinner)
        .on('stopShowSpinner', stopShowSpinner)
        .on('showWinning', showWinning)
        .on('showStaticChips', dealerShow)
        .on('resetGameTable', resetGameTableConfig)
    }
    return eventEmitter
  }

  const initializeGameTable = flow(function*() {
    self.responseHandler()
    yield self.init()
  })

  const removeGameTableConnection = () => {
    if (self.env.lobbyConnector) {
      const tableConnector = self.env.lobbyConnector.getTableConnectorById(self.identifier)
      if (tableConnector) {
        tableConnector.removeAllListeners()
        self.disconnectGameSocket()
        console.log('eventNames()', tableConnector.eventNames())
        getParent<PokerTableMain>(self, 2).removeOpenTables(self.index)
      }
    }
  }

  const setTableLoading = loading => {
    self.isTableLoading = loading
  }

  const createGameTableConnection = flow(function*(
    roomId: number,
    tournamentId: number,
    serverId: number,
    lobbyId: number,
    index: number,
  ) {
    setTableLoading(true)

    const tableConnector = self.env.lobbyConnector.getTableConnector(roomId, tournamentId, serverId, lobbyId)
    const tableConnectorId = tableConnector ? tableConnector.getId() : null

    if (tableConnectorId) {
      self.setTableData({ identifier: tableConnectorId, roomId, tournamentId, serverId, lobbyId, index })
      yield self.initializeGameTable()
    }

    setTableLoading(false)
  })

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
    setUserSeatingInfo,
    setSocketConnected,
    removeGameTableConnection,
    setTableLoading,
    setTableData,
    disconnectGameSocket,
    populateFieldsFromResponse,
    setVisibility,
    addEventToQueue,
    getEventQueue,
    clearEventQueue,
    getEventEmitter,
    executeEventQueue,
  }
}
