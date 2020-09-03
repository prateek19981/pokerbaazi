import * as TABLE_METHODS from './table-methods'
import * as TABLE_EVENTS from './../animation-events'
import { getDealerCards, getNumberOfCards, getWinnerSeatIndices } from './game-table.utils'
import { flow, getParent } from 'mobx-state-tree'
import { OpenGameTable, RootStore } from '@models'
import { TableConnector } from '@services'
import EventEmitter from 'events'

export const tableActions = self => {
  const tableConnector = self.tableConnector as TableConnector
  const eventEmmiter = new EventEmitter.EventEmitter()
  const resetBadge = () => self.currentUserActionInfo && (self.currentUserActionInfo.lastUserTurnAction = null)

  const emitDataToAnimationApi = (tableMethod, { uiEvent, dataHandler, updateModel }: any, data: any) => {
    switch (tableMethod) {
      case TABLE_METHODS.GAME_READY: {
        const dealCardsData: any = { seatIndices: data.indices, numberOfCards: getNumberOfCards(self.gameType) }
        data.cards && (dealCardsData.cards = data.cards)
        tableConnector.emit(TABLE_EVENTS.DEAL_CARDS, dealCardsData)
        break
      }
      case TABLE_METHODS.USER_TURN_REMAINING_TIME:
        if (data) {
          if (
            self.prvTimerName === data.timerName &&
            self.timeCounter > data.counter &&
            self.prvWhoseTurn === data.whoseTurn
          ) {
            break
          } else {
            tableConnector.emit(TABLE_EVENTS.SHOW_SPINNER, {
              seatId: data.whoseTurn,
              timerName: data.timerName,
              time: data.counter,
            })
            self.prvTimerName = data.timerName
            self.timeCounter = data.counter
            self.prvWhoseTurn = data.whoseTurn
          }
        }
        break
      case TABLE_METHODS.DEALER_CARDS:
        tableConnector.emit(TABLE_EVENTS.REVEAL_CARDS, getDealerCards(data))
        tableConnector.emit(TABLE_EVENTS.POT_SPLIT_ANIMATION, {
          potList: self.potAmountList,
          potListRit: self.potAmountListRit,
        })
        break
      case TABLE_METHODS.WINNER_INFO:
        tableConnector.emit(TABLE_EVENTS.SHOW_WINNING, {
          winnerInfo: getWinnerSeatIndices(data, self.seatInfoDataList),
        })
        tableConnector.emit(TABLE_EVENTS.COLLECT_CHIPS)
        break
      case TABLE_METHODS.USER_TURN: {
        const action = data.currentUserActionInfo.lastUserTurnAction
        if ([TABLE_EVENTS.CALL, TABLE_EVENTS.ALL_IN, TABLE_EVENTS.RAISE].includes(action)) {
          tableConnector.emit(TABLE_EVENTS.BET_CHIPS, {
            amount: data.currentUserActionInfo.betAmount,
            seatId: data.currentUserActionInfo.seatId,
          })
        }
        break
      }
      default:
        data = dataHandler ? dataHandler(data) : data
        tableConnector.emit(uiEvent, data)
        if (updateModel && data) {
          Object.keys(data).forEach(key => (self[key] = data[key]))
        }
    }
  }

  const resetPotList = () => {
    self.potAmountListRit = null
    self.potAmountList = null
  }
  const setShowHideBuyIn = () => {
    self.showHideBuyIn = false
  }

  const populateFieldsFromResponse = (identifier: string, data: any) => {
    if (!data) return
    // eventsWithAnimation[identifier] && self.emitDataToAnimationApi(eventsWithAnimation[identifier], data)
    try {
      for (const [key, value] of Object.entries(data)) {
        if (key === 'totalPotAmount' && value === null) continue
        self[key] = value
      }
    } catch (err) {
      console.error('Error while populating fields' + 'with identifier: ' + identifier + ' in game table model', err)
    }
  }

  const populateSeatInfo = (data: any) => {
    if (!data) return
    try {
      self.seatInfoDataList.push(data)
    } catch (err) {
      console.error('Error while populating fields in seatInfoDataList', err)
    }
  }

  const setUserStatedBadge = (data: any, identifier: any) => {
    self.seatInfoDataList.map(ele => {
      if (ele.seatId === data.seatId) {
        if (identifier === 'connectionState') {
          data.status === 2 && (ele.caption = TABLE_EVENTS.DISCONNECTED)
          data.status === 0 && (ele.caption = 'connected')
        } else if (identifier === TABLE_EVENTS.SIT_OUT) {
          ele.caption = TABLE_EVENTS.SIT_OUT
        } else {
          ele.caption = ''
        }
      }
    })
  }

  const userLeaveSeat = (data: any) => {
    for (let i = 0; i < self.seatInfoDataList.length; i++) {
      if (self.seatInfoDataList[i].seatId === data.seatId) {
        self.seatInfoDataList.splice(i, 1)
        break
      }
    }
  }

  const updateUserChips = (data: any) => {
    for (let i = 0; i < self.seatInfoDataList.length; i++) {
      if (self.seatInfoDataList[i].seatId === data.currentUserActionInfo.seatId) {
        self.seatInfoDataList[i].betAmount = data.currentUserActionInfo.userChips
        break
      }
    }
  }

  const updateUserBalance = (data: any) => {
    for (let j = 0; j < data.length; j++) {
      for (let i = 0; i < self.seatInfoDataList.length; i++) {
        if (self.seatInfoDataList[i].seatId === data[j].seatId) {
          self.seatInfoDataList[i].betAmount = data[j].amount
        }
      }
    }
  }

  const resetPotAmounts = () => {
    self.totalPotAmount = 0
    self.potAmountList = null
  }

  const setUserSeatingInfo = data => {
    if (data.seatId === self.seatId) {
      self.isPlaying = false
      self.isSeated = false
      self.seatId = -1
    }
  }

  const setUserTurn = data => {
    data && (self.whoseTurnSeatId = +data.seatId)
  }

  const responseHandler = flow(function*() {
    // tableConnector.on(TABLE_METHODS.PLAYER_STATE_CHANGE, data => {
    //   self.setUserStatedBadge(data, 'connectionState')
    // })
    // tableConnector.on(TABLE_METHODS.PLAYER_REJOIN_ACTION, data => self.setUserStatedBadge(data, ''))
    //
    // tableConnector.on(TABLE_METHODS.SITOUT, data => self.setUserStatedBadge(data, TABLE_EVENTS.SIT_OUT))

    // tableConnector.on(TABLE_METHODS.WINNER_BALANCE, data => self.updateUserBalance(data))
    // tableConnector.on(TABLE_METHODS.RESET_USER_BADGE, () => self.resetBadge())

    TABLE_METHODS.events.map((event: string) => {
      tableConnector.on(event, data => {
        try {
          self.populateFieldsFromResponse(event, data)
        } catch (e) {
          console.info('Error: ', e, ' at responseHandler in game table model for event', event)
        }
      })
    })

    tableConnector.on('leaveSeat', self.setUserSeatingInfo)

    tableConnector.on('showSpinner', self.setUserTurn)

    tableConnector.on('disconnect', () => {
      // console.log('disconnect2')
      self.setSocketConnected(false)
    })

    tableConnector.on('connected', () => {
      // console.log('connected2')
      !self.isSocketConnected && self.setSocketConnected(true)
    })

    // tableConnector.on(TABLE_METHODS.USER_JOIN_GAME, data => {
    //   self.populateSeatInfo(data)
    // })
    // tableConnector.on(TABLE_METHODS.SEAT, data => {
    //   const caption = data.currentUserActionInfo.lastUserTurnAction
    //   if (caption === 'Call' || caption === 'Raise' || caption === 'Allin') {
    //     self.updateUserChips(data)
    //   }
    // })

    // Object.entries(eventsWithAnimation).forEach(entry => {
    //   tableConnector.on(entry[0], data => self.emitDataToAnimationApi(entry[0], entry[1], data))
    // })
  })

  const removeAllListeners = () => {
    tableConnector.removeAllListeners()
  }

  const setSocketConnected = (value: boolean) => {
    self.isSocketConnected = value
  }

  const setDomReady = (value: boolean) => {
    self.isTableDomReady = value
  }

  const init = flow(function*() {
    try {
      const socket = yield tableConnector.getSocket()
      self.setSocketConnected(socket.connected)
      yield tableConnector.init(self.roomId, self.tournamentId, self.serverId, self.gameType)
    } catch (err) {
      console.error('Could not init(): ', err)
    }
  })

  const joinWaitingList = flow(function*(room: object, session: string, add: boolean) {
    try {
      yield tableConnector.joinWaitingList(self.roomId, add, self.gameType)
    } catch (err) {
      console.error('Error at waitingList() in game-table-model ', err)
    }
  })

  const reserveSeat = flow(function*(seatId: number, reserve: boolean) {
    try {
      self.showHideBuyIn = true
      yield tableConnector.reserveSeat(self.roomId, seatId, self.gameType, reserve)
    } catch (err) {
      console.error('Could not reserveSeat(): ', err)
    }
  })

  const joinGame = flow(function*(seatId: number, buyInAmount: number, autoBuyIn: boolean) {
    try {
      yield tableConnector.joinGame(self.roomId, seatId, buyInAmount, autoBuyIn, self.gameType)
    } catch (err) {
      console.error('Could not takeSeat(): ', err)
    }
  })

  const getUserStatistics = flow(function*() {
    try {
      yield tableConnector.getUserStatistics(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at userStatistics() in game-table-model ', err)
    }
  })

  const getProfitLossDetails = flow(function*() {
    try {
      yield tableConnector.getProfitLossDetails(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at usersProfitLoss() in game-table-model ', err)
    }
  })

  const setUserAdvanceAction = flow(function*(checkKey: number, betAmount: number) {
    try {
      yield tableConnector.setUserAdvanceAction(self.roomId, checkKey, betAmount, self.gameType)
    } catch (err) {
      console.error('Error at advancePlayerAction() in game-table-model ', err)
    }
  })

  const sendChatMessage = flow(function*(message: string) {
    try {
      yield tableConnector.sendChatMessage(self.roomId, message, self.gameType)
    } catch (err) {
      console.error('Error at chatting() in game-table-model ', err)
    }
  })

  const sendSmiley = flow(function*(smileyId: number) {
    try {
      yield tableConnector.sendSmiley(self.roomId, smileyId, self.gameType)
    } catch (err) {
      console.error('Error at smiley() in game-table-model ', err)
    }
  })

  const getUserTopUpAvailability = flow(function*(seatId: number) {
    try {
      yield tableConnector.getUserTopUpAvailability(self.roomId, seatId, 0, self.gameType)
    } catch (err) {
      console.error('Error at topUpLoad() in game-table-model ', err)
    }
  })

  const topUpUserChips = flow(function*(topUpAmount: number) {
    try {
      yield tableConnector.topUpUserChips(self.roomId, topUpAmount, self.gameType)
    } catch (err) {
      console.error('Error at topUp() in game-table-model ', err)
    }
  })

  const setRunItTwice = flow(function* setRunItTwice(runItTwice: boolean) {
    try {
      yield tableConnector.setRunItTwice(self.roomId, runItTwice, self.gameType)
    } catch (err) {
      console.error('Error at rit() in game-table-model ', err)
    }
  })

  const setWaitForBigBlindState = flow(function*(isAutoPost: boolean, status: string, seatId: number) {
    try {
      yield tableConnector.setWaitForBigBlindState(
        self.roomId,
        self.tournamentId,
        self.serverId,
        status,
        seatId,
        isAutoPost,
        self.gameType,
      )
    } catch (err) {
      console.error('Error at autoPostBb() in game-table-model ', err)
    }
  })

  const userSitOut = flow(function*(doSitOut: boolean, sitOutType: number) {
    try {
      yield tableConnector.userSitOut(self.roomId, doSitOut, sitOutType, self.gameType)
    } catch (err) {
      console.error('Error at sitOut() in game-table-model ', err)
    }
  })

  const updatePlayerNotes = flow(function*(
    userName: string,
    message: string,
    type: string,
    color: string,
    clickAction: string,
  ) {
    try {
      yield tableConnector.updatePlayerNotes(userName, self.roomId, message, color, type, self.gameType, clickAction)
    } catch (err) {
      console.error('Error at playerNotes() in game-table-model ', err)
    }
  })

  const setUserShowCard = flow(function*(showCardNo1: number, showCardNo2: number) {
    try {
      yield tableConnector.setUserShowCard(self.roomId, showCardNo1, showCardNo2, self.gameType)
    } catch (err) {
      console.error('Error at showCards() in game-table-model ', err)
    }
  })

  const setStraddle = flow(function*(straddle: boolean) {
    try {
      yield tableConnector.setStraddle(self.roomId, straddle, self.gameType)
    } catch (err) {
      console.error('Error at straddle() in game-table-model ', err)
    }
  })

  const leaveSeat = flow(function*() {
    try {
      yield tableConnector.leaveSeat(self.roomId, self.seatId, 1, self.gameType)
      self.isSeated = false
      self.isPlaying = false
    } catch (err) {
      console.error('Error at leaveSeat() in game-table-model ', err)
    }
  })

  const quit = flow(function*() {
    try {
      yield tableConnector.quit(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at quit() in game-table-model ', err)
    }
  })

  const gameCallAction = flow(function*() {
    try {
      yield tableConnector.gameCallAction(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at gameCallAction() in game-table-model ', err)
    }
  })

  const gameCheckAction = flow(function*() {
    try {
      yield tableConnector.gameCheckAction(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at gameCheckAction() in game-table-model ', err)
    }
  })

  const gameRaiseAction = flow(function*(betAmount: number) {
    try {
      yield tableConnector.gameRaiseAction(self.roomId, betAmount, self.gameType)
    } catch (err) {
      console.error('Error at gameRaiseAction() in game-table-model ', err)
    }
  })

  const gameFoldAction = flow(function*() {
    try {
      yield tableConnector.gameFoldAction(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at gameFoldAction() in game-table-model ', err)
    }
  })

  const addOnUserChips = flow(function*() {
    try {
      yield tableConnector.addOnUserChips(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at addOnUserChips() in game-table-model ', err)
    }
  })

  const reBuyAvailability = flow(function*(seatId) {
    try {
      yield tableConnector.reBuyAvailability(self.roomId, self.gameType, seatId)
    } catch (err) {
      console.error('Error at reBuyAvailability() in game-table-model ', err)
    }
  })

  const setAutoAddOn = flow(function*(seatId) {
    try {
      yield tableConnector.setAutoAddOn(self.roomId, seatId, self.gameType)
    } catch (err) {
      console.error('Error at setAutoAddOn() in game-table-model ', err)
    }
  })

  const autoReBuyUserChips = flow(function*(finalReBuy, doubleReBuy, leaveTourney) {
    try {
      yield tableConnector.autoReBuyUserChips(self.roomId, self.gameType, finalReBuy, doubleReBuy, leaveTourney)
    } catch (err) {
      console.error('Error at autoReBuyUserChips() in game-table-model ', err)
    }
  })

  const burstPopUp = flow(function*() {
    try {
      yield tableConnector.burstPopUp(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at burstPopUp() in game-table-model ', err)
    }
  })

  const getGameHandHistory = flow(function*() {
    try {
      yield tableConnector.getGameHandHistory(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at getGameHandHistory() in game-table-model ', err)
    }
  })

  const getUserAddOnAvailability = flow(function*(seatId) {
    try {
      yield tableConnector.getUserAddOnAvailability(self.roomId, seatId, self.gameType)
    } catch (err) {
      console.error('Error at getUserAddOnAvailability() in game-table-model ', err)
    }
  })

  const reBuyChips = flow(function*() {
    try {
      yield tableConnector.reBuyChips(self.roomId, self.gameType)
    } catch (err) {
      console.error('Error at reBuyChips() in game-table-model ', err)
    }
  })

  const setAutoReBuy = flow(function*(seatId) {
    try {
      yield tableConnector.setAutoReBuy(self.roomId, seatId, self.gameType)
    } catch (err) {
      console.error('Error at setAutoReBuy() in game-table-model ', err)
    }
  })

  const setWaitForBigBlindTurn = flow(function*(seatId) {
    try {
      yield tableConnector.setWaitForBigBlindTurn(self.roomId, seatId, self.gameType)
    } catch (err) {
      console.error('Error at setWaitForBigBlindTurn() in game-table-model ', err)
    }
  })

  const getSimilarTable = flow(function*() {
    try {
      const res = yield self.lobbyConnector.getSimilarTable(self.roomId, self.gameType, self.lobbyId)
      if (res) {
        return yield getParent<OpenGameTable>(self, 2).createGameTableConnection(
          res.id,
          res.tournamentId,
          +res.serverId,
          res.lobbyId,
        )
      } else {
        console.log('No similar table found')
        return null
      }
    } catch (err) {
      console.error('Error at getSimilarTable() in game-table-model ', err)
    }
  })

  const setVisibility = (isVisible: boolean) => {
    if (isVisible !== self.isVisible) {
      self.isVisible = isVisible
    }
  }

  const disconnectGameSocket = () => {
    try {
      self.lobbyConnector.removeTableConnector(tableConnector)
      self.alreadyOpen = false
    } catch (err) {
      console.error('Error at disconnectGameSocket() in game-table-model ', err)
    }
  }
  const addEventToQueue = (eventType: string, eventData?: any) => {
    const currentTime = new Date().getTime()
    self.eventQueue = self.eventQueue.filter(event => currentTime - event.eventData.timestamp < 5000)
    eventData.timestamp = new Date().getTime()
    self.eventQueue.push({ eventType, eventData })
  }
  const getEventQueue = () => {
    const currentTime = new Date().getTime()
    return self.eventQueue.filter(event => currentTime - event.eventData.timestamp < 5000)
  }

  const executeEventQueue = () => {
    getEventQueue().forEach(event => {
      console.log('Event Queue => ', event.eventType, JSON.stringify(event.eventData))
      eventEmmiter.emit(event.eventType, event.eventData)
    })
  }
  const clearEventQueue = () => {
    self.eventQueue = []
  }
  const getEventEmmiter = () => {
    if (tableConnector.listeners('dealCards').length === 0) {
      const dealCards = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmmiter.emit('dealCards', data)
        } else {
          self.addEventToQueue('dealCards', data)
        }
      }
      const dealCardsOpen = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmmiter.emit('showCardsOnAvatar', data)
        } else {
          self.addEventToQueue('showCardsOnAvatar', data)
        }
      }
      const lastUserTurnDetails = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmmiter.emit('lastUserTurnDetails', data)
        } else {
          self.addEventToQueue('lastUserTurnDetails', data)
        }
      }
      const showSpinner = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmmiter.emit('showSpinner', data)
        } else {
          self.addEventToQueue('showSpinner', data)
        }
      }
      const stopShowSpinner = () => {
        const data = { timestamp: new Date().getTime() }
        if (self.isVisible) {
          eventEmmiter.emit('stopShowSpinner', data)
        } else {
          self.addEventToQueue('stopShowSpinner', data)
        }
      }
      const showWinning = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmmiter.emit('showWinning', data)
        } else {
          self.addEventToQueue('showWinning', data)
        }
      }
      const dealerShow = data => {
        data.timestamp = new Date().getTime()
        if (self.isVisible) {
          eventEmmiter.emit('showStaticChips', data)
        } else {
          self.addEventToQueue('showWinning', data)
        }
      }
      const resetGameTableConfig = () => {
        const data = { timestamp: new Date().getTime() }
        if (self.isVisible) {
          eventEmmiter.emit('showStaticChips', data)
        } else {
          self.addEventToQueue('resetGameTable', data)
        }
      }
      tableConnector.on('dealCards', dealCards)
      tableConnector.on('showStaticBackCards', dealCards)
      tableConnector.on('showCardsOnAvatar', dealCardsOpen)
      tableConnector.on('lastUserTurnDetails', lastUserTurnDetails)
      tableConnector.on('showSpinner', showSpinner)
      tableConnector.on('stopShowSpinner', stopShowSpinner)
      tableConnector.on('showWinning', showWinning)
      tableConnector.on('showStaticChips', dealerShow)
      tableConnector.on('resetGameTable', resetGameTableConfig)
    }
    return eventEmmiter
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
    disconnectGameSocket,
    responseHandler,
    removeAllListeners,
    setShowHideBuyIn,
    resetBadge,
    emitDataToAnimationApi,
    resetPotList,
    populateFieldsFromResponse,
    populateSeatInfo,
    setUserStatedBadge,
    userLeaveSeat,
    updateUserChips,
    updateUserBalance,
    resetPotAmounts,
    setVisibility,
    addEventToQueue,
    getEventQueue,
    clearEventQueue,
    setSocketConnected,
    setDomReady,
    setUserSeatingInfo,
    setUserTurn,
    getEventEmmiter,
    executeEventQueue,
  }
}
