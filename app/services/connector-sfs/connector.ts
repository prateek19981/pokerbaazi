import * as SFS2X from 'sfs2x-api'
import { Buffer } from 'buffer'
import EventEmitter from 'events'
import { v4 as uuid } from 'uuid'

import { config } from '@config'
import { hash } from '@utils'

import { JOIN_SIMILAR_SUCCESS } from './constants'
import { Logger } from '../logger'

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
import winnerInfo from './methods/game-table/table-game-winner-info'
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

const RESPONSE_TIMEOUT = 5000
export const joinedZoomLobby = new Map()
export const SFS_MANUAL_DISCONNECTION_MSG = SFS2X.ClientDisconnectionReason.MANUAL
export const SFS_USER_KICK_MSG = SFS2X.ClientDisconnectionReason.KICK

const LOBBY_ROOM_NAME = 'Lobby'
const SFS_LOBBY_CONNECTOR_PORT = config.SFS_SERVER.address

export abstract class SfSBaseConnector extends EventEmitter.EventEmitter {

  protected sfs: any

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

  sendExtensionRequest(requestId, requestData?, room?) {
    try {
      if (this.sfs) {
        const params = requestData ? JSON.stringify(requestData) : requestData
        const data = params ? new SFS2X.SFSObject() : null
        if (data) data.putUtfString('data', params)
        if (requestId !== CONSTANTS.LOBBY_DUMMY_REQUEST) {
          Logger.log('REQUEST ', requestId, params)
        }
        this.sfs.send(new SFS2X.ExtensionRequest(requestId, data, room))
      }
    } catch (error) {
      Logger.error('REQUEST_ERROR ', requestId, JSON.stringify(requestData), error)
    }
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
  protected room: any
  protected userList: Array<UserList> = []
  protected roomProperties: any
  protected gameHandId: number
  protected _pendingResponses = {}
  protected _responseTimers: any = {}
  protected seatAnimShown = false
  protected isTableShifted = false
  protected bustOutShown = false
  protected findingOpponentTimeout = null
  /**
   * seatConfirmEventReceived is set to true only when
   * we have received isGameStarted as true in game.seatInfo event
   * @type {boolean}
   * @protected
   */
  protected seatConfirmEventReceived = false
  protected previousUserSeatId = null

  reserveSeatRequest = reserveSeat.requestMethod
  takeSeatRequest = takeSeat.requestMethod
  leaveSeatRequest = leaveSeat.requestMethod
  getUserTopUpAvailability = topUpLoad.requestMethod
  topUpUserChips = topUp.requestMethod
  sendChatMessage = sendChatMessage.requestMethod
  sendEmoji = sendEmoji.requestMethod
  getProfitLossDetails = userProfitLoss.requestMethod
  getUserStatistics = userStatistics.requestMethod
  userSitOut = sitOut.requestMethod
  waitingListRequest = waitingList.requestMethod
  showCardsRequest = showCardsRequest.requestMethod
  autoPostBBRStateRequest = autoPostBB.requestMethod
  userActionRequest = userAction.requestMethod
  setRit = runItTwice.requestMethod
  getGameHandHistory = tableGetGameHandHistory.requestMethod
  updatePlayerNotes = playerNotes.requestMethod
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

  processExtensionResponse() {
    return {
      [CONSTANTS.GAME_INIT_REQUEST]: gameInit,
      [CONSTANTS.SEAT_INFO_REQUEST]: seatInfo,
      [CONSTANTS.SEAT_REQUEST]: seatAction,
      [CONSTANTS.GAME_READY_REQUEST]: gameReady,
      [CONSTANTS.POT_INFO_REQUEST]: potInfo,
      [CONSTANTS.AUTO_POST_BB_REQUEST]: autoPostBB,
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
      [CONSTANTS.WINNER_INFO_REQUEST]: winnerInfo,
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
    }
  }

  setUserList(userList) {
    this.userList = userList
  }

  setRoomData(sfs, roomData) {
    this.sfs = sfs
    this.room = roomData
    this.roomProperties = JSON.parse(roomData.getVariable('GameRoomProperties')._value)
  }

  setGameHandId(evtParams: any) {
    if (evtParams.room.getVariable('activeGameInfo')) {
      const activeGameInfo = JSON.parse(evtParams.room.getVariable('activeGameInfo')?._value)
      const gameHandId = activeGameInfo?.gameId
      if (gameHandId && gameHandId !== -1 && !this.gameHandId && this.gameHandId !== gameHandId) {
        this.gameHandId = gameHandId
      }
    }
  }

  setSeatAnimShown(seatAnimShown: boolean) {
    this.seatAnimShown = seatAnimShown
  }

  setTableShifted(isTableShifted: boolean) {
    if (this.isTableShifted !== isTableShifted) {
      this.isTableShifted = isTableShifted
    }
  }

  setBustOutShown(shown: boolean) {
    if (this.bustOutShown !== shown) {
      this.bustOutShown = shown
    }
  }

  setSeatEventReceived(received: boolean) {
    if (this.seatConfirmEventReceived !== received) {
      this.seatConfirmEventReceived = received
    }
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
    // console.log(evtParams.cmd, JSON.parse(evtParams.params.getUtfString('data')) || {}, this.sfs.mySelf?.name)
    this.setGameHandId(evtParams)

    try {
      const parsedResult = JSON.parse(evtParams.params.getUtfString('data')) || {}
      const eventName = evtParams.cmd
      const autoResponseModules = this.processExtensionResponse()
      const handlerMethod = autoResponseModules[eventName]
      if (parsedResult) {
        parsedResult.timestamp = Date.now()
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
      console.error('Error in parseResponse method: ', err)
    }
  }

  protected setRoomProperties(key, value) {
    this.roomProperties[key] = value
  }

  protected emitAsync = (type, params, waitEvents?, timeout = RESPONSE_TIMEOUT) => {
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
          this.sfs.send(new SFS2X.ExtensionRequest(type, params, this.room))
        } catch (err) {
          console.error(err)
          reject(err)
        }
      } else {
        reject(new Error(`SFS is not connected at ${type}`))
      }
    })
  }

  // User action
  // To be removed/refactored once old game engine implementation is removed
  gameCallAction() {
    this.gamePlayerAction(4, 0)
  }

  gameCheckAction() {
    this.gamePlayerAction(3, 0)
  }

  gameFoldAction(actionId) {
    if (actionId === 7) {
      this.gamePlayerAction(7, 0)
    } else {
      // For zoom game
      this.gameFastFoldAction(actionId)
    }
  }

  gameRaiseAction(raiseAmount) {
    this.gamePlayerAction(5, raiseAmount)
  }

  setUserAdvanceAction(actionId) {
    this.advancePlayerActionRequest(actionId)
  }

  leaveSeat() {
    if (this.roomProperties.gameType === 'Zoom') {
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
interface JoinedRooms {
  [name: string]: RoomHandler
}

interface UserTablesData {
  [name: string]: Array<string>
}

interface AutoOpenTablesData {
  [name: string]: Array<{ roomName: string; miniGameTypeId: number }>
}
export const joinedRoom: JoinedRooms = {}

export class SfsConnector extends SfSBaseConnector {
  private readonly address: string
  protected connected = false
  protected isReconnectedAfterJoiningTable = false
  protected isLoginInProgress = false
  protected isConnectionInProgress = false
  private reconnectAttemptCount = 0
  private willReconnect = false

  constructor(address) {
    super()
    this.address = address
  }

  loginRequest = loginRequest
  getLobbyDetails = lobbyDetails.requestMethod
  joinRoomRequest = joinRoomRequest
  leaveRoomRequest = leaveRoomRequest
  joinZoomGameRequest = joinZoomGame.requestMethod
  getUserBalanceInfo = userBalanceInfo.requestMethod
  setTableSettings = setTableSettings.requestMethod

  userTablesWithAddress: UserTablesData = {}
  userJoinedTables: Array<string> = []
  autoOpenTableData: AutoOpenTablesData = {}
  zoomLobbyServerAddress: Array<string> = []

  protected _pendingResponses = {}
  protected _responseTimers: any = {}

  static sessionId = null
  static username = null
  static firebaseToken = null

  static setSessionId(sessionId) {
    this.sessionId = sessionId
  }

  static setCredential(username, firebaseToken) {
    this.username = username
    this.firebaseToken = firebaseToken
  }

  get isConnected() {
    return this.connected
  }

  async initSFS(username?, firebaseToken?) {
    if (firebaseToken && username) {
      SfsConnector.setCredential(username, firebaseToken)
    }

    Logger.addLog(
      `InitSfs values : IsConnectionInProgress - ${this.isConnectionInProgress} isLoginInProgress - ${this.isLoginInProgress}`,
    )
    Logger.addLog(`Is Server connected - ${this.sfs?.isConnected} for ${this.address}`)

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
        host: host,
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

      // Connect to SFS2X
      this.sfs.connect()
    }
  }

  async makeConnectionToServer(username = null, firebaseToken = null, loginSuccessListener?) {
    let resolver, rejector
    const promise = new Promise((resolve, reject) => {
      resolver = resolve
      rejector = reject
    })
    const loginSuccess = (data) => {
      if (this.address !== SFS_LOBBY_CONNECTOR_PORT) {
        loginSuccessListener && loginSuccessListener()
      }
      resolver(data)
    }
    const failure = () => {
      rejector('Error while connecting to the server')
    }

    const removeListener = () => {
      this.off('login_success', loginSuccess)
      this.off('disconnected', failure)
      this.off('connection_failed', failure)
      if (this.address !== SFS_LOBBY_CONNECTOR_PORT) {
        this.off('login_failure', failure)
      }
    }
    this.once('login_success', loginSuccess)
    this.once('disconnected', failure)
    this.once('connection_failed', failure)
    if (this.address !== SFS_LOBBY_CONNECTOR_PORT) {
      this.once('login_failure', failure)
    }

    this.initSFS(username, firebaseToken)
    try {
      await promise
      removeListener()
    } catch (e) {
      removeListener()
      throw e
    }
  }

  disconnect(willReconnect = false) {
    this.willReconnect = willReconnect
    this.sfs.disconnect()
  }

  logout() {
    this.sfs.addEventListener(SFS2X.SFSEvent.LOGOUT, this.onLogout, this)
    this.sfs.send(new SFS2X.LogoutRequest())
  }

  processExtensionResponse() {
    return {
      [CONSTANTS.LOBBY_DETAILS_REQUEST]: lobbyDetails,
      [CONSTANTS.ZOOM_JOIN_TABLE_REQUEST]: joinZoomGame,
      [CONSTANTS.ZOOM_JOIN_GAME_REQUEST]: joinZoomGame,
      [CONSTANTS.ROOM_DETAILS_REQUEST]: roomDetails,
      [CONSTANTS.RESTORE_ZOOM_LOBBY]: restoreZoomLobby,
    }
  }

  handleExtensionResponse(evtParams: any) {
    try {
      if (
        evtParams.cmd !== 'lobby.lobby_details' &&
        evtParams.cmd !== 'lobby.dummy' &&
        evtParams.cmd !== 'lobby.lobby_menu'
      ) {
        Logger.addLog(
          `Timestamp - ${new Date().toLocaleTimeString()} Backend - Event name - ${evtParams.cmd} Address - ${
            this.address
          } Table Name - ${evtParams?.room?._name} params - ${
            JSON.stringify(JSON.parse(evtParams.params.getUtfString('data'))) || {}
          }`,
        )
      } else {
        return
      }
      // For Join Similar Table
      if (
        evtParams.cmd === CONSTANTS.ZOOM_JOIN_SIMILAR_TABLE &&
        JSON.parse(evtParams.params.getUtfString('data')).message !== JOIN_SIMILAR_SUCCESS
      ) {
        this.emit('join_similar_table', { tableName: null, isJoinSimilartable: false })
      }

      // For Sitout users
      if (evtParams.cmd === CONSTANTS.ZOOM_LOBBY_PLAYER_STATUS) {
        const data = JSON.parse(evtParams.params.getUtfString('data'))
        const previousTableNameArr = data.respList.map((i) => i.previousTableName)

        if (previousTableNameArr.length > 0) {
          previousTableNameArr.forEach((previousTableName) => {
            if (joinedRoom[previousTableName]) {
              joinedRoom[previousTableName].handleExtensionResponse(evtParams)
            }
          })
        }
      }

      if (
        evtParams.cmd === CONSTANTS.ZOOM_JOIN_TABLE_REQUEST &&
        JSON.parse(evtParams.params.getUtfString('data')).isJoinSimilartable
      ) {
        this.emit('join_similar_table', JSON.parse(evtParams.params.getUtfString('data')))
      } else {
        if (joinedRoom[evtParams?.room?._name]) {
          joinedRoom[evtParams.room._name].handleExtensionResponse(evtParams)
        } else {
          const parsedResult = JSON.parse(evtParams.params.getUtfString('data'))
          const eventName = evtParams.cmd
          if (eventName === CONSTANTS.ZOOM_JOIN_GAME_REQUEST) {
            const { configId, miniGameTypeId } = JSON.parse(
              evtParams.room.getVariable('GameRoomProperties')._value,
            )
            parsedResult.miniGameTypeId = miniGameTypeId
            parsedResult.zoomConfigId = configId
          }
          const autoResponseModules = this.processExtensionResponse()
          const handlerMethod = autoResponseModules[eventName]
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
          }
        }
      }
    } catch (e) {
      console.error('Error in handleExtensionResponse', e)
    }
  }

  removeAllSfsListeners() {
    Logger.addLog(`Removing smartfox listener - ${this.address}`)
    this.sfs.removeEventListener(SFS2X.SFSEvent.CONNECTION, this.getConnection, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this.onConnectionLost, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.LOGIN, this.onLogin, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.LOGIN_ERROR, this.onLoginError, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.PING_PONG, this.onPingPong, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this.handleExtensionResponse, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.LOGOUT, this.onLogout, this)
    this.sfs.enableLagMonitor(false)
  }

  removeSfsEventListener(eventName, listenerName) {
    this.sfs.removeEventListener(eventName, listenerName)
  }

  onConnectionLost(evtParams) {
    const reason = evtParams.reason
    this.connected = false
    this.isLoginInProgress = false
    this.isConnectionInProgress = false
    Logger.addLog(`Disconnected ${reason} address - ${this.address}`)

    this.emit('disconnected', this.willReconnect ? 'reconnect' : reason)

    if (reason !== SFS2X.ClientDisconnectionReason.MANUAL) {
      if (reason === SFS2X.ClientDisconnectionReason.IDLE) {
        console.error('A disconnection occurred due to inactivity')
      } else if (reason === SFS2X.ClientDisconnectionReason.KICK) {
        console.error('You have been kicked by the moderator')
      } else if (reason === SFS2X.ClientDisconnectionReason.BAN) {
        console.error('You have been banned by the moderator')
      } else {
        console.error('A disconnection occurred due to unknown reason; please check the server log', this.address)
      }
    } else {
      Logger.addLog(`Disconnected from ${this.address}`)
      if (this.address === SFS_LOBBY_CONNECTOR_PORT) {
        SfsConnector.setSessionId(null)
      }
      if (!this.willReconnect) {
        this.removeAllListeners()
      }
      this.removeAllSfsListeners()
    }
  }

  getConnection(evtParams: any) {
    if (evtParams.success) {
      this.emit('connected', evtParams)
      this.isLoginInProgress = true
      this.reconnectAttemptCount = 0
      if (SfsConnector.sessionId && this.address !== SFS_LOBBY_CONNECTOR_PORT) {
        this.loginRequest(SfsConnector.username, SfsConnector.sessionId, SfsConnector.firebaseToken)
      } else {
        this.loginRequest(SfsConnector.username, null, SfsConnector.firebaseToken)
      }
      Logger.addLog(`Connected to SmartFoxServer 2X! - ${this.address}`)
    } else {
      this.connected = false
      this.isLoginInProgress = false
      this.isConnectionInProgress = false
      Logger.addLog(`Connection failed. Is the server running at all? - ${this.address}`)
      ++this.reconnectAttemptCount
      this.emit('connection_failed')
      if (this.reconnectAttemptCount <= config.SFS_CONNECTION_CONFIG.reconnectionAttempts) {
        this.emit('disconnected', 'Connection failed to Server')
      }
    }
  }

  onLogin(evtParams: any) {
    Logger.addLog(`Login successful! for ${this.address}`)
    this.willReconnect = false
    this.sfs.enableLagMonitor(true, 3)
    if (this.sfs.lastJoinedRoom == null || this.sfs.lastJoinedRoom._name !== LOBBY_ROOM_NAME) {
      this.joinRoomRequest(LOBBY_ROOM_NAME)
    }
    if (!SfsConnector.sessionId || this.address === SFS_LOBBY_CONNECTOR_PORT) {
      const sessionId = JSON.parse(evtParams.data._dataHolder.get('data').value).sessionId
      const serverRoomSetMap = JSON.parse(evtParams.data._dataHolder.get('data').value).serverRoomSetMap
      this.userTablesWithAddress = {}
      this.userJoinedTables = []

      Object.keys(serverRoomSetMap).forEach((serverAddress) => {
        if (serverRoomSetMap[serverAddress].length > 0) {
          serverRoomSetMap[serverAddress].forEach(({ roomName }) => {
            const [address] = serverAddress.split(';')
            if (roomName && roomName.includes('Lobby_ZOOM_')) {
              if (!this.zoomLobbyServerAddress.includes(address)) {
                this.zoomLobbyServerAddress.push(address)
              }
            } else {
              this.userJoinedTables.push(roomName)
            }

            if (!this.userTablesWithAddress[address]) {
              this.userTablesWithAddress[address] = [roomName]
            } else {
              this.userTablesWithAddress[address].push(roomName)
            }
          })
        }
      })
      this.autoOpenTableData = serverRoomSetMap
      SfsConnector.setSessionId(sessionId)
    }
    // this.emit('login_success', evtParams)
  }

  onLogout() {
    Logger.addLog(`Logout from ${this.address}`)
    this.connected = false
  }

  autoOpenTables() {
    const openTableList = []
    // We get already joined rooms data in main lobby server
    Object.keys(this.autoOpenTableData).forEach((serverAddress) => {
      if (this.autoOpenTableData[serverAddress].length > 0) {
        this.autoOpenTableData[serverAddress].forEach(({ roomName, miniGameTypeId }) => {
          if (roomName.includes('Lobby_ZOOM_')) {
            // Do Nothing
          } else {
            openTableList.push({
              roomId: roomName,
              serverAddress: serverAddress,
              newGameEngine: true,
              gameId: miniGameTypeId,
              id: roomName.replaceAll(' ', '-') + uuid(),
              lobbyId: 11,
            })
          }
        })
      }
    })

    this.fireDataEvent('current-playing-table', { openTableList: [], engineType: 'newGameEngine' })

    // Once auto open table is called, reinitializing `autoOpenTableData`
    // to prevent opening of table again and initializing issue
    this.autoOpenTableData = {}
  }

  setZoomLobbyData(data, restored = false) {
    // This method is just for zoom lobby
    // Saving and connecting to user's lobby when zoom lobby is connected
    data.forEach((tableName) => {
      if (tableName.includes('Lobby_ZOOM_')) {
        if (!restored) {
          this.joinRoomRequest(tableName)
        }
        const room = this.sfs.getRoomByName(tableName)
        const {
          isJoinSimilarTableAllowed,
          maxPlayersPerUser: maxTablesPerUser,
          configId,
        } = JSON.parse(room.getVariable('ZoomLobbyRoomProperties')._value)
        const { maxSize: gameNumberOfSeats, miniGameTypeId, maxBuyIn, minBuyIn } = JSON.parse(room.getVariable('GameRoomProperties')._value)
        joinedZoomLobby.set(configId, {
          isJoinSimilarTableAllowed,
          maxTablesPerUser,
          lobbyName: room._name,
          lobbyAddress: this.address,
          gameNumberOfSeats,
          miniGameTypeId,
          maxBuyIn,
          minBuyIn
        })
      }
    })

    if (restored) {
      this.emit('zoom-lobby-restored')
    }
  }

  // TODO: Need to refactor emitAsync
  protected emitAsync = (type, params, waitEvents?, timeout = RESPONSE_TIMEOUT, roomName?: string) => {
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
          this.sfs.send(new SFS2X.ExtensionRequest(type, params, this.sfs.getRoomByName(roomName)))
        } catch (err) {
          console.error(err)
          reject(err)
        }
      } else {
        reject(new Error(`SFS is not connected at ${type}`))
      }
    })
  }

  onPingPong() {
    this.sendExtensionRequest(CONSTANTS.LOBBY_DUMMY_REQUEST, null)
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
    this.disconnect(willReconnect)

    Logger.addLog(`Login failure:  ${evtParams.errorMessage} - address: ${this.address}`)
  }

  onRoomJoined(evtParams: any) {
    try {
      Logger.addLog(`onRoomJoined called  ${evtParams.room._name} ${this.address}`)
      if (evtParams.room !== null && evtParams.room.name !== LOBBY_ROOM_NAME) {
        let configId = null
        if (evtParams.room.getVariable('GameRoomProperties')) {
          configId = JSON.parse(evtParams.room?.getVariable('GameRoomProperties')?._value)?.configId ?? null
        }
        this.emit('room_joined', { roomName: evtParams.room.name, ...(configId && { configId }) })
        if (evtParams.room._name.includes('Lobby_ZOOM_')) {
          const {
            isJoinSimilarTableAllowed,
            maxPlayersPerUser: maxTablesPerUser,
            configId,
          } = JSON.parse(evtParams.room.getVariable('ZoomLobbyRoomProperties')._value)
          const { maxSize: gameNumberOfSeats, miniGameTypeId, maxBuyIn, minBuyIn } = JSON.parse(
            evtParams.room.getVariable('GameRoomProperties')._value,
          )

          joinedZoomLobby.set(configId, {
            isJoinSimilarTableAllowed,
            maxTablesPerUser,
            lobbyName: evtParams.room._name,
            lobbyAddress: this.address,
            gameNumberOfSeats,
            miniGameTypeId,
            maxBuyIn,
            minBuyIn
          })
        } else {
          joinedRoom[evtParams.room._name].setRoomData(this.sfs, evtParams.room)
        }
      }
      if (evtParams.room?._name === LOBBY_ROOM_NAME) {
        this.isLoginInProgress = false
        this.isConnectionInProgress = false
        setTimeout(() => {
          this.connected = true
          this.emit('login_success', {
            ...evtParams,
            zoomLobbyServerAddress: this.zoomLobbyServerAddress,
            userTablesWithAddress: this.userTablesWithAddress,
          })
        }, 100)
      }
      this.removeSfsEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined)
      this.removeSfsEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError)
    } catch (e) {
      Logger.addLog(`${JSON.stringify(e)}-${e}- onRoomJoined err`)
    }
  }

  onRoomJoinError(evtParams: any) {
    Logger.addLog(`join room failure!', ${JSON.stringify(evtParams)},${this.address}`)
    this.emit('room_join_error', evtParams)
    this.removeSfsEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined)
    this.removeSfsEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError)
  }

  onUserExitRoom(evtParams: any) {
    Logger.addLog('User ' + evtParams.user.name + ' just left Room ' + evtParams.room.name)
    this.removeSfsEventListener(SFS2X.SFSEvent.USER_EXIT_ROOM, this.onUserExitRoom)
  }

  onReconnect() {
    Logger.addLog(`Reconnecting - ${this.address}`)
    Logger.addLog(
      `Server Connected - ${this.sfs?.isConnected} isConnectionInProgress - ${this.isConnectionInProgress} isLoginInProgress - ${this.isLoginInProgress}`,
    )
    if (!this.isConnectionInProgress && !this.isLoginInProgress && !this.sfs?.isConnected) {
      this.removeAllSfsListeners()
      // when reconnecting we want to get the latest session id from main lobby
      if (this.address === SFS_LOBBY_CONNECTOR_PORT) {
        SfsConnector.setSessionId(null)
      }
      this.connected = false
      this.initSFS()
      this.emit('reconnected')
    }
  }

  setReconnectedAfterJoiningTable(value: boolean) {
    if (value !== this.isReconnectedAfterJoiningTable) {
      this.isReconnectedAfterJoiningTable = value
    }
  }

}
