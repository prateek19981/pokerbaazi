import SocketClient from 'socket.io-client'
import EventEmitter from 'events'

import loginAuthenticate from './methods/login/login-authenticate'

import lobbyLogout from './methods/lobby/lobby-logout'
import lobbyGetCashGameTableList from './methods/lobby/lobby-get-cash-table-list'
import lobbyGetRegisteredTourneyList from './methods/lobby/lobby-get-registered-tourney-list'
import lobbyGetTableGroupList from './methods/lobby/lobby-get-table-group-list'
import lobbyGetUserCashierDetails from './methods/lobby/lobby-get-user-cashier-details'
import lobbyGetUserOpenTableList from './methods/lobby/lobby-get-user-open-table-list'
import lobbyGetUserTourneyTableList from './methods/lobby/lobby-get-user-tourney-table-list'
import lobbyGetTourneyAllocatedTable from './methods/lobby/lobby-get-tourney-allocated-table'
import lobbyRejoinTourneyTable from './methods/lobby/lobby-rejoin-tourney-table'
import lobbyGetSimilarTable from './methods/lobby/lobby-get-similar-table'
import lobbyRefreshCashGameList from './methods/lobby/lobby-refresh-cash-game-list'
import lobbyUpdateGameSettings from './methods/lobby/lobby-update-game-settings'
import lobbyUpdateUserAvatar from './methods/lobby/lobby-update-user-avatar'
import lobbyTourneyRefreshList from './methods/lobby/lobby-refresh-tourney-list'

import tableAddOnUserChips from './methods/table/table-add-on-user-chips'
import tableAutoReBuyUserChips from './methods/table/table-auto-rebuy-user-chips'
import tableShowNoBalancePopUp from './methods/table/table-show-no-balance-pop-up'
import tableDetailsForSpectators from './methods/table/table-details-for-spectator'
import tableFlipCardAction from './methods/table/table-flip-card-action'
import tableGameCallAction from './methods/table/table-game-call-action'
import tableGameCheckAction from './methods/table/table-game-check-action'
import tableGameFoldAction from './methods/table/table-game-fold-action'
import tableGamePlayerRejoinAction from './methods/table/table-game-player-rejoin-action'
import tableGameRaiseAction from './methods/table/table-game-raise-action'
import tableGameAllInAction from './methods/table/table-game-all-in-action'
import tableGameRoundDetails from './methods/table/table-game-round-details'
import tableGetGameHandHistory from './methods/table/table-get-game-hand-history'
import tableGetProfitLossDetails from './methods/table/table-get-profit-loss-details'
import tableGetUserAddOnAvailability from './methods/table/table-get-user-add-on-availability'
import tableGetUserStatistics from './methods/table/table-get-user-statistics'
import tableGetUserTopUpAvailability from './methods/table/table-get-user-top-up-availability'
import tableGetTourneyMessage from './methods/table/table-get-tourney-messages'
import tableInit from './methods/table/table-init'
import tableJoinGame from './methods/table/table-join-game'
import tableJoinWaitingList from './methods/table/table-join-waiting-list'
import tableLeaveSeat from './methods/table/table-leave-seat'
import tablePlayerStateChange from './methods/table/table-player-state-change'
import tableQuit from './methods/table/table-quit'
import tableReBuyAvailability from './methods/table/table-check-rebuy-availability'
import tableReBuyChips from './methods/table/table-rebuy-chips'
import tableReserveSeat from './methods/table/table-reserve-seat'
import tableReserveSeatCancellation from './methods/table/table-reserve-seat-cancellation'
import tableReserveSeatTimerAction from './methods/table/table-reserve-seat-timer-action'
import tableResetTableAction from './methods/table/table-reset-table-action'
import tableRoundStopAction from './methods/table/table-round-stop-action'
import tableSendChatMessage from './methods/table/table-send-chat-message'
import tableSendSmiley from './methods/table/table-send-smiley'
import tableSetAutoAddOn from './methods/table/table-set-auto-add-on'
import tableSetAutoReBuy from './methods/table/table-set-auto-rebuy'
import tableSetRunItTwice from './methods/table/table-set-run-it-twice'
import tableSetStraddle from './methods/table/table-set-straddle'
import tableSetUserAdvanceAction from './methods/table/table-set-user-advance-action'
import tableSetUserShowCard from './methods/table/table-set-user-show-card'
import tableSetWaitForBigBlindState from './methods/table/table-set-wait-for-big-blind-state'
import tableSetWaitForBigBlindTurn from './methods/table/table-set-wait-for-big-blind-turn'
import tableStartGameDetails from './methods/table/table-start-game-details'
import tableTopUpUserChips from './methods/table/table-top-up-user-chips'
import tableUpdatePlayerNotes from './methods/table/table-update-player-notes'
import tableUserSitOut from './methods/table/table-user-sit-out'
import tableOtherUserSitOut from './methods/table/table-other-user-sit-out'
import tableUserTurnRemainingTime from './methods/table/table-user-turn-remaining-time'
import tableWinnerDetailsAction from './methods/table/table-winner-details-action'
import tableBlockUserOnTable from './methods/table/table-block-user-on-table'

import tourneyGetDetails from './methods/tourney/tourney-get-details'
import tourneyRakeAndLoyalty from './methods/tourney/tourney-rake-and-loyalty'
import tourneyRakeAndLoyaltyTour from './methods/tourney/tourney-rake-and-loyalty-tour'
import tourneyRejoinTable from './methods/tourney/tourney-rejoin-table'
import tourneySetUserRegistrationStatus from './methods/tourney/tourney-set-user-registration-status'
import tourneySpectateTable from './methods/tourney/tourney-spectate-table'
import tourneyStakeDetails from './methods/tourney/tourney-stake-details'
import tourneyUserStatus from './methods/tourney/tourney-user-status'
import { hash } from '@utils'
import * as Device from 'expo-device'

const DEFAULT_RESPONSE_TIMEOUT = 10000
const MAX_TABLE_CONNECTIONS = 3
const MAX_TOURNEY_CONNECTIONS = 3
const MAX_DELAY_BETWEEN_RESPONSES = 10000

const getUserAgent = () =>
  `${Device.modelName} ${Device.manufacturer} ${Device.brand} (${Device.osName} ${Device.osVersion}; Build/${Device.osBuildId};)`

const SOCKET_PARAMS = {
  transports: ['websocket'],
  multiplex: false,
  reconnection: true, // whether to reconnect automatically
  reconnectionAttempts: 20, // number of reconnection attempts before giving up
  reconnectionDelay: 1000, // how long to initially wait before attempting a new reconnection
  reconnectionDelayMax: 5000, // maximum amount of time to wait between reconnection attempts. Each attempt increases the reconnection delay by 2x along with a randomization factor
  randomizationFactor: 0.5,

  extraHeaders: {
    'User-Agent': getUserAgent(),
  },
}

export interface ConnectorConfig {
  OLD_LOBBY: string
  OLD_TABLE: string
  OLD_TOURNEY_TABLE: string
}

export interface SessionData {
  SESSION_ID: string
  USER_ID: number
  USERNAME: string
}

export const animationEvents = [
  'showStaticBackCards',
  'staticTableCards',
  'tableChips',
  'seatInfo',
  'potInfo',
  'showSpinner',
  'gameInitData',
  'totalPotInfo',
  'collectTableChips',
  'dealCards',
  'stopSpinner',
  'betChips',
  'advancePlayerAction',
  'lastUserTurnDetails',
  'playerStateChange',
  'resetGameTable',
  'roundStop',
  'showChatMessage',
  'showSmiley',
  'showRit',
  'showStraddle',
  'winnerBalance',
  'winnerInfo',
  'autoMuckCards',
  'leaveSeat',
  'revealCards',
  'userJoinGame',
  'openCards',
  'showRebuy',
  'flipCardAction',
]

abstract class BaseConnector extends EventEmitter.EventEmitter {
  _config: ConnectorConfig

  _socket: SocketClient

  constructor(config: ConnectorConfig) {
    super()
    this._config = config
  }

  getConfig(): ConnectorConfig {
    return this._config
  }

  getAutoResponseModules() {
    return { }
  }

  openSocket(url, params): SocketClient {
    return new Promise((resolve, reject) => {
      if (!this._socket || !this._socket.connected) {
        const socket = SocketClient.connect(url, { ...SOCKET_PARAMS, ...params })

        // socket.on('connect', data => console.log('connect: ', Date.now(), url))
        // socket.on('reconnect', data => console.log('reconnect: ', Date.now(), url))
        // socket.on('error', data => console.log('error: ', Date.now(), url))
        // socket.on('disconnect', data => console.log('disconnect: ', Date.now(), url))
        // socket.on('connect_error', data => console.log('connect_error: ', Date.now(), url))
        // socket.on('connect_timeout', data => console.log('connect_timeout: ', Date.now(), url))
        // socket.on('reconnect_attempt', data => console.log('reconnect_attempt: ', Date.now(), url))
        // socket.on('reconnect_error', data => console.log('reconnect_error: ', Date.now(), url))
        // socket.on('reconnect_failed', data => console.log('reconnect_failed: ', Date.now(), url))
        // socket.on('reconnecting', data => console.log('reconnecting: ', Date.now(), url))
        // socket.on('ping', data => console.log('ping: ', Date.now(), url))
        // socket.on('pong', data => console.log('pong: ', Date.now(), url))

        socket.emitAsync = async (eventName, request, timeout = DEFAULT_RESPONSE_TIMEOUT) => {
          return new Promise((resolve, reject) => {
            const timer = setTimeout(
              () => reject(new Error(`Request ${request.type} timed out: ${timeout}`)),
              timeout,
            )
            if (socket.connected) {
              socket.emit(eventName, request, (err, data) => {
                clearTimeout(timer)
                if (err) reject(err)
                else {
                  if (!data) resolve(true)
                  try {
                    resolve(JSON.parse(data))
                  } catch (err) {
                    resolve(true)
                    // reject(new Error(`Error at ${request.type}: ${err} : ${data}`))
                  }
                }
              })
            } else {
              clearTimeout(timer)
              reject(new Error(`Error at ${request.type}: Socket is not connected`))
            }
          })
        }

        socket.on('error', err => reject(err))
        socket.on('reconnect', data => this.emit('reconnect'))
        socket.on('disconnect', reason => this.emit('disconnect'))
        socket.on('response', data => this.handleAutoResponse(data))
        socket.on('connect', () => {
          this.emit('connected')
          this._socket = socket
          resolve(this._socket)
        })

      } else {
        resolve(this._socket)
      }
    })
  }

  connectSocket(url, params) {
    return new Promise((resolve, reject) => {
      if (!this._socket || !this._socket.connected) {
        const socket = SocketClient.connect(url, { ...SOCKET_PARAMS, ...params })
        socket.on('connect', () => {
          // this.emit('connected')
          this._socket = socket
          resolve(this._socket)
        })
        socket.on('error', err => reject(err))
      } else resolve(this._socket)
    })
  }

  closeSocket() {
    const socket = this._socket
    this._socket = null
    return socket && socket.close()
  }

  handleAutoResponse(data) {

    const json = JSON.parse(data)

    let action = json.classObj.action

    if (json.classObj.actionPerformed) {
      action += ':' + json.classObj.actionPerformed
    }

    const autoResponseModules = this.getAutoResponseModules()

    // for (const method of autoResponseModules) {
    //   for (const handler of method.responseHandlers) {
    //     if (action === handler.triggerAction) {
    //       this.emit(handler.mobxEventName, handler.processMethod && handler.processMethod(json.classObj))
    //     }
    //   }
    // }
    const method = autoResponseModules[action]
    if (method) {
      for (const handler of method.responseHandlers) {
        let data = null
        if (handler.processMethod) { data = handler.processMethod(json.classObj) }
        if (action === handler.triggerAction && (data || !handler.processMethod)) {
          this.emit(handler.mobxEventName, data)
        }
      }
    }
    return false
  }
}

export class LoginConnector extends BaseConnector {
  authenticate = loginAuthenticate.requestMethod

  getSocket(authToken): SocketClient {
    const config = this.getConfig()
    const params = { ...SOCKET_PARAMS, query: { cookie: 'authToken=' + authToken } }
    const url = `${config.OLD_LOBBY}/ws/mainLobby`
    return this.openSocket(url, params)
  }
}

export class LobbyConnector extends BaseConnector {
  logout = lobbyLogout.requestMethod
  getCashGameTableList = lobbyGetCashGameTableList.requestMethod
  getRegisteredTourneyList = lobbyGetRegisteredTourneyList.requestMethod
  getTableGroupList = lobbyGetTableGroupList.requestMethod
  getUserCashierDetails = lobbyGetUserCashierDetails.requestMethod
  getUserOpenTableList = lobbyGetUserOpenTableList.requestMethod
  reJoinTourneyTable = lobbyRejoinTourneyTable.requestMethod
  getSimilarTable = lobbyGetSimilarTable.requestMethod
  updateGameSettings = lobbyUpdateGameSettings.requestMethod
  updateUserAvatar = lobbyUpdateUserAvatar.requestMethod

  private readonly _session: SessionData
  private _tableConnectors = new Map()
  private _tourneyConnectors = new Map()

  constructor(config, session: SessionData) {
    super(config)
    this._session = session
  }

  getAutoResponseModules() {
    return {
      RoomRefreshResponse: lobbyRefreshCashGameList,
      BalanceRefreshResponse: lobbyGetUserCashierDetails,
      ThemeEngineResponse: lobbyUpdateGameSettings,
      TournamentRoomRefreshResponse: lobbyTourneyRefreshList,
      CashGamePlayedTablesResponse: lobbyGetUserOpenTableList,
      OfcCashGamePlayedTablesResponse: lobbyGetUserOpenTableList,
      TournamentGamePlayedTablesResponse: lobbyGetUserTourneyTableList,
      TournamentTableStartResponse: lobbyGetTourneyAllocatedTable,
      LogoutResponse: lobbyLogout,
    }
  }

  getSession(): SessionData {
    return this._session
  }

  getSocket(): SocketClient {
    const config = this.getConfig()
    const params = { ...SOCKET_PARAMS, query: { cookie: 'authToken=' + this._session.SESSION_ID } }
    const url = `${config.OLD_LOBBY}/ws/mainLobby`
    return this.openSocket(url, params)
  }

  getTableConnectorById = tableKeyHash => {
    return this._tableConnectors.get(tableKeyHash)
  }

  getTableConnector = (roomId, tournamentId, serverId, lobbyId, serverURL) => {
    const tableKeyHash = hash(`table-${roomId}-${tournamentId}-${serverId}-${lobbyId}`)
    if (this._tableConnectors.get(tableKeyHash)) {
      return this._tableConnectors.get(tableKeyHash)
    }

    // if (this._tableConnectors.size >= MAX_TABLE_CONNECTIONS) {
    //   return console.warn(`Already created a maximum of ${MAX_TABLE_CONNECTIONS} table connections`)
    // }

    // eslint-disable-next-line @typescript-eslint/no-use-before-define
    const connector = new TableConnector(this.getConfig(), this, roomId, tournamentId, serverId, lobbyId, serverURL)
    this._tableConnectors.set(connector.getId(), connector)
    return connector
  }

  removeTableConnector = (connector: TableConnector) => {
    if (this._tableConnectors.delete(connector.getId())) {
      connector.closeSocket()
      return connector
    }
    return false
  }

  getTourneyConnector = (tournamentId, serverId, serverURL) => {
    // if (this._tourneyConnectors.size >= MAX_TOURNEY_CONNECTIONS) {
    //   return console.warn(`Already created a maximum of ${MAX_TOURNEY_CONNECTIONS} tourney connections`)
    // }
    const tourneyKeyHash = hash(`tourney-${tournamentId}-${serverId}`)

    if (this._tourneyConnectors.get(tourneyKeyHash)) {
      return this._tourneyConnectors.get(tourneyKeyHash)
    }

    // eslint-disable-next-line @typescript-eslint/no-use-before-define
    const connector = new TourneyConnector(this.getConfig(), this, tournamentId, serverId, serverURL)
    this._tourneyConnectors.set(connector.getId(), connector)
    return connector
  }

  removeTourneyConnector = (connector: TourneyConnector) => {
    if (this._tourneyConnectors.delete(connector.getId())) {
      connector.closeSocket()
      return connector
    }
    return false
  }

  removeAllTourneyConnectors() {
    for (const connector of this._tourneyConnectors.values()) {
      connector.closeSocket()
    }
    this._tourneyConnectors.clear()
  }

  removeAllTableConnectors() {
    for (const connector of this._tableConnectors.values()) {
      connector.closeSocket()
    }
    this._tableConnectors.clear()
  }

  removeAllConnectors() {
    this.removeAllTourneyConnectors()
    this.removeAllTableConnectors()
  }
}

export class TableConnector extends BaseConnector {
  addOnUserChips = tableAddOnUserChips.requestMethod
  autoReBuyUserChips = tableAutoReBuyUserChips.requestMethod
  showNoBalancePopUp = tableShowNoBalancePopUp.requestMethod
  gameCallAction = tableGameCallAction.requestMethod
  gameCheckAction = tableGameCheckAction.requestMethod
  gameFoldAction = tableGameFoldAction.requestMethod
  gameRaiseAction = tableGameRaiseAction.requestMethod
  getGameHandHistory = tableGetGameHandHistory.requestMethod
  getProfitLossDetails = tableGetProfitLossDetails.requestMethod
  getUserAddOnAvailability = tableGetUserAddOnAvailability.requestMethod
  getUserStatistics = tableGetUserStatistics.requestMethod
  getUserTopUpAvailability = tableGetUserTopUpAvailability.requestMethod
  init = tableInit.requestMethod
  joinGame = tableJoinGame.requestMethod
  joinWaitingList = tableJoinWaitingList.requestMethod
  leaveSeat = tableLeaveSeat.requestMethod
  quit = tableQuit.requestMethod
  reBuyAvailability = tableReBuyAvailability.requestMethod
  reBuyChips = tableReBuyChips.requestMethod
  reserveSeat = tableReserveSeat.requestMethod
  sendChatMessage = tableSendChatMessage.requestMethod
  sendSmiley = tableSendSmiley.requestMethod
  setAutoAddOn = tableSetAutoAddOn.requestMethod
  setAutoReBuy = tableSetAutoReBuy.requestMethod
  setRunItTwice = tableSetRunItTwice.requestMethod
  setStraddle = tableSetStraddle.requestMethod
  setUserAdvanceAction = tableSetUserAdvanceAction.requestMethod
  setUserShowCard = tableSetUserShowCard.requestMethod
  setWaitForBigBlindState = tableSetWaitForBigBlindState.requestMethod
  setWaitForBigBlindTurn = tableSetWaitForBigBlindTurn.requestMethod
  topUpUserChips = tableTopUpUserChips.requestMethod
  updatePlayerNotes = tableUpdatePlayerNotes.requestMethod
  userSitOut = tableUserSitOut.requestMethod

  private readonly _lobbyConnector: LobbyConnector
  private readonly _roomId: string
  private readonly _tournamentId: string
  private readonly _serverId: string
  private readonly _lobbyId: number
  private readonly _serverURL: string

  constructor(config, lobbyConnector, roomId, tournamentId, serverId, lobbyId, serverURL?) {
    super(config)
    this._lobbyConnector = lobbyConnector
    this._roomId = roomId
    this._tournamentId = tournamentId
    this._serverId = serverId
    this._lobbyId = lobbyId
    this._serverURL = serverURL
  }

  getLobbyConnector(): LobbyConnector {
    return this._lobbyConnector
  }

  getAutoResponseModules() {
    return {
      SpectatorResponse: tableDetailsForSpectators,
      FlipCardResponse: tableFlipCardAction,
      RoundResponse: tableGameRoundDetails,
      // tableNextRoundAction,
      StateChangeResponse: tablePlayerStateChange,
      ResetResponse: tableResetTableAction,
      RoundStopResponse: tableRoundStopAction,
      StartGameResponse: tableStartGameDetails,
      TimeRemainResponse: tableUserTurnRemainingTime,
      UserJoinActionResponse: tableJoinGame,
      WaitingListResponse: tableJoinWaitingList,
      UserStandActionResponse: tableLeaveSeat,
      ChatMessageResponse: tableSendChatMessage,
      SmilyResponse: tableSendSmiley,
      WaitBBStateResponse: tableSetWaitForBigBlindState,
      TopupResponse: tableTopUpUserChips,
      PlayerNotesResponse: tableUpdatePlayerNotes,
      SitOutResponse: tableUserSitOut,
      WinnerResponse: tableWinnerDetailsAction,
      IpBlockResponse: tableBlockUserOnTable,
      BurstPopupResponse: tableShowNoBalancePopUp,
      TournamentMessageResponse: tableGetTourneyMessage,
      'UserButtonActionResponse:Call': tableGameCallAction,
      'UserButtonActionResponse:Check': tableGameCheckAction,
      'UserButtonActionResponse:Fold': tableGameFoldAction,
      'UserButtonActionResponse:Raise': tableGameRaiseAction,
      'UserButtonActionResponse:AllIn': tableGameAllInAction,
      'UserSeatActionResponse:sitaction': tableOtherUserSitOut,
      'UserSeatActionResponse:reservedaction': tableReserveSeat,
      'UserSeatActionResponse:backAction': tableGamePlayerRejoinAction,
      'UserSeatActionResponse:reservedcancelaction': tableReserveSeatCancellation,
      'UserSeatActionResponse:reservedtimeraction': tableReserveSeatTimerAction,
    }
  }

  getSocket() {
    const config = this.getConfig()
    const params = {
      ...SOCKET_PARAMS,
      query: { cookie: 'authToken=' + this._lobbyConnector.getSession().SESSION_ID },
    }
    const url =
      ('wss://' + this._serverURL) +
      '/ws/' +
      (this._lobbyId === 1 ? this._roomId : `${this._serverId}:${this._tournamentId}T${this._roomId}`)
    return this.openSocket(url, params)
  }

  getId() {
    return hash(`table-${this._roomId}-${this._tournamentId}-${this._serverId}-${this._lobbyId}`)
  }

  remove() {
    this._lobbyConnector.removeTableConnector(this)
  }
}

export class TourneyConnector extends BaseConnector {
  getDetails = tourneyGetDetails.requestMethod
  reJoinTable = tourneyRejoinTable.requestMethod
  setUserRegistrationStatus = tourneySetUserRegistrationStatus.requestMethod
  spectateTable = tourneySpectateTable.requestMethod

  private readonly _lobbyConnector: LobbyConnector
  private readonly _tournamentId: string
  private readonly _serverId: string
  private readonly _serverURL: string

  constructor(config, lobbyConnector, tournamentId, serverId, serverURL) {
    super(config)
    this._lobbyConnector = lobbyConnector
    this._tournamentId = tournamentId
    this._serverId = serverId
    this._serverURL = serverURL
  }

  getLobbyConnector(): LobbyConnector {
    return this._lobbyConnector
  }

  getAutoResponseModules() {
    return {
      TournamentDetailsResponse: tourneyGetDetails,
      KenisisRakeAndLoyalty: tourneyRakeAndLoyalty,
      KenisisRakeAndLoyaltyTour: tourneyRakeAndLoyaltyTour,
      TournamentInfoResponse: tourneyStakeDetails,
      UserTournamentStatusResponse: tourneyUserStatus
    }
  }

  getSocket() {
    const params = {
      ...SOCKET_PARAMS,
      query: { cookie: 'authToken=' + this._lobbyConnector.getSession().SESSION_ID },
    }
    const url = 'wss://' + this._serverURL + '/ws/' + `${this._serverId}:${this._tournamentId}TD`
    return this.openSocket(url, params)
  }

  getId() {
    return hash(`tourney-${this._tournamentId}-${this._serverId}`)
  }

  remove() {
    this._lobbyConnector.removeTourneyConnector(this)
  }
}
