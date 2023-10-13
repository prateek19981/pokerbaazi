import SocketClient from 'socket.io-client'
import EventEmitter from 'events'
import { isEqualWith } from 'lodash'
import { Buffer } from 'buffer'

import { Logger, Device, hash, RequestTrace } from '@utils'

import lobbyLogout from './methods/lobby/lobby-logout'
import lobbyGetGroupTableList from './methods/lobby/lobby-get-group-table-list'
import lobbyGetTableGroupList from './methods/lobby/lobby-get-table-group-list'
import lobbyGetRegisteredTourneys from './methods/lobby/lobby-get-registered-tourneys'
import lobbyGetUserOpenTableList from './methods/lobby/lobby-get-user-open-table-list'
import lobbyGetTourneyAllocatedTable from './methods/lobby/lobby-get-tourney-allocated-table'
import lobbyGetSimilarTable from './methods/lobby/lobby-get-similar-table'
import lobbyGetPrivateTableList from './methods/lobby/lobby-get-private-table-list'
import lobbyCreatePrivateTable from './methods/lobby/lobby-create-private-table'
import lobbyDeletePrivateTable from './methods/lobby/lobby-delete-private-table'
import lobbyJoinPrivateTable from './methods/lobby/lobby-join-private-table'
import lobbyRefreshBalance from './methods/lobby/lobby-refresh-balance'
import lobbyGetUserInfo from './methods/lobby/lobby-get-user-info'
import lobbySetTableSettings from './methods/lobby/lobby-set-table-settings'
import lobbySetUserAvatar from './methods/lobby/lobby-set-user-avatar'
import lobbyRefreshCashGameList from './methods/lobby/lobby-refresh-cash-game-list'
import lobbyTourneyRefreshList from './methods/lobby/lobby-refresh-tourney-list'
import lobbyUpdateSessionData from './methods/lobby/lobby-update-session-data'
import lobbyUpdateResponsibleGaming from './methods/lobby/lobby-update-responsible-gaming-data'

import tableShowNoBalancePopUp from './methods/table/table-show-no-balance-pop-up'
import tableDetailsForSpectators from './methods/table/table-details-for-spectator'
import tableBlockReserveAction from './methods/table/table-block-reserve-action'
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
import tableGetUserStatistics from './methods/table/table-get-user-statistics'
import tableGetTourneyDetails from './methods/table/table-get-tourney-details'
import tableGetTourneyStakeDetails from './methods/table/table-get-tourney-stake-details'
import tableSpectateTourneyTable from './methods/table/table-spectate-tourney-table'
import tableGetUserTopUpAvailability from './methods/table/table-get-user-top-up-availability'
import tableAddOnUserChips from './methods/table/table-add-on-user-chips'
import tableAutoReBuyUserChips from './methods/table/table-rebuy-chips-auto'
import tableGetUserAddOnAvailability from './methods/table/table-get-user-add-on-availability'
import tableGetUserReBuyAvailability from './methods/table/table-get-user-rebuy-availability'
import tableGetAutoRebuyDetails from './methods/table/table-get-rebuy-details'
import tableSetAutoAddOn from './methods/table/table-set-auto-add-on'
import tableSetAutoRebuy from './methods/table/table-set-auto-rebuy'
import tableReBuyChips from './methods/table/table-rebuy-chips-manual'
import tableResetOnReBuy from './methods/table/table-reset-table-on-rebuy'
import tableGetAddOnDetails from './methods/table/table-get-add-on-details'
import tableGetTourneyMessage from './methods/table/table-get-tourney-message'
import tableSetRit from './methods/table/table-set-rit'
import tableSetStraddle from './methods/table/table-set-straddle'
import tableInit from './methods/table/table-init'
import tableJoinGame from './methods/table/table-join-game'
import tableJoinWaitingList from './methods/table/table-join-waiting-list'
import tableLeaveSeat from './methods/table/table-leave-seat'
import tablePlayerStateChange from './methods/table/table-player-state-change'
import tableQuit from './methods/table/table-quit'
import tableReserveSeat from './methods/table/table-reserve-seat'
import tableResetTableAction from './methods/table/table-reset-table-action'
import tableRoundStopAction from './methods/table/table-round-stop-action'
import tableSendChatMessage from './methods/table/table-send-chat-message'
import tableSendEmoji from './methods/table/table-send-emoji'
import tableSetUserAdvanceAction from './methods/table/table-set-user-advance-action'
import tableSetWaitForBigBlindState from './methods/table/table-set-wait-for-big-blind-state'
import tableStartGameDetails from './methods/table/table-start-game-details'
import tableTopUpUserChips from './methods/table/table-top-up-user-chips'
import tableUpdatePlayerNotes from './methods/table/table-update-player-notes'
import tableUserSitOut from './methods/table/table-user-sit-out'
import tableOtherUserSitOut from './methods/table/table-other-user-sit-out'
import tableUserTurnRemainingTime from './methods/table/table-user-turn-remaining-time'
import tableWinnerDetailsAction from './methods/table/table-winner-details-action'
import tableGetBountyDetails from './methods/table/table-get-bounty-details'
import tableShiftPlayers from './methods/table/table-shift-players-init'
import tableCollectChips from './methods/table/table-collect-chips'
import tableGetWinningPercentage from './methods/table/table-get-winning-percentage'
import tableSetShowCards from './methods/table/table-set-show-cards'
import tableGetFinalTable from './methods/table/table-get-final-table'
import tableDealMakingButton from './methods/table/table-get-deal-making'
import tableDealMakingAction from './methods/table/table-deal-making-action'
import tableGetPromotionalMessage from './methods/table/table-get-promotional-message'
import tableThrowObject from './methods/table/table-throw-object'

import tourneyGetDetails from './methods/tourney/tourney-get-details'
import tourneyRejoinTable from './methods/tourney/tourney-rejoin-table'
import tourneySetUserRegistrationStatus from './methods/tourney/tourney-set-user-registration-status'
import tourneySpectateTable from './methods/tourney/tourney-spectate-table'
import tourneyStakeDetails from './methods/tourney/tourney-stake-details'
import { GameState } from '../../screens/poker-tables/poker-table-main/poker-table-main-state'
import { Sentry } from '@baazi-games/rn-services-sentry'
import { FirebasePerformanceTypes } from '@react-native-firebase/perf'

export const RESPONSE_TIMEOUT = 15000

export const DEBOUNCE_TIME = 100

export const LOGS_ENABLED = false

export interface ConnectorConfig {
  OLD_LOBBY: string
  OLD_TABLE: string
  OLD_TOURNEY_TABLE: string
  LOBBY_SOCKET_CONFIG: any
  TABLE_SOCKET_CONFIG: any
}

export interface SessionData {
  SESSION_ID: string
  USER_ID: number
  USERNAME: string
}

export abstract class BaseConnector extends EventEmitter.EventEmitter {

  enableDisconnectionTrace = false
  socketTrace = new RequestTrace()
  socketConnectionTrace :FirebasePerformanceTypes.Trace = null
  socketReConnectionTrace :FirebasePerformanceTypes.Trace = null

  startSocketConnectionTrace = async (identifier, attributes = {}) => {
    Logger.log("====> init ws Connection Trace", identifier)
    this.socketConnectionTrace = await this.socketTrace.startTrace(identifier, attributes)
  }

  stopSocketConnectionTrace = async (attributes = {}) => {
    this.socketConnectionTrace && Logger.log("====> stop ws Connection Trace")
    this.socketConnectionTrace && this.socketTrace.endTrace(this.socketConnectionTrace, attributes)
  }

  startSocketReConnectionTrace = async (identifier, attributes = {}) => {
    Logger.log("====> init ws Reconnection Trace", identifier)
    this.socketReConnectionTrace = await this.socketTrace.startTrace(identifier, attributes)
  }

  stopSocketReConnectionTrace = async (attributes = {}) => {
    this.socketReConnectionTrace && Logger.log("====> stop ws Reconnection Trace")
    this.socketReConnectionTrace && this.socketTrace.endTrace(this.socketReConnectionTrace, attributes)
  }

  readonly _config: ConnectorConfig

  private _socket: SocketClient

  protected _pendingResponses = { }

  protected _responseQueue = { }

  protected _responseTimers: any = {}

  protected constructor(config: ConnectorConfig) {
    super()
    this._config = config
  }

  protected getConfig(): ConnectorConfig {
    return this._config
  }

  protected getAutoResponseModules() {
    return { }
  }

  get isConnected () {
    return this._socket && this._socket.connected
  }

  protected async socketOpen(url, params): SocketClient {
    const tourneyId = params?.tourneyId
    const requestTrace = new RequestTrace()
    let socketAttributes = {} // this changes on the fact wether the params have tourney id.
    let socketUrl = ''
    if (tourneyId) {
      socketUrl = url.split('1:')[0]
      socketAttributes = { tourneyId: String(params?.tourneyId) ?? '' }
    } else {
      socketUrl = url
      socketAttributes = {
        cookie: params?.query?.cookie ?? '',
        userid: String(params?.userId) ?? '',
      }
    }
    return new Promise((resolve, reject) => {
      const socketConnectCallback = async (data) => {
        try {
          await requestTrace.logTrace(socketUrl, ":connected", socketAttributes)
          this.log('connect', data)
          this.clearResponseTimers()
          this.emit('connected', data)
          resolve(this._socket)

          if (this.enableDisconnectionTrace) {
            await this.stopSocketReConnectionTrace({})
          } else {
            await this.stopSocketConnectionTrace({})
          }

          this.enableDisconnectionTrace = false
          this.socketConnectionTrace = null
          this.socketReConnectionTrace = null
        } catch (e) {
          Logger.error(this.getTag(), 'socketConnectCallback', data, e)
        }
      }

      const socketConnectErrorCallback = async (error) => {
        try {
          const errorReason = JSON.stringify(error?.description)
          const errorAttribute = { error: errorReason.length >= 100 ? errorReason.slice(0, 99) : errorReason }
          await requestTrace.logTrace(socketUrl, `:${error.type}`, errorAttribute)
          this.log('connect_error', error)
          this.emit('connect_error', error)
          reject(error)
        } catch (e) {
          Sentry.error(e)
          Logger.error(this.getTag(), 'socketConnectCallback', error, e)
        }
      }

      const socketDisconnectCallback = (data) => {
        this.log('disconnect', data)
        this.clearResponseTimers()
        this.emit('disconnect', data)
      }

      const socketReconnectCallback = async (data:number) => {
        this.log('reconnect_attempt', data)
        this.emit('reconnect_attempt', data)
        if (!this.enableDisconnectionTrace) {
          this.enableDisconnectionTrace = true
          this.startSocketReConnectionTrace(params?.socketIdentifier + " : Reconnnection", {})
        }
      }

      const socketReconnectFailedCallback = (data:number) => {
        this.log('reconnect_failed', data)
        this.emit('reconnect_failed', data)
      }

      const socketErrorCallback = async (error) => {
        this.log('error', error)
        this.clearResponseTimers()
        this.emit('error', error)
        try {
          const errorAttribute = {
            type: error?.name ?? error?.type ?? '',
            message: error?.message ?? '',
            stack: error?.stack ?? '',
          }
          await requestTrace.logTrace(socketUrl, `:${errorAttribute.type}`, errorAttribute)
        } catch (e) {
          // Sentry.error(e)
        }
      }

      const socketResponseCallback = (data) => {
        this.log('response', data)
        this.handleAutoResponse(data)
      }

      if (!this._socket) {

        const UA = [
          `${Device.model} `,
          `${Device.manufacturer} `,
          `${Device.brand} (`,
          `${Device.OS} `,
          `${Device.systemVersion}; Build/`,
          `${Device.oSBuildId};)`,
        ]

        // this.socketConnectionTrace =  this.socketTrace.startTrace(params?.socketIdentifier + "/connection")
        this.startSocketConnectionTrace(params?.socketIdentifier + " : Connection", {})
        const socket = SocketClient.connect(url, {
          extraHeaders: { 'User-Agent': UA.join('') },
          ...this._config.LOBBY_SOCKET_CONFIG,
          ...params,
        })
        this._socket = socket
        socket.on('connect', socketConnectCallback)
        socket.on('connect_error', socketConnectErrorCallback)
        socket.on('disconnect', socketDisconnectCallback)
        socket.on('reconnect_attempt', socketReconnectCallback)
        socket.on('reconnect_failed', socketReconnectFailedCallback)
        socket.on('error', socketErrorCallback)
        socket.on('response', socketResponseCallback)

      } else if (!this._socket.connected) {
        this._socket.connect()
      } else {
        resolve(this._socket)
      }

    })
  }

  private debounceResponse(newResponse: any, action: string, time: number = DEBOUNCE_TIME) {

    const equalityCustomizer = (newValue, oldValue, key) => {

      if (key === 'timestamp') {
        return (this.parseInt(newValue) - this.parseInt(oldValue)) < time
      }

      return undefined
    }

    if (this._responseQueue[action]) {
      const oldResponse = this._responseQueue[action]
      return isEqualWith(newResponse, oldResponse, equalityCustomizer)
    }

    return false
  }

  private clearResponseQueue() {

    for (const action in this._responseQueue) {
      if (this._responseQueue[action] && ((Date.now() - this._responseQueue[action].timestamp) > DEBOUNCE_TIME)) {
        delete this._responseQueue[action]
      }
    }

  }

  private handleAutoResponse(data) {

    let json = null
    try {
      json = JSON.parse(data)
    } catch (err) {
      Logger.warn('Could not parse auto response: ', data)
      return
    }

    if (json.classObj) {
      let action = json.classObj.action
      if (json.classObj.actionPerformed) {
        action += ':' + json.classObj.actionPerformed
      }
      this.logAutoResponse(action, json)
      // Adding the timestamp of receiving the response
      json.classObj.timestamp = Date.now()

      // Checking if response is duplicate or not
      const isResponseDuplicate = this.debounceResponse(json.classObj, action)

      // Clearing expired responses from response queue
      this.clearResponseQueue()

      this._responseQueue[action] = json.classObj

      // If response is not a duplicate then only we process that response
      if (!isResponseDuplicate) {

        if (this._pendingResponses[action]) {
          this.emit(action, json)
        } else {
          const autoResponseModules = this.getAutoResponseModules()

          const handlerMethod = autoResponseModules[action]
          if (handlerMethod && handlerMethod.responseHandlers) {
            for (const handler of handlerMethod.responseHandlers) {
              if (action === handler.triggerAction) {
                handler.processMethod && handler.processMethod.call(this, json, true)
              }
            }
          }
        }
      }
    } else {
      Logger.warn('Did not get classObj in response: ', data)
    }
  }

  protected emitAsync = (type, params, waitEvents?, timeout = RESPONSE_TIMEOUT) => {
    return new Promise((resolve, reject) => {

      // maintain an internal table of event arrival statuses
      // subscribe to all events
      // start timer
      // if timer expires - reject + detach handlers
      // if all events arrive - resolve + detach handlers
      if (this._socket && this._socket.connected) {

        const request = { type, classObj: params }
        const cumulativeResponse = { }

        const waitForResponses = waitEvents && waitEvents.length

        if (waitForResponses) {

          let responsesRemaining = waitEvents.reduce((count, event) => {
            return count + (event.count || 1)
          }, 0)

          const responseHandler = (event, data) => {

            this._pendingResponses[event.triggerAction]--

            const eventResponse = event.processMethod && event.processMethod.call(this, data, false)
            if (eventResponse) {

              if (event.count) {
                if (cumulativeResponse[event.triggerAction]) {
                  cumulativeResponse[event.triggerAction].push(eventResponse)
                } else {
                  cumulativeResponse[event.triggerAction] = [eventResponse]
                }

                !this._pendingResponses[event.triggerAction] && this.removeAllListeners(event.triggerAction)
              } else {
                cumulativeResponse[event.triggerAction] = eventResponse
              }

            }

            if (!--responsesRemaining) {
              clearTimeout(this._responseTimers[type])
              delete this._responseTimers[type]
              resolve(Object.keys(cumulativeResponse) ? cumulativeResponse : true)
            }
          }

          waitEvents.forEach(event => {

            this._pendingResponses[event.triggerAction] = event.count || 1
            delete this._responseQueue[event.triggerAction]

            if (event.count) {
              this.on(event.triggerAction, (data) => responseHandler(event, data))
            } else {
              this.once(event.triggerAction, (data) => responseHandler(event, data))
            }

          })

          this._responseTimers[type] = setTimeout(() => {

            // Taking out all events which were not supposed to fail and their response is not received.
            const failedEvents = waitEvents.filter(event => !event.canFail && this._pendingResponses[event.triggerAction])

            waitEvents.forEach(event => {
              this._pendingResponses[event.triggerAction] = false
              this.removeAllListeners(event.triggerAction)
            })

            if (failedEvents.length) {
              reject(new Error(`Request ${type} timed out: ${timeout}`))
            } else {
              resolve(cumulativeResponse)
            }

          }, timeout)

        } else {

          this._responseTimers[type] = setTimeout(() => {
            reject(new Error(`Request ${type} timed out: ${timeout}`))
          }, timeout)

        }

        Logger.log('Sending Request', this.getTag(), request)

        this._socket.emit('request', request, (err, data) => {
          Logger.log('Got Response', request, err, data)
          if (!waitForResponses) {
            clearTimeout(this._responseTimers[type])
            delete this._responseTimers[type]
          }
          if (err) {
            reject(err)
          } else if (!data) {
            if (!waitForResponses) resolve(true)
          } else {
            if (!waitForResponses) {
              try {
                data = JSON.parse(data)
                if (!data.classObj) data.classObj = {}
              } catch (e) {
                // Remove below replacement once it is fixed on backend, backend team has been informed.
                data = data.replace(',', '')
                try { data = JSON.parse(data) } catch (err) {}
                if (!data.classObj) data.classObj = {}
              }
              if (data.classObj) {
                data.classObj.timestamp = Date.now()
                resolve(data)
              } else {
                reject(new Error(`Did not get classObj in response ${type}: ${data}`))
              }
            }
          }
        })

      } else {
        reject(new Error(`Socket is not connected at ${type}`))
      }

    })
  }

  public parseInt(value, defaultValue = 0): number {
    return (value === undefined || value === null || isNaN(+value)) ? defaultValue : parseInt(value)
  }

  public parseFloat(value, defaultValue = 0.0): number {
    return (value === undefined || value === null || isNaN(+value)) ? defaultValue : parseFloat(value)
  }

  public parseString(value, defaultValue = ''): string {
    return (value === undefined || value === null) ? defaultValue : String(value)
  }

  public parseBool(value, defaultValue = false): boolean {
    return (value === undefined || value === null) ? defaultValue : !!value
  }

  public encodeBase64(value: string): string {
    return Buffer.from(value).toString('base64')
  }

  public decodeBase64(value: string): string {
    return Buffer.from(value, 'base64').toString()
  }

  public getId(prefix: string, value: string) {
    return `${prefix}-${hash(value)}`
  }

  public fireDataEvent(type, params) {
    return this.emit('connector', 'data', type, params)
  }

  public fireAnimationEvent(type, params) {
    return this.emit('connector', 'animation', type, params)
  }

  public fireRequestEvent(type, params) {
    return this.emit('connector', 'request', type, params)
  }

  // Allows to hook into socket events when game table screen mounts
  public attachEventHandler(eventHandler: (type: string, event: string, params: any) => void, eventFilter?: string) {
    const listener = (type: string, event: string, params: any) => {
      if (eventFilter && eventFilter !== event) {
        return null
      }
      eventHandler(type, event, params)
    }
    this.on('connector', listener)
    return () => this.detachEventHandler(listener)
  }

  // Detaches socket event listener when game table screen unmounts
  public detachEventHandler(listener?: (...args: any[]) => void) {
    if (listener) {
      this.removeListener('connector', listener)
    } else {
      this.removeAllListeners('connector')
    }
  }

  public clearResponseTimers() {
    Object.values(this._responseTimers).forEach((timer: any) => clearTimeout(timer))
    this._responseTimers = {}
  }

  public disconnect() {
    this._socket && this._socket.disconnect()
  }

  public destroy() {
    this._socket && this._socket.disconnect()
    this._socket = null
  }

  private logAutoResponse(url: string, body: any, duration = 0, status = 200) {
    if (Device.isDebug && LOGS_ENABLED) {
      const method = this.getTag()
      const headers = ''
      const request = { url: url || 'EmptyResponseAction', method, headers }
      const response = { body: body || {}, status, headers }
      Logger.tron.apiResponse(request, response, duration)
    }
  }

  private log(message?: any, ...optionalParams: any[]) {
    if (Device.isDebug && LOGS_ENABLED) {
      Logger.log(this.getTag(), message, ...optionalParams)
    }
  }

  public abstract getTag(): string

}

export class LobbyConnector extends BaseConnector {

  logout = lobbyLogout.requestMethod
  getCashGameTableList = lobbyGetGroupTableList.requestMethod
  getTableGroupList = lobbyGetTableGroupList.requestMethod
  getRegisteredTourneys = lobbyGetRegisteredTourneys.requestMethod
  getUserOpenTableList = lobbyGetUserOpenTableList.requestMethod
  getSimilarTable = lobbyGetSimilarTable.requestMethod
  getPrivateTableList = lobbyGetPrivateTableList.requestMethod
  createPrivateTable = lobbyCreatePrivateTable.requestMethod
  deletePrivateTable = lobbyDeletePrivateTable.requestMethod
  joinPrivateTable = lobbyJoinPrivateTable.requestMethod
  getUserInfo = lobbyGetUserInfo.requestMethod
  setTableSettings = lobbySetTableSettings.requestMethod
  setUserAvatar = lobbySetUserAvatar.requestMethod
  getUserBalance = lobbyRefreshBalance.requestMethod
  updateSessionData = lobbyUpdateSessionData.requestMethod
  updateResponsibleGamingData = lobbyUpdateResponsibleGaming.requestMethod

  private readonly _session: SessionData

  constructor(config, session: SessionData) {
    super(config)
    this._session = session
  }

  getAutoResponseModules() {
    return {
      'RoomRefreshResponse': lobbyRefreshCashGameList,
      'TournamentRoomRefreshResponse': lobbyTourneyRefreshList,
      'BalanceRefreshResponse': lobbyRefreshBalance,
      'CashGamePlayedTablesResponse': lobbyGetUserOpenTableList,
      'OfcCashGamePlayedTablesResponse': lobbyGetUserOpenTableList,
      'TournamentTableStartResponse': lobbyGetTourneyAllocatedTable,
      'LogoutResponse': lobbyLogout,
      'TournamentGamePlayedTablesResponse': lobbyGetUserOpenTableList
    }
  }

  getSession(): SessionData {
    return this._session
  }

  connect(): SocketClient {
    const config = this.getConfig()
    const url = `${config.OLD_LOBBY}/ws/mainLobby`
    const params = { ...config.LOBBY_SOCKET_CONFIG, socketIdentifier: url, query: { cookie: 'authToken=' + this._session.SESSION_ID }, userId: this._session.USER_ID }

    return this.socketOpen(url, params)
  }

  getTag(): string {
    return 'LobbyConnector'
  }

}

// This connector is used for both Cash Games and Tournament game tables!
export class TableConnector extends BaseConnector {

  showNoBalancePopUp = tableShowNoBalancePopUp.requestMethod
  gameCallAction = tableGameCallAction.requestMethod
  gameCheckAction = tableGameCheckAction.requestMethod
  gameFoldAction = tableGameFoldAction.requestMethod
  gameRaiseAction = tableGameRaiseAction.requestMethod
  getGameHandHistory = tableGetGameHandHistory.requestMethod
  getProfitLossDetails = tableGetProfitLossDetails.requestMethod
  getUserStatistics = tableGetUserStatistics.requestMethod
  getTourneyDetails = tableGetTourneyDetails.requestMethod
  getUserTopUpAvailability = tableGetUserTopUpAvailability.requestMethod
  addOnChips = tableAddOnUserChips.requestMethod
  autoReBuyUserChips = tableAutoReBuyUserChips.requestMethod
  getUserAddOnAvailability = tableGetUserAddOnAvailability.requestMethod
  reBuyAvailability = tableGetUserReBuyAvailability.requestMethod
  reBuyChips = tableReBuyChips.requestMethod
  spectateTourneyTable = tableSpectateTourneyTable.requestMethod
  init = tableInit.requestMethod
  joinGame = tableJoinGame.requestMethod
  joinWaitingList = tableJoinWaitingList.requestMethod
  leaveSeat = tableLeaveSeat.requestMethod
  quit = tableQuit.requestMethod
  reserveSeat = tableReserveSeat.requestMethod
  sendChatMessage = tableSendChatMessage.requestMethod
  sendEmoji = tableSendEmoji.requestMethod
  throwObject = tableThrowObject.requestMethod
  setUserAdvanceAction = tableSetUserAdvanceAction.requestMethod
  setWaitForBigBlindState = tableSetWaitForBigBlindState.requestMethod
  topUpUserChips = tableTopUpUserChips.requestMethod
  updatePlayerNotes = tableUpdatePlayerNotes.requestMethod
  userSitOut = tableUserSitOut.requestMethod
  setRit = tableSetRit.requestMethod
  setStraddle = tableSetStraddle.requestMethod
  setAutoAddOn = tableSetAutoAddOn.requestMethod
  setAutoRebuy = tableSetAutoRebuy.requestMethod
  setShowCards = tableSetShowCards.requestMethod
  getDealMakingData = tableDealMakingButton.requestMethod
  agreeDealMaking = tableDealMakingAction.requestMethod

  // Added to remove linting errors
  reserveSeatRequest = (..._) => {}
  takeSeatRequest = (..._) => {}
  setSeatAnimShown = (..._) => {}

  private readonly _lobbyConnector: LobbyConnector
  private readonly _gameType: number
  private readonly _roomId: string
  private readonly _gameId: number
  private readonly _tourneyId: string
  private readonly _lobbyId: number
  private readonly _serverId: string
  private readonly _serverUrl: string
  public gameState = new GameState()
  public previousUserSeatId = null

  constructor(config, lobbyConnector, gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl?) {
    super(config)
    this._lobbyConnector = lobbyConnector
    this._gameType = gameType
    this._roomId = roomId
    this._gameId = gameId
    this._tourneyId = tourneyId
    this._lobbyId = lobbyId
    this._serverId = serverId
    this._serverUrl = serverUrl
  }

  getLobbyConnector(): LobbyConnector {
    return this._lobbyConnector
  }

  get gameType() {
    return this._gameType
  }

  get roomId() {
    return this._roomId
  }

  get gameId() {
    return this._gameId
  }

  get isTourney() {
    return this._lobbyId !== 1
  }

  getAutoResponseModules() {
    return {
      'IpBlockResponse': tableBlockReserveAction,
      'SpectatorResponse': tableDetailsForSpectators,
      'FlipCardResponse': tableFlipCardAction,
      'RoundResponse': tableGameRoundDetails,
      'StateChangeResponse': tablePlayerStateChange,
      'ResetResponse': tableResetTableAction,
      'RoundStopResponse': tableRoundStopAction,
      'StartGameResponse': tableStartGameDetails,
      'TimeRemainResponse': tableUserTurnRemainingTime,
      'UserJoinActionResponse': tableJoinGame,
      'JoinTableResponse': tableJoinGame,
      'WaitingListResponse': tableJoinWaitingList,
      'UserStandActionResponse': tableLeaveSeat,
      'ChatMessageResponse': tableSendChatMessage,
      'SmilyResponse': tableSendEmoji,
      'WaitBBStateResponse': tableSetWaitForBigBlindState,
      'TopupResponse': tableTopUpUserChips,
      'PlayerNotesResponse': tableUpdatePlayerNotes,
      'SitOutResponse': tableUserSitOut,
      'WinnerResponse': tableWinnerDetailsAction,
      'BurstPopupResponse': tableShowNoBalancePopUp,
      'TournamentMessageResponse': tableGetTourneyMessage,
      'TournamentInfoResponse': tableGetTourneyStakeDetails,
      'RebuyAutoButtonResponse': tableGetAutoRebuyDetails,
      'RebuyAutoResponse': tableAutoReBuyUserChips,
      'AddonResponse': tableAddOnUserChips,
      'AddonAutoButtonShowHideResponse': tableGetAddOnDetails,
      'ResetRebuyAutoButtonResponse': tableResetOnReBuy,
      'TournamentTableWindowRefreshResponse': tableShiftPlayers,
      'ChipsCollectResponse': tableCollectChips,
      'BountyEliminatedResponse': tableGetBountyDetails,
      'WinPercentageResponse': tableGetWinningPercentage,
      'UserButtonActionResponse:Call': tableGameCallAction,
      'UserButtonActionResponse:Check': tableGameCheckAction,
      'UserButtonActionResponse:Fold': tableGameFoldAction,
      'UserButtonActionResponse:Raise': tableGameRaiseAction,
      'UserButtonActionResponse:AllIn': tableGameAllInAction,
      'UserSeatActionResponse:sitaction': tableOtherUserSitOut,
      'UserSeatActionResponse:backaction': tableGamePlayerRejoinAction,
      'UserSeatActionResponse:reservedaction': tableReserveSeat,
      'UserSeatActionResponse:reservedcancelaction': tableReserveSeat,
      'UserSeatActionResponse:reservedtimeraction': tableReserveSeat,
      'ThemeEngineResponse': tableGetFinalTable,
      'DealResponse': tableDealMakingButton,
      'DealProcessResponse': tableDealMakingAction,
      'PromotionalMessageResponse': tableGetPromotionalMessage,
      'ThrowObjectResponse': tableThrowObject
    }
  }

  connect() {
    const url = ('wss://' + this._serverUrl + '/ws/') +
      (this._lobbyId === 1 ? this._roomId : `${this._serverId}:${this._tourneyId}T${this._roomId}`)
    const socketIdentifier = 'wss://' + this._serverUrl + '/ws/'
    const params = {
      ...this._config.TABLE_SOCKET_CONFIG,
      query: { cookie: 'authToken=' + this._lobbyConnector.getSession().SESSION_ID },
      socketIdentifier,
    }
    return this.socketOpen(url, params)
  }

  getTag(): string {
    return 'TableConnector'
  }

}

// This is an additional connector used in tournament details only.
export class TourneyConnector extends BaseConnector {

  getTourneyDetails = tourneyGetDetails.requestMethod
  reJoinTable = tourneyRejoinTable.requestMethod
  setUserRegistrationStatus = tourneySetUserRegistrationStatus.requestMethod
  spectateTable = tourneySpectateTable.requestMethod

  private readonly _lobbyConnector: LobbyConnector
  private readonly _tourneyId: string
  private readonly _serverId: string
  private readonly _serverUrl: string

  constructor(config, lobbyConnector, tourneyId, serverId, serverUrl) {
    super(config)
    this._lobbyConnector = lobbyConnector
    this._tourneyId = tourneyId
    this._serverId = serverId
    this._serverUrl = serverUrl
  }

  get tourneyId() { return this._tourneyId }

  get serverId() { return this._serverId }

  get serverUrl() { return this._serverUrl }

  getLobbyConnector(): LobbyConnector {
    return this._lobbyConnector
  }

  getAutoResponseModules() {
    return {
      'TournamentDetailsResponse': tourneyGetDetails,
      'TournamentInfoResponse': tourneyStakeDetails,
    }
  }

  connect() {
    const url = 'wss://' + this._serverUrl + '/ws/' + `${this._serverId}:${this._tourneyId}TD`
    const socketIdentifier = 'wss://' + this._serverUrl + '/ws/'
    const params = { query: { cookie: 'authToken=' + this._lobbyConnector.getSession().SESSION_ID }, tourneyId: this.tourneyId, socketIdentifier }
    return this.socketOpen(url, params)
  }

  getTag(): string {
    return 'TourneyConnector'
  }

}
