import SocketClient from 'socket.io-client'
import EventEmitter from 'events'

import loginAuthenticate from './methods/login/login-authenticate'

import lobbyLogout from './methods/lobby/lobby-logout'
import lobbyGetCashGameTableList from './methods/lobby/lobby-get-cash-table-list'
import lobbyGetRegisteredTourneyList from './methods/lobby/lobby-get-registered-tourney-list'
import lobbyGetTableGroupList from './methods/lobby/lobby-get-table-group-list'
import lobbyGetUserCashierDetails from './methods/lobby/lobby-get-user-cashier-details'
import lobbyGetUserOpenTableList from './methods/lobby/lobby-get-user-open-table-list'
import lobbyRejoinTourneyTable from './methods/lobby/lobby-rejoin-tourney-table'
import lobbyGetSimilarTable from './methods/lobby/lobby-get-similar-table'
import lobbyRefreshCashGameList from './methods/lobby/lobby-refresh-cash-game-list'
import lobbyUpdateGameSettings from './methods/lobby/lobby-update-game-settings'
import lobbyUpdateUserAvatar from './methods/lobby/lobby-update-user-avatar'
import lobbyTourneyRefreshList from './methods/lobby/lobby-refresh-tourney-list'

import tableAddOnUserChips from './methods/table/table-add-on-user-chips'
import tableAutoReBuyUserChips from './methods/table/table-auto-rebuy-user-chips'
import tableBurstPopUp from './methods/table/table-burst-pop-up'
import tableDetailsForSpectators from './methods/table/table-details-for-spectator'
import tableFlipCardAction from './methods/table/table-flip-card-action'
import tableGameCallAction from './methods/table/table-game-call-action'
import tableGameCheckAction from './methods/table/table-game-check-action'
import tableGameFoldAction from './methods/table/table-game-fold-action'
import tableGamePlayerRejoinAction from './methods/table/table-game-player-rejoin-action'
import tableGameRaiseAction from './methods/table/table-game-raise-action'
import tableGameRoundDetails from './methods/table/table-game-round-details'
import tableGetGameHandHistory from './methods/table/table-get-game-hand-history'
import tableGetProfitLossDetails from './methods/table/table-get-profit-loss-details'
import tableGetUserAddOnAvailability from './methods/table/table-get-user-add-on-availability'
import tableGetUserStatistics from './methods/table/table-get-user-statistics'
import tableGetUserTopUpAvailability from './methods/table/table-get-user-top-up-availability'
import tableInit from './methods/table/table-init'
import tableJoinGame from './methods/table/table-join-game'
import tableJoinWaitingList from './methods/table/table-join-waiting-list'
import tableLeaveSeat from './methods/table/table-leave-seat'
import tableNextRoundAction from './methods/table/table-next-round-action'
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
import tableUserTurnRemainingTime from './methods/table/table-user-turn-remaining-time'
import tableWinnerDetailsAction from './methods/table/table-winner-details-action'

import tourneyGetDetails from './methods/tourney/tourney-get-details'
import tourneyMessages from './methods/tourney/tourney-messages'
import tourneyRakeAndLoyalty from './methods/tourney/tourney-rake-and-loyalty'
import tourneyRakeAndLoyaltyTour from './methods/tourney/tourney-rake-and-loyalty-tour'
import tourneyRejoinTable from './methods/tourney/tourney-rejoin-table'
import tourneySetUserRegistrationStatus from './methods/tourney/tourney-set-user-registration-status'
import tourneySpectateTable from './methods/tourney/tourney-spectate-table'
import tourneyStakeDetails from './methods/tourney/tourney-stake-details'
import tourneyUserStatus from './methods/tourney/tourney-user-status'
import { cyrb53 } from '../../utils/id-generator'

const DEFAULT_RESPONSE_TIMEOUT = 5000
const MAX_TABLE_CONNECTIONS = 3
const MAX_TOURNEY_CONNECTIONS = 3

const SOCKET_PARAMS = {
  transports: ['websocket'],
  multiplex: false,
  reconnection: false,
  reconnectionAttempts: 5,

  extraHeaders: {
    // TODO: Create a function for generating user-agent string.
    // 1. https://en.wikipedia.org/wiki/User_agent#Format_for_human-operated_web_browsers
    // 2. https://docs.expo.io/versions/latest/sdk/constants/#properties
    'User-Agent': 'Device User Agent',
  },
}

export interface ConnectorConfig {
  OLD_LOBBY: string
  OLD_TABLE: string
  OLD_TOURNEY_TABLE: string
}

interface SessionData {
  SESSION_ID: string
  USER_ID: number
  USERNAME: string
}

abstract class BaseConnector extends EventEmitter.EventEmitter {
  _config: ConnectorConfig

  _socket: SocketClient

  modules: Array<any>

  constructor(config: ConnectorConfig) {
    super()
    this._config = config
  }

  getConfig(): ConnectorConfig {
    return this._config
  }

  setModules(modules) {
    this.modules = modules
  }

  openSocket(url, params): SocketClient {
    if (!this._socket) {
      const socket = SocketClient.connect(url, { ...SOCKET_PARAMS, ...params })
      socket.on('connect_error', err => console.log('SOCKET_ERROR' + JSON.stringify(err)))
      socket.on('response', data => this.handleAutoResponse(data))
      socket.emitAsync = async (eventName, request, timeout = DEFAULT_RESPONSE_TIMEOUT) => {
        return new Promise((resolve, reject) => {
          const timer = setTimeout(
            () => reject(new Error(`Response timed out: ${timeout}`)),
            timeout,
          )
          socket.emit(eventName, request, (err, data) => {
            clearTimeout(timer)
            if (err) reject(err)
            else resolve(JSON.parse(data))
          })
        })
      }
      this._socket = socket
    }
    return this._socket
  }

  closeSocket() {
    const socket = this._socket
    this._socket = null
    return socket && socket.close()
  }

  handleAutoResponse(data) {
    const json = JSON.parse(data)
    let action = json.classObj.action
    if (json.classObj.actionPerformed) action += ':' + json.classObj.actionPerformed
    for (const method of this.modules) {
      if (action === method.triggerAction) {
        for (const handler of method.responseHandlers) {
          this.emit(
            handler.mobxEventName,
            handler.processMethod && handler.processMethod(json.classObj),
          )
        }
        return true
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

export class TableConnector extends BaseConnector {
  addOnUserChips = tableAddOnUserChips.requestMethod
  autoReBuyUserChips = tableAutoReBuyUserChips.requestMethod
  burstPopUp = tableBurstPopUp.requestMethod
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

  lobbyConnector: LobbyConnector

  constructor(lobbyConnector, config) {
    super(config)
    this.lobbyConnector = lobbyConnector
  }

  getTableModules() {
    return [
      tableDetailsForSpectators,
      tableFlipCardAction,
      tableGamePlayerRejoinAction,
      tableGameRoundDetails,
      tableNextRoundAction,
      tablePlayerStateChange,
      tableReserveSeatCancellation,
      tableReserveSeatTimerAction,
      tableResetTableAction,
      tableRoundStopAction,
      tableStartGameDetails,
      tableUserTurnRemainingTime,
      tableGameCallAction,
      tableGameCheckAction,
      tableGameFoldAction,
      tableGameRaiseAction,
      tableJoinGame,
      tableJoinWaitingList,
      tableLeaveSeat,
      tableReserveSeat,
      tableSendChatMessage,
      tableSendSmiley,
      tableSetWaitForBigBlindState,
      tableTopUpUserChips,
      tableUpdatePlayerNotes,
      tableUserSitOut,
      tableWinnerDetailsAction,
    ]
  }

  getSocket(roomId, tournamentId, serverId, lobbyId) {
    const config = this.getConfig()
    const params = {
      ...SOCKET_PARAMS,
      query: { cookie: 'authToken=' + this.lobbyConnector.getSession().SESSION_ID },
    }

    const url =
      config.OLD_TABLE + '/ws/' + (lobbyId === 1 ? roomId : `${serverId}:${tournamentId}T${roomId}`)
    this.setModules(this.getTableModules())

    return this.openSocket(url, params)
  }
}

export class TourneyConnector extends BaseConnector {
  getDetails = tourneyGetDetails.requestMethod
  reJoinTable = tourneyRejoinTable.requestMethod
  setUserRegistrationStatus = tourneySetUserRegistrationStatus.requestMethod
  spectateTable = tourneySpectateTable.requestMethod

  lobbyConnector: LobbyConnector

  constructor(lobbyConnector, config) {
    super(config)
    this.lobbyConnector = lobbyConnector
  }

  getTourneyModules() {
    return [
      tourneyMessages,
      tourneyRakeAndLoyalty,
      tourneyRakeAndLoyaltyTour,
      tourneyStakeDetails,
      tourneyUserStatus,
    ]
  }

  getSocket(roomId, tournamentId, serverId, lobbyId) {
    const config = this.getConfig()
    const params = {
      ...SOCKET_PARAMS,
      query: { cookie: 'authToken=' + this.lobbyConnector.getSession().SESSION_ID },
    }

    const url =
      config.OLD_TOURNEY_TABLE +
      '/ws/' +
      `${serverId}:${tournamentId}T` +
      (lobbyId === 2 ? `D` : `${roomId}`)

    this.setModules(this.getTourneyModules())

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

  _session: SessionData

  constructor(session, config) {
    super(config)
    this._session = session
  }

  getLobbyModules() {
    return [
      lobbyRefreshCashGameList,
      lobbyGetUserCashierDetails,
      lobbyUpdateGameSettings,
      lobbyTourneyRefreshList,
    ]
  }

  getSession() {
    return this._session
  }

  getSocket(): SocketClient {
    const config = this.getConfig()
    const params = { ...SOCKET_PARAMS, query: { cookie: 'authToken=' + this._session.SESSION_ID } }
    const url = `${config.OLD_LOBBY}/ws/mainLobby`
    this.setModules(this.getLobbyModules())
    return this.openSocket(url, params)
  }

  /**
   * Cash games table filter model.
   */
  private tableConnectors = {}

  getTableConnectors = () => this.tableConnectors

  createTableConnector = (roomId, tournamentId, serverId, lobbyId) => {
    const connectorsLength = Object.keys(this.tableConnectors).length
    const id = cyrb53(`tourney-${roomId}-${tournamentId}-${serverId}-${lobbyId}`)
    if (this.tableConnectors[id]) {
      return this.tableConnectors[id]
    } else if (connectorsLength < MAX_TABLE_CONNECTIONS) {
      const connector = new TableConnector(this, this.getConfig())
      const socket = connector.getSocket(roomId, tournamentId, serverId, lobbyId)
      this.tableConnectors[id] = connector
      return this.tableConnectors[id]
    } else {
      console.warn(`Already created maximum(${MAX_TABLE_CONNECTIONS}) connections allowed.`)
      return null
    }
  }

  removeTableConnector = id => {
    const connector = this.tableConnectors[id]
    if (connector) {
      connector.closeSocket()
      delete this.tableConnectors[id]
      return connector
    } else {
      console.warn(`Table connection doesn't exist.`)
      return false
    }
  }

  private tourneyConnectors = {}

  getTourneyConnectors = () => this.tourneyConnectors

  createTourneyConnector = (roomId, tournamentId, serverId, lobbyId) => {
    const connectorsLength = Object.keys(this.tourneyConnectors).length

    const id = cyrb53(`tourney-${roomId}-${tournamentId}-${serverId}-${lobbyId}`)
    if (this.tourneyConnectors[id]) {
      return this.tourneyConnectors[id]
    } else if (connectorsLength < MAX_TOURNEY_CONNECTIONS) {
      const connector = new TourneyConnector(this, this.getConfig())
      const socket = connector.getSocket(roomId, tournamentId, serverId, lobbyId)
      this.tourneyConnectors[id] = connector
      return this.tourneyConnectors[id]
    } else {
      console.warn(`Already created maximum(${MAX_TOURNEY_CONNECTIONS}) connections allowed.`)
      return null
    }
  }

  removeTourneyConnector = id => {
    const connector = this.tourneyConnectors[id]
    if (connector) {
      connector.closeSocket()
      delete this.tourneyConnectors[id]
      return connector
    } else {
      console.warn(`Tourney connection doesn't exist.`)
      return false
    }
  }
}
