import * as SFS2X from 'sfs2x-api'
import { Buffer } from 'buffer'
import EventEmitter from 'events'

import { Logger } from '@baazi-games/rn-services-logger'
import { config } from '@config'
import { Device, hash, RequestTrace } from '@utils'

import * as CONSTANTS from './methods/sfs-connector-methods'
import loginRequest from './methods/login/login'
import joinRoomRequest from './methods/game-table/join-room-request'
import reserveSeat from './methods/game-table/table-reserve-seat'
import takeSeat from './methods/game-table/table-take-seat'
import leaveSeat from './methods/game-table/table-leave-seat'
import topUpLoad from './methods/game-table/table-top-up-load'
import topUp from './methods/game-table/table-top-up'
import sendChatMessage from './methods/game-table/table-chat-request'
import sendEmoji from './methods/game-table/table-send-emoji'
import userProfitLoss from './methods/game-table/table-user-profit-loss'
import userStatistics from './methods/game-table/table-user-statistics'
import sitOut from './methods/game-table/table-sitout'
import waitingList from './methods/game-table/table-waiting-list'
import showCardsRequest from './methods/game-table/table-show-cards'
import autoPostBB from './methods/game-table/table-auto-post-bbr-state-request'
import rabbitRunCards from './methods/game-table/table-rabbit-run-cards'
import userAction from './methods/game-table/table-user-action'
import runItTwice from './methods/game-table/table-run-it-twice'
import playerNotes from './methods/game-table/table-player-notes'
import advancePlayerAction from './methods/game-table/table-advance-player-action-request'
import joinGameAfterSitOut from './methods/game-table/join-game-request-after-sitout'
import lobbyDummyRequest from './methods/game-table/lobby-dummy-request'
import showHoleCards from './methods/game-table/table-show-hole-cards'
import joinZoomGame from './methods/game-table/join-zoom-game-request'
import leaveZoomGame from './methods/game-table/table-leave-zoom-game'
import roomDetails from './methods/game-table/lobby-get-room-details'
import gameInit from './methods/game-table/table-game-init'
import seatInfo from './methods/game-table/table-seat-info'
import seatAction from './methods/game-table/table-seat-action'
import gameReady from './methods/game-table/table-game-ready'
import potInfo from './methods/game-table/table-pot-info'
import gameStart from './methods/game-table/table-start-game-details'
import userTurn from './methods/game-table/table-user-turn'
import dealerCards from './methods/game-table/table-dealer-cards-details'
import holeCards from './methods/game-table/table-user-hole-cards-details'
import cumulativeWinnerInfo from './methods/game-table/table-game-cumulative-winner-info'
import tableInit from './methods/game-table/table-init'
import zoomUserAction from './methods/game-table/table-zoom-user-action'
import playerInfo from './methods/game-table/table-player-info'
import leaveRoomRequest from './methods/game-table/leave-room-request'
import tableQuit from './methods/game-table/table-quit'
import throwObject from './methods/game-table/table-throw-object'
import handStrength from './methods/game-table/table-hand-strength'
import resetTableData from './methods/game-table/table-reset'
import straddle from './methods/game-table/table-set-straddle'
import joinSimilar from './methods/game-table/lobby-join-similar-table'
import tableGetGameHandHistory from './methods/game-table/table-get-game-hand-history'
import tableGetWinningPercentage from './methods/game-table/table-get-winning-percentage'
import restoreZoomLobby from './methods/game-table/restore-zoom-lobby'
import tableDealerChat from './methods/game-table/table-dealer-chat'
import userBalanceInfo from './methods/game-table/user-balance-info'
import tableGameBalance from './methods/game-table/table-game-balance'
import setTableSettings from './methods/game-table/set-table-settings'
import lobbyDetails from './methods/game-table/get-lobby-details'
import zoomLobbyPlayerStatus from './methods/game-table/table-zoom-lobby-player-status'
import zoomLobbyUserInfo from './methods/game-table/zoom-lobby-user-info'
import zoomLobbyQuitGame from './methods/game-table/zoom-lobby-quit-game'
import removeUserChips from './methods/game-table/remove-chips-request'
import joinGameRequest from './methods/game-table/join-game-request'
import getLobbyBalance from './methods/game-table/lobby-balance-refresh'
import tableMaintenanceMessage from './methods/game-table/table-maintenance-message'
import { roomManager } from './room-manager'
import { ACTION_ID } from './constants'
import { sfsLoginDetails } from './sfs-login-details'
import { GameState } from '../../screens/poker-tables/poker-table-main/poker-table-main-state'
import { v4 as uuid } from 'uuid'
import { GAME_TYPE, LOBBY_ID } from '@constants'
import { ErrorHandler } from '../error-handler'

const RESPONSE_TIMEOUT = 5000
export const joinedZoomLobby = new Map()
export const SFS_IDLE_DISCONNECTION = SFS2X.ClientDisconnectionReason.IDLE
export const SFS_UNKNOWN_DISCONNECTION = SFS2X.ClientDisconnectionReason.UNKNOWN

export abstract class SfSBaseConnector extends EventEmitter.EventEmitter {

  protected sfs: SFS2X.SmartFox
  protected _pendingResponses = {}
  protected _responseTimers: any = {}
  private _LOBBY_ROOM_NAME = 'Lobby'

  get LOBBY_ROOM_NAME(): string {
    return this._LOBBY_ROOM_NAME
  }

  get joinedZoomLobby(): Map<string, any> {
    return joinedZoomLobby
  }

  public parseInt(value, defaultValue = 0): number {
    return value === undefined || value === null || isNaN(+value) ? defaultValue : parseInt(value)
  }

  public parseFloat(value, defaultValue = 0.0): number {
    return value === undefined || value === null || isNaN(+value) ? defaultValue : parseFloat(value)
  }

  public parseString(value, defaultValue = ''): string {
    return value === undefined || value === null ? defaultValue : String(value)
  }

  public parseBool(value, defaultValue = false): boolean {
    return value === undefined || value === null ? defaultValue : !!value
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

  // public hasProperty(obj, prop, defaultValue = false) {
  //   return prop === undefined || prop === null ? defaultValue : this.parseBool(obj?.hasOwnProperty(prop))
  // }

  public fireDataEvent(type, params) {
    return this.emit('sfsConnector', 'data', type, params)
  }

  public fireLobbyDataEvent(type, params) {
    return this.emit('zoomLobbyConnector', 'data', type, params)
  }

  public fireAnimationEvent(type, params) {
    return this.emit('sfsConnector', 'animation', type, params)
  }

  public fireRequestEvent(type, params) {
    return this.emit('sfsConnector', 'request', type, params)
  }

  // Allows to hook into socket events when game table screen mounts
  public attachEventHandler(eventHandler: (type: string, event: string, params: any) => void, eventFilter?: string) {
    const listener = (type: string, event: string, params: any) => {
      if (eventFilter && eventFilter !== event) {
        return null
      }
      eventHandler(type, event, params)
    }
    this.on('sfsConnector', listener)
    return () => this.detachEventHandler(listener)
  }

  // Detaches socket event listener when game table screen unmounts
  public detachEventHandler(listener?: (...args: any[]) => void) {
    if (listener) {
      this.removeListener('sfsConnector', listener)
    } else {
      this.removeAllListeners('sfsConnector')
    }
  }

  public byteArrToString(array) {
    return array.map(byte => String.fromCharCode(byte)).join("")
  }

  sendExtensionRequest(requestId, requestData?, room?) {
    try {
      if (this.sfs) {
        const params = requestData ? JSON.stringify(requestData) : requestData
        const data = params ? new SFS2X.SFSObject() : null
        if (data) data.putUtfString('data', params)
        if (requestId !== CONSTANTS.LOBBY_DUMMY_REQUEST) {
          Logger.warn('REQUEST ', requestId, params)
        }
        this.sfs.send(new SFS2X.ExtensionRequest(requestId, data, room))
      }
    } catch (error) {
      Logger.error('REQUEST_ERROR ', requestId, JSON.stringify(requestData), error)
    }
  }

  protected emitAsync = (type: string, params, roomName: string, waitEvents?, timeout = RESPONSE_TIMEOUT, sendRequest = true) => {
    return new Promise((resolve, reject) => {
      // maintain an internal table of event arrival statuses
      // subscribe to all events
      // start timer
      // if timer expires - reject + detach handlers
      // if all events arrive - resolve + detach handlers
      if (this.sfs) {
        const cumulativeResponse = {}

        const waitForResponses = waitEvents && waitEvents.length

        if (waitForResponses) {
          let responsesRemaining = waitEvents.reduce((count, event) => {
            return count + (event.count || 1)
          }, 0)

          const responseHandler = (event, data) => {
            this._pendingResponses[event.triggerAction]--

            const eventResponse = event.processMethod && event.processMethod.call(this, data)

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

            if (event.checkMethod && !event.checkMethod(eventResponse)) {
              waitEvents.forEach((event) => {
                this._pendingResponses[event.triggerAction] = false
                this.removeAllListeners(event.triggerAction)
              })
              clearTimeout(this._responseTimers[type])
              delete this._responseTimers[type]
              resolve(Object.keys(cumulativeResponse) ? cumulativeResponse : true)
            }

            if (!--responsesRemaining) {
              clearTimeout(this._responseTimers[type])
              delete this._responseTimers[type]
              resolve(Object.keys(cumulativeResponse) ? cumulativeResponse : true)
            }
          }

          waitEvents.forEach((event) => {
            this._pendingResponses[event.triggerAction] = event.count || 1
            if (event.count) {
              this.on(event.triggerAction, (data) => responseHandler(event, data))
            } else {
              this.once(event.triggerAction, (data) => responseHandler(event, data))
            }
          })

          this._responseTimers[type] = setTimeout(() => {
            // Taking out all events which were not supposed to fail and their response is not received.
            const failedEvents = waitEvents.filter(
              (event) => !event.canFail && this._pendingResponses[event.triggerAction],
            )

            waitEvents.forEach((event) => {
              this._pendingResponses[event.triggerAction] = false
              this.removeAllListeners(event.triggerAction)
            })

            if (failedEvents.length) {
              delete this._responseTimers[type]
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

        try {
          sendRequest && this.sendExtensionRequest(type, params, this.sfs.getRoomByName(roomName))
        } catch (err) {
          Logger.error(err)
          reject(err)
        }
      } else {
        reject(new Error(`SFS is not connected at ${type}`))
      }
    })
  }

  protected getSFSVariable(type:SFS2X.SFSRoom|SFS2X.SFSUser, variableName:string) {
    return JSON.parse(type.getVariable(variableName)?.value ?? null)
  }
}

interface UserList {
  cards: any
  seatId: number
  stake: number
  username: string
  state: string
  userId: number
  avatarId: number
  level: string
  device: string
  location: string
}

export class RoomHandler extends SfSBaseConnector {
  room: any
  userList: Array<UserList> = []
  private _roomProperties: any
  gameHandId: number
  protected seatAnimShown = false
  findingOpponentTimeout = null
  protected tableInitialized = false
  previousUserSeatId = null
  gameState = new GameState()
  serverAddress: string
  bustOutModalShown = false

  get roomProperties(): any {
    return this._roomProperties
  }

  reserveSeat = reserveSeat.requestMethod
  joinGame = takeSeat.requestMethod
  leaveSeatRequest = leaveSeat.requestMethod
  getUserTopUpAvailability = topUpLoad.requestMethod
  topUpUserChips = topUp.requestMethod
  sendChatMessage = sendChatMessage.requestMethod
  sendEmoji = sendEmoji.requestMethod
  userSitOut = sitOut.requestMethod
  joinWaitingList = waitingList.requestMethod
  showCardsRequest = showCardsRequest.requestMethod
  setWaitForBigBlindState = autoPostBB.requestMethod
  userActionRequest = userAction.requestMethod
  setRit = runItTwice.requestMethod
  updatePlayerNotes = playerNotes.updateRequestMethod
  getPlayerNotes = playerNotes.getRequestMethod
  advancePlayerActionRequest = advancePlayerAction.requestMethod
  joinGameRequestAfterSitOut = joinGameAfterSitOut.requestMethod
  lobbyDummyRequest = lobbyDummyRequest
  leaveZoomGameRequest = leaveZoomGame.requestMethod
  getRoomDetails = roomDetails.requestMethod
  gameFastFoldAction = zoomUserAction.requestMethod
  gamePlayerAction = seatAction.requestMethod
  quit = tableQuit.requestMethod
  throwObject = throwObject.requestMethod
  setStraddle = straddle.requestMethod
  joinSimilar = joinSimilar.requestMethod
  getUserBalanceInfo = tableGameBalance.requestMethod
  initRequest = tableInit.requestMethod
  getGameHandHistory = tableGetGameHandHistory.requestMethod
  getProfitLossDetails = userProfitLoss.requestMethod
  getUserStatistics = userStatistics.requestMethod
  removeUserChips = removeUserChips.requestMethod
  rabbitRunCardsRequest = rabbitRunCards.requestMethod

  processExtensionResponse() {
    return {
      [CONSTANTS.GAME_INIT_REQUEST]: gameInit,
      [CONSTANTS.SEAT_INFO_REQUEST]: seatInfo,
      [CONSTANTS.SEAT_REQUEST]: seatAction,
      [CONSTANTS.GAME_READY_REQUEST]: gameReady,
      [CONSTANTS.POT_INFO_REQUEST]: potInfo,
      [CONSTANTS.AUTO_POST_BB_REQUEST]: autoPostBB,
      [CONSTANTS.RABBIT_RUN_REQUEST]: rabbitRunCards,
      [CONSTANTS.GAME_START_REQUEST]: gameStart,
      [CONSTANTS.USER_TURN_REQUEST]: userTurn,
      [CONSTANTS.HAND_STRENGTH_REQUEST]: handStrength,
      [CONSTANTS.ZOOM_GAME_PLAYER_ACTION]: zoomUserAction,
      [CONSTANTS.DEALER_CARDS_REQUEST]: dealerCards,
      [CONSTANTS.HOLE_CARDS_REQUEST]: holeCards,
      [CONSTANTS.RESERVE_SEAT_REQUEST]: reserveSeat,
      [CONSTANTS.TAKE_SEAT_REQUEST]: takeSeat,
      [CONSTANTS.LEAVE_SEAT_REQUEST]: leaveSeat,
      [CONSTANTS.SHOW_HOLE_CARDS_REQUEST]: showHoleCards,
      [CONSTANTS.CUMULATIVE_WINNER_INFO]: cumulativeWinnerInfo,
      [CONSTANTS.ZOOM_TOPUP_LOAD_REQUEST]: topUpLoad,
      [CONSTANTS.TOPUP_LOAD_REQUEST]: topUpLoad,
      [CONSTANTS.TOPUP_REQUEST]: topUp,
      [CONSTANTS.USER_STATISTICS_REQUEST]: userStatistics,
      [CONSTANTS.USERS_PROFIT_LOSS_REQUEST]: userProfitLoss,
      [CONSTANTS.PLAYER_NOTES_REQUEST]: playerNotes,
      [CONSTANTS.SMILY_REQUEST]: sendEmoji,
      [CONSTANTS.CHATING_REQUEST]: sendChatMessage,
      [CONSTANTS.ADVANCE_PLAYER_ACTION_REQUEST]: advancePlayerAction,
      [CONSTANTS.ROOM_DETAILS_REQUEST]: roomDetails,
      [CONSTANTS.JOIN_GAME_REQUEST]: joinGameAfterSitOut,
      [CONSTANTS.WAIT_LIST_STATUS_REQUEST]: waitingList,
      [CONSTANTS.PLAYER_INFO_REQUEST]: playerInfo,
      [CONSTANTS.SITOUT_REQUEST]: sitOut,
      [CONSTANTS.TABLE_INIT_REQUEST]: tableInit,
      [CONSTANTS.ZOOM_LEAVE_GAME_REQUEST]: leaveZoomGame,
      [CONSTANTS.TABLE_RESET]: resetTableData,
      [CONSTANTS.TABLE_QUIT_REQUEST]: tableQuit,
      [CONSTANTS.THROW_OBJECT]: throwObject,
      [CONSTANTS.POKER_ODDS]: tableGetWinningPercentage,
      [CONSTANTS.DEALER_CHAT]: tableDealerChat,
      [CONSTANTS.GAME_USER_BALANCE]: tableGameBalance,
      [CONSTANTS.ZOOM_LOBBY_PLAYER_STATUS]: zoomLobbyPlayerStatus,
      [CONSTANTS.REMOVE_CHIPS_REQUEST]: removeUserChips,
      [CONSTANTS.STRADDLE_REQUEST]: straddle,
      [CONSTANTS.TABLE_MAINTENANCE_MESSAGE]: tableMaintenanceMessage
    }
  }

  setUserList(userList) {
    this.userList = userList
  }

  setRoomData(sfs, roomData, serverAddress) {
    this.sfs = sfs
    this.room = roomData
    this._roomProperties = this.getSFSVariable(roomData, 'GameRoomProperties')
    this.serverAddress = serverAddress
  }

  setGameHandId(evtParams: any) {
    const activeGameInfo = this.getSFSVariable(evtParams.room, 'activeGameInfo')
    const gameHandId = activeGameInfo?.gameId
    if (gameHandId && gameHandId !== -1 && this.gameHandId !== gameHandId) {
      this.gameHandId = gameHandId
    }
  }

  setSeatAnimShown(seatAnimShown: boolean) {
    this.seatAnimShown = seatAnimShown
  }

  setFindingOpponentTimeout(timeout: any) {
    this.findingOpponentTimeout = timeout
  }

  clearFindingOpponentTimeout() {
    if (this.findingOpponentTimeout) {
      clearTimeout(this.findingOpponentTimeout)
      this.setFindingOpponentTimeout(null)
    }
  }

  handleExtensionResponse(evtParams: any) {
    Logger.info(`RoomHandler - 1 Backend - Event - ${evtParams.cmd}  Table Name - ${evtParams?.room?.name}`)

    if (
      !this.tableInitialized &&
      ![CONSTANTS.TABLE_INIT_REQUEST, CONSTANTS.ZOOM_LOBBY_PLAYER_STATUS, CONSTANTS.TABLE_RESET].includes(evtParams.cmd)
    ) {
      return
    }
    try {
      const parsedResult =
        evtParams.cmd === CONSTANTS.GAME_HAND_HISTORY
          ? JSON.parse(this.byteArrToString([...evtParams.params.getByteArray('data')]))
          : JSON.parse(evtParams.params.getUtfString('data')) || {}
      if (evtParams.cmd === CONSTANTS.TABLE_QUIT_REQUEST) {
        this.tableInitialized = false
      } else if (evtParams.cmd === CONSTANTS.TABLE_INIT_REQUEST) {
        this.tableInitialized = !!parsedResult?.seatInfoRsponseData
      }
      Logger.info(`RoomHandler - 2 Backend - Event - ${evtParams.cmd}  Table Name - ${evtParams?.room?.name} params - ${JSON.stringify(parsedResult) || {}}`)

      this.setGameHandId(evtParams)
      const eventName = evtParams.cmd
      const autoResponseModules = this.processExtensionResponse()
      const handlerMethod = autoResponseModules[eventName]
      if (parsedResult) {
        parsedResult.timestamp = Date.now()
        parsedResult.gameHandId = this.gameHandId
      }
      if (this._pendingResponses[eventName]) {
        this.emit(eventName, parsedResult)
      } else {
        if (handlerMethod && handlerMethod.responseHandlers) {
          for (const handler of handlerMethod.responseHandlers) {
            if (eventName === handler.triggerAction) {
              handler.processMethod && handler.processMethod.call(this, parsedResult)
            }
          }
        }
        // eventObj.emit(eventName, [{ ...parsedResult }])
      }
    } catch (err) {
      Logger.error('Error in parseResponse method: ', err)
    }
  }

  protected setRoomProperties(key, value) {
    this._roomProperties[key] = value
  }

  // User action
  // To be removed/refactored once old game engine implementation is removed
  gameCallAction() {
    this.gamePlayerAction(ACTION_ID.Call, 0)
  }

  gameCheckAction() {
    this.gamePlayerAction(ACTION_ID.Check, 0)
  }

  gameAllInAction() {
    this.gamePlayerAction(ACTION_ID.AllIn, 0)
  }

  gameFoldAction(actionId) {
    if (actionId === ACTION_ID.Fold) {
      this.gamePlayerAction(ACTION_ID.Fold, 0)
    } else {
      // For zoom game
      this.gameFastFoldAction(actionId)
    }
  }

  gameRaiseAction(raiseAmount) {
    this.gamePlayerAction(ACTION_ID.Raise, raiseAmount)
  }

  setUserAdvanceAction(actionId) {
    this.advancePlayerActionRequest(actionId)
  }

  leaveSeat() {
    if (this._roomProperties?.gameType === 'Zoom') {
      this.leaveZoomGameRequest()
    } else {
      this.leaveSeatRequest()
    }
  }

  setShowCards(showCardDetail) {
    const showCardData = []
    Object.keys(showCardDetail).forEach((card: string) => {
      const cardId = this.parseInt(card.slice(-1)) - 1
      if (showCardDetail[card] === 1) {
        showCardData.push(cardId)
      }
    })
    return this.showCardsRequest(showCardData)
  }
}

export class SfsConnector extends SfSBaseConnector {
  readonly address: string
  protected connected = false
  protected isReconnectedAfterJoiningTable = false
  protected isLoginInProgress = false
  protected isConnectionInProgress = false
  private reconnectAttemptCount = 0
  private willReconnect = false
  private requestTrace = new RequestTrace()

  private socketIdentifier : string
  private socketConnectionTrace = null
  private socketReConnectionTrace = null

  startSocketConnectionTrace = async (identifier, attributes) => {
    Logger.log('======> init connection trace', identifier)
    this.socketConnectionTrace = await this.requestTrace.startTrace(identifier, attributes)
  }

  stopSocketConnectionTrace = async (attributes = {}) => {
    this.socketConnectionTrace && Logger.log('======> stop connection trace')
    this.socketConnectionTrace && this.requestTrace.endTrace(this.socketConnectionTrace, attributes)
  }

  startSocketReConnectionTrace = async (identifier, attributes) => {
    Logger.log('======> init reconnection trace', identifier)
    this.socketReConnectionTrace = await this.requestTrace.startTrace(identifier, attributes)
  }

  stopSocketReConnectionTrace = async (attributes = {}) => {
    this.socketReConnectionTrace && Logger.log('======> stop reconnection trace',)
    this.socketReConnectionTrace && this.requestTrace.endTrace(this.socketReConnectionTrace, attributes)

  }

  constructor(address) {
    super()
    this.address = address
    this.socketIdentifier = address
  }

  loginRequest = loginRequest
  getLobbyDetails = lobbyDetails.requestMethod
  joinRoomRequest = joinRoomRequest
  leaveRoomRequest = leaveRoomRequest
  joinZoomGameRequest = joinZoomGame.requestMethod
  getUserBalanceInfo = userBalanceInfo.requestMethod
  setTableSettings = setTableSettings.requestMethod
  getProfitLossDetails = userProfitLoss.requestMethod
  getUserStatistics = userStatistics.requestMethod
  getGameHandHistory = tableGetGameHandHistory.requestMethod
  quitLobby = zoomLobbyQuitGame.requestMethod
  userSitOut = sitOut.requestMethod
  getUserTopUpAvailability = topUpLoad.requestMethod
  topUpUserChips = topUp.requestMethod
  joinGameRequest = joinGameRequest.requestMethod
  getLobbyBalance = getLobbyBalance.requestMethod

  get isConnected() {
    return this.connected
  }

  async initSFS(username?, firebaseToken?) {
    if (firebaseToken && username) {
      if (firebaseToken === sfsLoginDetails.firebaseToken && this.willReconnect) {
        this.willReconnect = false
        this.disconnect()
        return
      }
      sfsLoginDetails.setCredential(username, firebaseToken)
    }

    Logger.log(`InitSfs values : IsConnectionInProgress - ${this.isConnectionInProgress} isLoginInProgress - ${this.isLoginInProgress}`)
    Logger.log(`Is Server connected - ${this.sfs?.isConnected} for ${this.address}`)

    if (this.sfs?.isConnected) {
      return
    }
    if (
      this.reconnectAttemptCount > 1 &&
      this.reconnectAttemptCount <= config.SFS_CONNECTION_CONFIG.reconnectionAttempts
    ) {
      await new Promise((resolve) => setTimeout(resolve, config.SFS_CONNECTION_CONFIG.timeout))
    }

    if (!this.isConnectionInProgress) {
      this.isConnectionInProgress = true
      const [host, port] = this.address.split(':')

      const configuration = {
        host,
        port: parseInt(port),
        zone: config.SFS_SERVER.zone,
        useSSL: config.SFS_SERVER.useSSL,
        // debug: true,
      }
      // Create SmartFox client instance
      this.sfs = new SFS2X.SmartFox(configuration)

      // Add event listeners
      this.sfs.addEventListener(SFS2X.SFSEvent.CONNECTION, this.getConnection, this)
      this.sfs.addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this.onConnectionLost, this)
      this.sfs.addEventListener(SFS2X.SFSEvent.PING_PONG, this.onPingPong, this)
      this.sfs.addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this.handleExtensionResponse, this)
      this.sfs.addEventListener(SFS2X.SFSEvent.SOCKET_ERROR, this.onSocketError, this)
      this.sfs.addEventListener(SFS2X.SFSEvent.LOGOUT, this.onLogout, this)

      // Connect to SFS2X

      if (!this.socketReConnectionTrace && !this.socketConnectionTrace) {
        await this.startSocketConnectionTrace(this.socketIdentifier + " : Connection", {})
      }
      this.sfs.connect()
    }
  }

  async logTrace (logMessage?:string, attributes?: {[k:string]:string}) {
    await this.requestTrace.logTrace(this.address, `:${logMessage}`, attributes)
  }

  async makeConnectionToServer(username = null, firebaseToken = null) {

    return new Promise((resolve, reject) => {
      if (!this.sfs?.isConnected || !this.isConnected) {
        let timer = null
        const listeners = {
          success: (data) => {
            listeners.remove()
            resolve({ isSuccess: true, ...data })
          },

          failure: (data) => {
            if (![3, 21].includes(data?.errorCode)) {
              listeners.remove()
              const message =
                data?.errorCode === 7
                  ? 'No seats available. Please chose another stake or try again in sometime'
                  : 'Oops! Something seems to be off. Please try again in sometime'
              reject(message)
            }
          },

          remove: () => {
            this.off('login_success', listeners.success)
            this.off('disconnected', listeners.failure)
            this.off('connection_failed', listeners.failure)
            this.off('login_failure', listeners.failure)
            timer && clearTimeout(timer)
          },
        }

        timer = setTimeout(() => {
          listeners.remove()
          reject(new Error('Connection to server timed out. Please try again in sometime'))
        }, 15000)

        this.once('login_success', listeners.success)
        this.once('disconnected', listeners.failure)
        this.once('connection_failed', listeners.failure)
        this.on('login_failure', listeners.failure)

        this.initSFS(username, firebaseToken)

      } else {
        resolve({ isSuccess: true })
      }
    })
  }

  disconnect(willReconnect = false) {
    if (this.sfs.isConnected) {
      this.willReconnect = willReconnect
      this.sfs.disconnect()
    }
  }

  logout() {
    this.sfs.send(new SFS2X.LogoutRequest())
  }

  processExtensionResponse() {
    return {
      [CONSTANTS.LOBBY_DETAILS_REQUEST]: lobbyDetails,
      [CONSTANTS.ZOOM_JOIN_TABLE_REQUEST]: joinZoomGame,
      [CONSTANTS.ZOOM_JOIN_GAME_REQUEST]: joinZoomGame,
      [CONSTANTS.ROOM_DETAILS_REQUEST]: roomDetails,
      [CONSTANTS.RESTORE_ZOOM_LOBBY]: restoreZoomLobby,
      [CONSTANTS.ZOOM_LOBBY_USER_INFO]: zoomLobbyUserInfo,
      [CONSTANTS.ZOOM_LOBBY_QUIT]: zoomLobbyQuitGame,
      [CONSTANTS.ZOOM_TOPUP_LOAD_REQUEST]: topUpLoad,
      [CONSTANTS.ZOOM_LOBBY_TOPUP_REQUEST]: topUp,
      [CONSTANTS.ZOOM_LOBBY_SITOUT_REQUEST]: sitOut,
      [CONSTANTS.LOBBY_BALANCE_REFRESH]: getLobbyBalance,
      [CONSTANTS.LOBBY_JOIN_GAME_TABLE]: joinGameRequest
    }
  }

  handleExtensionResponse(evtParams: any) {
    try {
      if ([CONSTANTS.LOBBY_DUMMY_REQUEST, CONSTANTS.LOBBY_DETAILS_REQUEST, CONSTANTS.ZOOM_LOBBY_MENU].includes(evtParams.cmd)) {
        return
      }

      Logger.info(`SFSConnector - 1 Backend - Event - ${evtParams.cmd}  Table Name - ${evtParams?.room?.name} `)

      // For Sit-out users
      if (evtParams.cmd === CONSTANTS.ZOOM_LOBBY_PLAYER_STATUS) {
        const data = JSON.parse(evtParams.params.getUtfString('data'))
        if (data?.respList?.length) {
          data.respList.forEach((previousTableInfo) => {
            const { previousTableName, id: uniquePlayerId } = previousTableInfo
            const room = roomManager.getRoomUsingRoomId(uniquePlayerId) || roomManager.getRoomUsingRoomId(previousTableName)
            if (room) {
              room.roomHandler.handleExtensionResponse(evtParams)
            }
          })
        }
      }

      const room = roomManager.getRoomUsingRoomId(evtParams?.room?.name)
      if (room) {
        room.roomHandler.handleExtensionResponse(evtParams)
      } else {
        const data = JSON.parse(evtParams.params.getUtfString('data'))
        Logger.info(`SFSConnector -2 Backend - Event - ${evtParams.cmd}  Table Name - ${evtParams?.room?.name} params - ${JSON.stringify(data) || {}}`)
        const eventName = evtParams.cmd
        if ([CONSTANTS.ZOOM_JOIN_GAME_REQUEST, CONSTANTS.ZOOM_LOBBY_USER_INFO].includes(eventName)) {
          const { configId, miniGameTypeId, maxSize } = this.getSFSVariable(evtParams.room, 'GameRoomProperties')
          data.miniGameTypeId = miniGameTypeId
          data.zoomConfigId = configId
          data.numberOfSeats = maxSize
        }
        const autoResponseModules = this.processExtensionResponse()
        const handlerMethod = autoResponseModules[eventName]
        if (this._pendingResponses[eventName]) {
          this.emit(eventName, data)
        } else {
          if (handlerMethod && handlerMethod.responseHandlers) {
            for (const handler of handlerMethod.responseHandlers) {
              if (eventName === handler.triggerAction) {
                handler.processMethod && handler.processMethod.call(this, data)
              }
            }
          }
        }
      }
    } catch (e) {
      Logger.error('Error in handleExtensionResponse', e)
    }
  }

  removeAllSfsListeners() {
    Logger.log(`Removing smartfox listener - ${this.address}`)
    this.sfs.removeEventListener(SFS2X.SFSEvent.CONNECTION, this.getConnection)
    this.sfs.removeEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this.onConnectionLost)
    this.sfs.removeEventListener(SFS2X.SFSEvent.LOGIN, this.onLogin)
    this.sfs.removeEventListener(SFS2X.SFSEvent.LOGIN_ERROR, this.onLoginError)
    this.sfs.removeEventListener(SFS2X.SFSEvent.PING_PONG, this.onPingPong)
    this.sfs.removeEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this.handleExtensionResponse)
    this.sfs.removeEventListener(SFS2X.SFSEvent.LOGOUT, this.onLogout)
    this.sfs.removeEventListener(SFS2X.SFSEvent.SOCKET_ERROR, this.onSocketError)
  }

  removeSfsEventListener(eventName, listenerName) {
    this.sfs.removeEventListener(eventName, listenerName)
  }

  async onConnectionLost(evtParams) {
    if (!this.socketReConnectionTrace) {
      await this.startSocketReConnectionTrace(this.socketIdentifier + " : Reconnection", {})
    }

    const reason = evtParams.reason
    this.connected = false
    this.isLoginInProgress = false
    this.isConnectionInProgress = false
    Logger.log(`Disconnected ${reason} address - ${this.address}`)
    this.emit('disconnected', this.willReconnect ? 'reconnect' : reason)
    if (reason !== SFS2X.ClientDisconnectionReason.MANUAL) {
      let autoLogout = false
      if (reason === SFS2X.ClientDisconnectionReason.IDLE) {
        Logger.error('A disconnection occurred due to inactivity')
      } else if (reason === SFS2X.ClientDisconnectionReason.KICK) {
        autoLogout = true
        Logger.error('You have been kicked by the moderator')
      } else if (reason === SFS2X.ClientDisconnectionReason.BAN) {
        autoLogout = true
        Logger.error('You have been banned by the moderator')
      } else {
        Logger.error('A disconnection occurred due to unknown reason; please check the server log', this.address)
      }
      if (autoLogout) {
        this.emit('lobby-auto-logout', '')
      }
    } else {
      Logger.log(`Disconnected from ${this.address}`)
      if (this.address === config.SFS_SERVER.address) {
        sfsLoginDetails.setSessionId(null)
      }
      if (!this.willReconnect) {
        this?.removeAllListeners()
      }
      this.removeAllSfsListeners()
    }
  }

  async getConnection(evtParams: any) {
    await this.logTrace('connected', { ...sfsLoginDetails })

    if (evtParams?.success) {
      await this.stopSocketReConnectionTrace()
      await this.stopSocketConnectionTrace()

      this.socketConnectionTrace = null
      this.socketReConnectionTrace = null

      this.emit('connected', evtParams)
      this.isLoginInProgress = true
      this.reconnectAttemptCount = 0
      if (sfsLoginDetails.sessionId && this.address !== config.SFS_SERVER.address) {
        this.loginRequest(sfsLoginDetails.username, sfsLoginDetails.sessionId, sfsLoginDetails.firebaseToken)
      } else {
        this.loginRequest(sfsLoginDetails.username, null, sfsLoginDetails.firebaseToken)
      }
      Logger.log(`Connected to SmartFoxServer 2X! - ${this.address}`)
    } else {
      Logger.info('reconnectAttemptCount', this.reconnectAttemptCount)
      Logger.info('reconnectAttemptCount condition', this.reconnectAttemptCount <= config.SFS_CONNECTION_CONFIG.reconnectionAttempts)
      this.connected = false
      this.isLoginInProgress = false
      this.isConnectionInProgress = false
      Logger.log(`Connection failed. Is the server running at all? - ${this.address}`)
      ++this.reconnectAttemptCount
      this.emit('connection_failed')
      if (this.reconnectAttemptCount <= config.SFS_CONNECTION_CONFIG.reconnectionAttempts) {
        this.emit('disconnected', SFS_UNKNOWN_DISCONNECTION)
      }
    }
  }

  async onLogin(evtParams: any) {
    Logger.log(`Login successful! for ${this.address}`)

    this.isLoginInProgress = false
    this.isConnectionInProgress = false
    this.connected = true

    this.sfs.enableLagMonitor(true, 3, 2)

    if (this.sfs.lastJoinedRoom == null || this.sfs.lastJoinedRoom.name !== this.LOBBY_ROOM_NAME) {
      const response: any = await this.joinRoomRequest(this.LOBBY_ROOM_NAME)
      if (!response?.success) {
        ErrorHandler.log(`Failed to join room Lobby of ${this.address} - ${JSON.stringify({ response })}`)
      }
      this.emit('login_success', { reconnected: this.willReconnect, ...evtParams })

    }

    this.willReconnect = false

    if (!sfsLoginDetails.sessionId || this.address === config.SFS_SERVER.address) {
      const sessionId = JSON.parse(evtParams.data._dataHolder.get('data').value).sessionId
      sfsLoginDetails.setSessionId(sessionId)
      const serverRoomSetMap = JSON.parse(evtParams.data._dataHolder.get('data').value).serverRoomSetMap
      this.handleUserJoinedRooms(serverRoomSetMap)
    }
  }

  handleUserJoinedRooms(serverRoomSetMap) {
    const userJoinedLobbies = {}
    const uniqueLobbyNames = new Set<string>()
    const userJoinedTables = []
    Object.keys(serverRoomSetMap).forEach((serverAddress) => {
      if (serverRoomSetMap[serverAddress].length > 0) {
        serverRoomSetMap[serverAddress].forEach(({ roomName, roomProperties }) => {
          const [address] = serverAddress.split(';')
          if (roomName && roomName.includes('Lobby_ZOOM_')) {
            if (!userJoinedLobbies[address]) {
              userJoinedLobbies[address] = [roomName]
            } else {
              userJoinedLobbies[address].push(roomName)
            }
            uniqueLobbyNames.add(roomName)
          } else {
            if (!roomProperties) {
              roomProperties = JSON.parse(this.sfs.getRoomByName(roomName).getVariable("GameRoomProperties")?.value ?? null)
            }
            userJoinedTables.push({
              serverAddress: address,
              tableName: roomName,
              lobbyId: roomProperties?.lobbyId,
              gameId: roomProperties?.miniGameTypeId,
              numberOfSeats: roomProperties?.tableSize || roomProperties?.maxSize,
              coinTypeId: roomProperties?.coinTypeId || roomProperties?.coinType
            })
          }
        })
      }
    })
    Logger.info('userJoinedLobbies', userJoinedLobbies)
    Logger.info('userJoinedTables', userJoinedTables)

    roomManager.getAllRooms().forEach((room) => {
      if (!uniqueLobbyNames.has(room.lobbyName) && room.gameType === GAME_TYPE.ZOOM_GAME) {
        room.roomHandler.fireAnimationEvent('table-closed', {})
      } else if (room?.roomHandler?.room && !userJoinedTables.find(userRoom => userRoom.tableName === room.roomHandler.room.name) && room.gameType !== GAME_TYPE.ZOOM_GAME) {
        // For reconnection of tables on which current user is not playing
        const result = {
          zoomTable: null,
          error: null,
        }

        result.zoomTable = {
          isSuccess: true,
          lobbyId: room.roomHandler.roomProperties.lobbyId,
          isZoom: false,
          roomId: room.roomHandler.room.name,
          serverAddress: room.roomHandler.serverAddress,
          newGameEngine: true,
          isAutoOpen: true,
        }
        this.fireLobbyDataEvent('zoom-go-to-table', result)
      }
    })
    this.emit('join-zoom-lobby', { userJoinedLobbies })

    this.autoOpenTables(userJoinedTables)
  }

  /**
 * Handles auto opening and reconnection of user joined tables other than flash for new game server
 */
  autoOpenTables(joinedTables:Array<{serverAddress:string, tableName:string, lobbyId:number, gameId:number, numberOfSeats:number, coinTypeId:number}>) {
    joinedTables.filter(table => table.lobbyId !== LOBBY_ID.ZOOM_GAME).forEach((table) => {
      const result = {
        zoomTable: null,
        error: null,
      }
      const uniquePlayerId = Date.now()

      result.zoomTable = {
        uniquePlayerId,
        isSuccess: true,
        lobbyId: table.lobbyId,
        isZoom: false,
        id: String(uniquePlayerId) + uuid(),
        roomId: table.tableName,
        serverAddress: table.serverAddress || '',
        newGameEngine: true,
        gameId: table.gameId || 1,
        numberOfSeats: table.numberOfSeats,
        coinTypeId: table.coinTypeId,
        isAutoOpen: true,
      }
      this.fireLobbyDataEvent('zoom-go-to-table', result)
    })
  }

  public closeExtraTables(zoomConfigId : string|number, userTables: any[]) {
    roomManager.getRoomsUsingZoomConfigId(zoomConfigId).forEach((room) => {
      const userTable = userTables.find((userTable) => userTable.uniquePlayerId === room.uniquePlayerId)
      if (!userTable && room.gameType === GAME_TYPE.ZOOM_GAME) {
        room.roomHandler.fireAnimationEvent('table-closed', {})
      }
    })
  }

  async onSocketError(e) {
    const message = e?.message ? `${e.message} socket error` : `unknown socket error`
    await this.logTrace(message, { ...sfsLoginDetails })
    Logger.error(`Socket error from ${this.address}`)
  }

  onLogout() {
    Logger.log(`Logout from ${this.address}`)
    this.connected = false
  }

  public setJoinedZoomLobbyData(room) {
    const {
      isJoinSimilarTableAllowed,
      maxPlayersPerUser: maxTablesPerUser,
      configId,
    } = this.getSFSVariable(room, 'ZoomLobbyRoomProperties')

    const { maxSize: gameNumberOfSeats, miniGameTypeId, maxBuyIn, minBuyIn, bigBlind, smallBlind } = this.getSFSVariable(room, 'GameRoomProperties')
    joinedZoomLobby.set(configId, {
      isJoinSimilarTableAllowed,
      maxTablesPerUser,
      lobbyName: room.name,
      lobbyAddress: this.address,
      gameNumberOfSeats,
      miniGameTypeId,
      maxBuyIn,
      minBuyIn,
      bigBlind,
      smallBlind
    })
  }

  setZoomLobbyData(data, restored = false) {
    // This method is just for zoom lobby
    // Saving and connecting to user's lobby when server is connected
    data.forEach((tableName) => {
      if (tableName.includes('Lobby_ZOOM_')) {
        if (!restored) {
          this.joinRoomRequest(tableName)
        }
        const room = this.sfs.getRoomByName(tableName)
        this.setJoinedZoomLobbyData(room)
      }
    })

    if (restored) {
      this.emit('zoom-lobby-restored')
    }
  }

  onPingPong(message) {
    this.sendExtensionRequest(CONSTANTS.LOBBY_DUMMY_REQUEST, null)

    if (!Device.isRelease) {
      roomManager.getAllRooms().forEach((room) => {
        room.roomHandler.fireAnimationEvent('table-update-server-latency', { serverLatency: message?.lagValue?.toFixed(2) })
      })
      Logger.log(`Latency: ${message?.lagValue}, Server Address: ${this.address}`)
    }
  }

  onLoginError(evtParams: any) {
    this.connected = false
    this.isConnectionInProgress = false
    this.isLoginInProgress = false
    this.emit('login_failure', evtParams)
    // Error code 2 indicates user already login in server
    // Error code 3 wrong password
    // Error code 7 server full
    // Error code 21 session expire
    const willReconnect = [3, 21].includes(evtParams.errorCode)
    Logger.log(`will reconnect - ${willReconnect}`)
    this.disconnect(willReconnect)

    Logger.log(`Login failure:  ${evtParams.errorMessage} - ${evtParams.errorCode} - address: ${this.address}`)
  }

  onUserExitRoom(evtParams: any) {
    Logger.log('User ' + evtParams.user?.name + ' just left Room ' + evtParams.room.name)
    this.removeSfsEventListener(SFS2X.SFSEvent.USER_EXIT_ROOM, this.onUserExitRoom)
  }

  onReconnect() {
    Logger.log(`Reconnecting - ${this.address}`)
    Logger.log(`Server Connected - ${this.sfs?.isConnected} isConnectionInProgress - ${this.isConnectionInProgress} isLoginInProgress - ${this.isLoginInProgress}`)
    if (!this.isConnectionInProgress && !this.isLoginInProgress && !this.sfs?.isConnected) {
      this.removeAllSfsListeners()
      // when reconnecting we want to get the latest session id from main lobby
      if (this.address === config.SFS_SERVER.address) {
        sfsLoginDetails.setSessionId(null)
      }
      this.connected = false
      this.initSFS()
    }
  }

  setReconnectedAfterJoiningTable(value: boolean) {
    if (value !== this.isReconnectedAfterJoiningTable) {
      this.isReconnectedAfterJoiningTable = value
    }
  }
}
