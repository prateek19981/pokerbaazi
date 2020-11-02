import { flow, getRoot, Instance, types } from 'mobx-state-tree'
import { PokerTableViewTourneyMessageDetailsModel } from './poker-table-view-tourney-message-details'
import * as TABLE_METHODS from './poker-table-view-methods'
import { TableConnector } from '@services'
import EventEmitter from 'events'
import { animationEvents } from './../../services/connector-ws/connector'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { getGameVariant } from '../../utils/game'
import { RootStore } from '@models'
import { hash } from '@utils'

const EVENT_MAX_AGE = 5000 // In miliseconds

const sitOutMap = {
  sitOutAll: false,
  sitOutTourney: false,
  sitOutNextHand: false,
  sitOutNextBB: false,
  sitOutCash: false,
}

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

const pokerTableViewActions = self => {
  const eventEmitter = new EventEmitter.EventEmitter()
  return {

    initialize: flow(function* () {
      self.setupResponseHandler(self.connector)
      self.getEventEmitter()
      const socket = yield self.connector.getSocket()
      yield self.connector.init(self.id.roomId, self.id.tournamentId, self.id.serverId, self.id.gameType)
      self.setConnected(socket.connected)
      self.setInitialized(true)
    }),

    reInitialize: flow(function* () {
      const socket = yield self.connector.getSocket()
      yield self.connector.init(self.id.roomId, self.id.tournamentId, self.id.serverId, self.id.gameType)
      self.setConnected(socket.connected)
      self.setInitialized(true)
    }),

    onJoinSeat: data => { self.seatInfoDataList = { ...self.seatInfoDataList, [data.seatId]: data } },

    onLeaveSeat: data => {
      if (data.seatId === self.seatId) {
        self.isPlaying = false
        self.isSeated = false
        self.seatId = -1
        self.topUpLoad = false
        self.userCards = []
        self.sitOutMap = sitOutMap
        self.postBlindStatus = 0
      }
      const seatInfoDataList = { ...self.seatInfoDataList }
      delete seatInfoDataList[data.seatId]
      self.seatInfoDataList = seatInfoDataList
    },

    setPostBlindStatus: data => {
      if (data && data.seatId === self.seatId && Object.entries(self.seatInfoDataList).length > 2 && self.lobbyId === 1) {
        self.postBlindStatus = data.postBlindStatus
      }
    },

    joinWaitingList: flow(function* (add: boolean) {
      yield self.connector.joinWaitingList(self.id.roomId, self.id.gameType, add)
    }),

    reserveSeat: flow(function* (seatId: number, reserve: boolean) {
      self.showHideBuyIn = true
      self.reserveSeatActionMessage = ''
      yield self.connector.reserveSeat(self.id.roomId, seatId, self.id.gameType, reserve)
      !reserve && (self.reserveTimer = 0)
    }),

    joinGame: flow(function* (seatId: number, buyInAmount: number, autoBuyIn: boolean) {
      yield self.connector.joinGame(self.id.roomId, seatId, buyInAmount, autoBuyIn, self.id.gameType)
    }),

    getUserStatistics: flow(function* () {
      yield self.connector.getUserStatistics(self.id.roomId, self.id.gameType)
    }),

    getProfitLossDetails: flow(function* () {
      yield self.connector.getProfitLossDetails(self.id.roomId, self.id.gameType)
    }),

    setUserAdvanceAction: flow(function* (checkKey: number, betAmount: number) {
      yield self.connector.setUserAdvanceAction(self.id.roomId, checkKey, betAmount, self.id.gameType)
    }),

    sendChatMessage: flow(function* (message: string) {
      yield self.connector.sendChatMessage(self.id.roomId, message, self.id.gameType)
    }),

    sendSmiley: flow(function* (smileyId: number) {
      yield self.connector.sendSmiley(self.id.roomId, smileyId, self.id.gameType)
    }),

    getUserTopUpAvailability: flow(function* (override: number) {
      yield self.connector.getUserTopUpAvailability(self.id.roomId, self.seatId, override, self.id.gameType)
    }),

    topUpUserChips: flow(function* (topUpAmount: number) {
      yield self.connector.topUpUserChips(self.id.roomId, topUpAmount, self.id.gameType)
    }),

    setRunItTwice: flow(function* setRunItTwice(runItTwice: boolean) {
      yield self.connector.setRunItTwice(self.id.roomId, runItTwice, self.id.gameType)
    }),

    setWaitForBigBlindState: flow(function* (isAutoPost: boolean, status: boolean) {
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

    userSitOut: flow(function* (doSitOut: boolean, sitOutType: number) {
      yield self.connector.userSitOut(self.id.roomId, doSitOut, sitOutType, self.id.gameType)
    }),

    updatePlayerNotes: flow(function* (userName: string, message: string, type: string, color: string, clickAction: string) {
      yield self.connector.updatePlayerNotes(userName, self.id.roomId, message, color, type, self.id.gameType, clickAction)
    }),

    setUserShowCard: flow(function* (showCardNo1: number, showCardNo2: number) {
      yield self.connector.setUserShowCard(self.id.roomId, showCardNo1, showCardNo2, self.id.gameType)
    }),

    setStraddle: flow(function* (straddle: boolean) {
      yield self.connector.setStraddle(self.id.roomId, straddle, self.id.gameType)
    }),

    leaveSeat: flow(function* () {
      yield self.connector.leaveSeat(self.id.roomId, self.seatId, 1, self.id.gameType)
      self.isSeated = false
      self.isPlaying = false
    }),

    quit: flow(function* () {
      yield self.connector.quit(self.id.roomId, self.id.gameType)
    }),

    gameCallAction: flow(function* () {
      yield self.connector.gameCallAction(self.id.roomId, self.id.gameType)
    }),

    gameCheckAction: flow(function* () {
      yield self.connector.gameCheckAction(self.id.roomId, self.id.gameType)
    }),

    gameRaiseAction: flow(function* (betAmount: number) {
      yield self.connector.gameRaiseAction(self.id.roomId, betAmount, self.id.gameType)
    }),

    gameFoldAction: flow(function* () {
      yield self.connector.gameFoldAction(self.id.roomId, self.id.gameType)
    }),

    addOnUserChips: flow(function* () {
      yield self.connector.addOnUserChips(self.id.roomId, self.id.gameType)
    }),

    reBuyAvailability: flow(function* (seatId) {
      yield self.connector.reBuyAvailability(self.id.roomId, self.id.gameType, seatId)
    }),

    setAutoAddOn: flow(function* (seatId) {
      yield self.connector.setAutoAddOn(self.id.roomId, seatId, self.id.gameType)
    }),

    autoReBuyUserChips: flow(function* (finalReBuy, doubleReBuy, leaveTourney) {
      yield self.connector.autoReBuyUserChips(self.id.roomId, self.id.gameType, finalReBuy, doubleReBuy, leaveTourney)
    }),

    burstPopUp: flow(function* () {
      yield self.connector.showNoBalancePopUp(self.id.roomId, self.id.gameType)
    }),

    getGameHandHistory: flow(function* () {
      const response = yield self.connector.getGameHandHistory(self.id.roomId, self.id.gameType)
      self.handStrengthDetails = response
    }),

    getUserAddOnAvailability: flow(function* (seatId) {
      yield self.connector.getUserAddOnAvailability(self.id.roomId, seatId, self.id.gameType)
    }),

    reBuyChips: flow(function* () {
      yield self.connector.reBuyChips(self.id.roomId, self.id.gameType)
    }),

    setAutoReBuy: flow(function* (seatId) {
      yield self.connector.setAutoReBuy(self.id.roomId, seatId, self.id.gameType)
    }),

    setWaitForBigBlindTurn: flow(function* (bbTarget: boolean) {
      yield self.connector.setWaitForBigBlindTurn(self.id.roomId, bbTarget, self.id.gameType)
    }),

    setSeatInfoReceived: (isSeatInfoReceived: boolean) => {
      if (self.isSeatInfoReceived !== isSeatInfoReceived) {
        self.isSeatInfoReceived = isSeatInfoReceived
      }
    },

    setChatMessageDetails: (data) => {
      self.chatMessageDetails.push(data)
    },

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
            eventEmitter.emit(event.eventType, event.eventData)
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
          eventEmitter.emit(event.eventType, event.eventData)
        })
        self.clearEventQueue()
      }
    },

    clearEventQueue: () => {
      self.eventQueue = []
    },
    updateTableData: (data) => {
      switch (data.eventType) {
        case 'seatInfo': {
          self.setSeatInfoReceived(true)
          if ((self.seatId > -1) && data.seatInfoDataList) {
            self.isFolded = data.seatInfoDataList[self.seatId] && data.seatInfoDataList[self.seatId].caption === 'fold'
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
          getRoot<RootStore>(self).PokerModals.setCommonModal(self.tableId)
          break
        }
      }
    },

    getEventEmitter: () => {
      if (self.connector && self.connector.listeners('lastUserTurnDetails').length === 0) {
        const eventHandler = data => {
          data.timestamp = new Date().getTime()
          self.updateTableData(data)
          if (self.shouldQueueEvents || !self.isTableReady || !self.isSeatInfoReceived) {
            self.addEventToQueue(data.eventType, data)
          } else {
            eventEmitter.emit(data.eventType, data)
          }
        }
        animationEvents.forEach(eventType => {
          self.connector.on(eventType, data => {
            eventHandler({ ...data, eventType })
          })
        })
      }
      return eventEmitter
    },

    showBuyInPopUp: () => {
      getRoot<RootStore>(self).PokerModals.setShowBuyIn({ tableId: self.id.roomId + '', isVisible: true, seatId: -1 })
    },

    updatePokeTableId: (id) => {
      Object.keys(id).forEach(key => {
        self.id[key] = id[key]
      })
    },

    populateFieldsFromResponse: (identifier: string, data: any) => {
      if (!data) return
      if (identifier === 'topUpDetails' && !self.isSeated) return
      else if (identifier === 'reservedTimerAction') self.showBuyInPopUp()
      for (const [key, value] of Object.entries(data)) {
        if (key === 'id') {
          self.updatePokeTableId(value)
          continue
        }
        if (key === 'totalPotAmount' && !value) continue
        self[key] = value
      }
    },

    setupResponseHandler: connector => {
      if (connector.listeners('userJoinGame').length === 0) {
        TABLE_METHODS.events.map((event: string) => connector.on(event, data => self.populateFieldsFromResponse(event, data)))
        connector.on('leaveSeat', self.onLeaveSeat)
        connector.on('userJoinGame', self.onJoinSeat)
        connector.on('postBlindStatus', self.setPostBlindStatus)
        connector.on('disconnect', () => self.setConnected(false))
        connector.on('connected', () => self.setConnected(true))
        // connector.on('reconnect', () => self.reInitialize())
        connector.on('showChatMessage', (data) => self.setChatMessageDetails(data))

      }
    },

    removeConnection: flow(function* (quitTable = false) {
      if (self.connector) {
        if (quitTable) {
          yield self.quit()
        }
        self.connector.removeAllListeners()
        self.env.lobbyConnector.removeTableConnector(self.connector)
        self.alreadyOpen = false
      }
    }),

    attachEventHandler: callback => {
      animationEvents.forEach(eventType => {
        eventEmitter.on(eventType, params => callback(eventType, params))
      })
    },

    cleanEventHandler: () => {
      eventEmitter.removeAllListeners()
    },

    setConnected: (isConnected: boolean) => {
      self.isConnected = isConnected
    },

    setInitialized: initialized => {
      self.isInitialized = initialized
    },

    setDomReady: isDomReady => {
      self.isDomReady = isDomReady
    },

    setShouldQueueEvents: (shouldQueueEvents: boolean) => {
      if (shouldQueueEvents !== self.shouldQueueEvents) {
        self.shouldQueueEvents = shouldQueueEvents
      }
    },

    getShouldQueueEvents: () => {
      return self.shouldQueueEvents
    },
  }
}

const pokerTableViews = self => ({

  get connector(): TableConnector {
    return self.env.lobbyConnector.getTableConnector(
      self.id.roomId,
      self.id.tournamentId,
      self.id.serverId,
      self.id.lobbyId,
      self.id.serverURL,
    )
  },

  get isTableActive() { return self.rootStore.PokerTables && self.rootStore.PokerTables.activeTable === self },

  get isTableReady() { return self.isConnected && self.isInitialized && self.isDomReady },

  get shouldPlaySounds() { return self.isTableActive && self.rootStore.PokerTables.areAllTablesReady && !self.rootStore.PokerTables.blockerVisible },

  get tableTabCards() { return self.userCards ? (self.userCards.length ? self.userCards : null) : null },

  get tableTabTimer() { return self.seatId === self.currentTurnSeatId && self.isPlaying },

  get gameVariant() { return getGameVariant(self.id.gameId).toUpperCase() },

  get useBigBlindFormat() { return self.rootStore.PokerModals.getPokerTableSettings.useBigBlindFormat },

  get userId() { return getRoot<RootStore>(self).AuthDetails.userId },

  get hashId() { return self.id.id },

  get roomId() { return self.id.roomId },

  get gameId() { return self.id.gameId },

  get tournamentId() { return self.id.tournamentId },

  get serverId() { return self.id.serverId },

  get lobbyId() { return self.id.lobbyId },

  get gameType() { return self.id.gameType },

  get serverURL() { return self.id.serverURL },

})

const pokerTableProps = {
  identifier: types.identifier,
  id: PokerTableIdModel,
  chatMessageDetails: types.optional(types.array(types.frozen()), []),
}

const pokerTableVolatile = self => ({
  isConnected: false,
  isInitialized: false,
  isDomReady: false,
  shouldQueueEvents: true,
  isSeatInfoReceived: false,
  straddle: false,
  rit: false,
  roomSpecs: { numberOfSeats: 0 },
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
  seatInfoDataList: {},
  totalPotAmount: 0,
  topUpMessageStatus: 0,
  currentTurnSeatId: -2,
  tournamentMessageDetails: types.optional(PokerTableViewTourneyMessageDetailsModel, {}),
  userCards: [],
  flopValue: types.optional(types.enumeration(['preFlop', 'postFlop']), 'preFlop'),
  isFolded: false,
  userLastBetAmount: false,
  userActions: null,
  advanceActions: null,
  handStrengthDetails: {},
  postBlindStatus: 0,
  waitingListUserIds: [],
})

export const PokerTableViewModel = types
  .model('PokerTableView')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(pokerTableProps)
  .volatile(pokerTableVolatile)
  .actions(pokerTableViewActions)
  .views(pokerTableViews)

export interface PokerTableView extends Instance<typeof PokerTableViewModel> {}
