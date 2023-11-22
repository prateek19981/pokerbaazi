import * as SFS2X from 'sfs2x-api'
import { Buffer } from 'buffer'
import EventEmitter from 'events'

import { Logger } from '@baazi-games/rn-services-logger'
import { config } from '@config'
import { Device, hash, RequestTrace } from '@utils'

import { TABLE_EVENT, ZOOM_LOBBY_EVENT, LOBBY_EVENT, ZOOM_GAME_EVENT } from './methods/sfs-connector-methods'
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
import lobbyDummyRequest from './methods/game-table/lobby-dummy-request'
import revealCards from './methods/game-table/table-reveal-cards'
import joinZoomGame from './methods/game-table/join-zoom-game-request'
import leaveZoomGame from './methods/game-table/table-leave-zoom-game'
import seatInfo from './methods/game-table/table-seat-info'
import seatAction from './methods/game-table/table-seat-action'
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
import zoomLobbyPlayerStatus from './methods/game-table/table-zoom-lobby-player-status'
import zoomLobbyUserInfo from './methods/game-table/zoom-lobby-user-info'
import zoomLobbyQuitGame from './methods/game-table/zoom-lobby-quit-game'
import zoomLobbyLeaveGame from './methods/game-table/zoom-lobby-leave-game'
import removeUserChips from './methods/game-table/remove-chips-request'
import joinGameRequest from './methods/game-table/join-game-request'
import getLobbyBalance from './methods/game-table/lobby-balance-refresh'
import tableGameMessage from './methods/game-table/table-game-message'
import { roomManager } from './room-manager'
import { ACTION_ID } from './constants'
import { sfsLoginDetails } from './sfs-login-details'
import { GameState } from '../../screens/poker-tables/poker-table-main/poker-table-main-state'
import { GAME_TYPE, LOBBY_ID } from '@constants'
import { ErrorHandler } from '../error-handler'
import tableEvChopAction from './methods/game-table/table-ev-chop-action'
import joinPrivateTable from './methods/game-table/join-private-table'
import privateTableConfig from './methods/game-table/private-table-config'

const RESPONSE_TIMEOUT = 5000
export const joinedZoomLobby = new Map()
export const SFS_IDLE_DISCONNECTION = SFS2X.ClientDisconnectionReason.IDLE
export const SFS_UNKNOWN_DISCONNECTION = SFS2X.ClientDisconnectionReason.UNKNOWN

export abstract class SfSBaseConnector extends EventEmitter.EventEmitter {

  protected sfs: SFS2X.SmartFox
  protected _pendingResponses = {}
  protected _responseTimers: any = {}
  private _LOBBY_ROOM_NAME = 'Lobby'
  public currentEventTimeStamp : number
  public currentEventGameHandId : number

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
    return this.emit('ngeLobbyConnector', 'data', type, params)
  }

  public fireAnimationEvent(type, params) {
    return this.emit('sfsConnector', 'animation', type, { ...params, timestamp: this.currentEventTimeStamp, gameHandId: this.currentEventGameHandId })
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
        if (requestId !== LOBBY_EVENT.DUMMY) {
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
  lobbyDummyRequest = lobbyDummyRequest
  leaveZoomGameRequest = leaveZoomGame.requestMethod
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
  evChopActionRequest = tableEvChopAction.requestMethod
  preflopExtraTimeRequest = userTurn.requestMethod

  processExtensionResponse() {
    return {
      [TABLE_EVENT.SEAT_INFO]: seatInfo,
      [TABLE_EVENT.SEAT]: seatAction,
      [TABLE_EVENT.POT_INFO]: potInfo,
      [TABLE_EVENT.AUTO_POST_BB]: autoPostBB,
      [TABLE_EVENT.RABBIT]: rabbitRunCards,
      [TABLE_EVENT.GAME_START]: gameStart,
      [TABLE_EVENT.USER_TURN]: userTurn,
      [TABLE_EVENT.HAND_STRENGTH]: handStrength,
      [ZOOM_GAME_EVENT.PLAYER_ACTION]: zoomUserAction,
      [TABLE_EVENT.DEALER_CARDS]: dealerCards,
      [TABLE_EVENT.HOLE_CARDS]: holeCards,
      [TABLE_EVENT.RESERVE_SEAT]: reserveSeat,
      [TABLE_EVENT.TAKE_SEAT]: takeSeat,
      [TABLE_EVENT.LEAVE_SEAT]: leaveSeat,
      [TABLE_EVENT.CUMULATIVE_WINNER_INFO]: cumulativeWinnerInfo,
      [ZOOM_LOBBY_EVENT.TOP_UP_LOAD]: topUpLoad,
      [TABLE_EVENT.TOP_UP_LOAD]: topUpLoad,
      [TABLE_EVENT.TOP_UP]: topUp,
      [TABLE_EVENT.USER_STATISTICS]: userStatistics,
      [TABLE_EVENT.USERS_PROFIT_LOSS]: userProfitLoss,
      [TABLE_EVENT.PLAYER_NOTES]: playerNotes,
      [TABLE_EVENT.EMOJI]: sendEmoji,
      [TABLE_EVENT.CHATING]: sendChatMessage,
      [TABLE_EVENT.ADVANCE_PLAYER_ACTION]: advancePlayerAction,
      [TABLE_EVENT.WAIT_LIST_STATUS]: waitingList,
      [TABLE_EVENT.PLAYER_INFO]: playerInfo,
      [TABLE_EVENT.SIT_OUT]: sitOut,
      [TABLE_EVENT.TABLE_INIT]: tableInit,
      [ZOOM_GAME_EVENT.LEAVE_GAME]: leaveZoomGame,
      [TABLE_EVENT.RESET_TABLE]: resetTableData,
      [TABLE_EVENT.QUIT_TABLE]: tableQuit,
      [TABLE_EVENT.THROW_OBJECT]: throwObject,
      [TABLE_EVENT.POKER_ODDS]: tableGetWinningPercentage,
      [TABLE_EVENT.DEALER_CHAT]: tableDealerChat,
      [TABLE_EVENT.USER_BALANCE]: tableGameBalance,
      [ZOOM_LOBBY_EVENT.PLAYER_STATUS]: zoomLobbyPlayerStatus,
      [TABLE_EVENT.AOF_REMOVE_CHIPS]: removeUserChips,
      [TABLE_EVENT.STRADDLE]: straddle,
      [TABLE_EVENT.MESSAGE]: tableGameMessage,
      [TABLE_EVENT.EV_CHOP_ACTION]: tableEvChopAction,
      [TABLE_EVENT.REVEAL_CARDS_REQUEST]: revealCards,
      [TABLE_EVENT.SHOW_CARDS_REQUEST]: showCardsRequest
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
      ![TABLE_EVENT.TABLE_INIT, ZOOM_LOBBY_EVENT.PLAYER_STATUS].includes(evtParams.cmd)
    ) {
      return
    }
    try {
      const gameHandId = JSON.parse(evtParams.params.getUtfString('gameHandId'))
      const parsedResult =
        evtParams.cmd === TABLE_EVENT.HAND_HISTORY
          ? JSON.parse(this.byteArrToString([...evtParams.params.getByteArray('data')]))
          : JSON.parse(evtParams.params.getUtfString('data')) || {}
      if (evtParams.cmd === TABLE_EVENT.QUIT_TABLE) {
        this.tableInitialized = false
      } else if (evtParams.cmd === TABLE_EVENT.TABLE_INIT) {
        this.tableInitialized = !!parsedResult?.seatInfoRsponseData
      }
      Logger.info(`RoomHandler - 2 Backend - Event - ${evtParams.cmd}  Table Name - ${evtParams?.room?.name} gameHandId - ${gameHandId} params - ${JSON.stringify(parsedResult) || {}}`)

      this.setGameHandId(evtParams)
      const eventName = evtParams.cmd
      const autoResponseModules = this.processExtensionResponse()
      const handlerMethod = autoResponseModules[eventName]
      if (parsedResult) {
        this.currentEventTimeStamp = parsedResult.initTimeStamp
        this.currentEventGameHandId = gameHandId
        parsedResult.timestamp = parsedResult.initTimeStamp || Date.now()
        parsedResult.gameHandId = gameHandId || this.gameHandId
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

  gameEvChopAction(optedForEVChop) {
    this.evChopActionRequest(optedForEVChop)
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

  private pingPongTimeOut: NodeJS.Timeout | null = null
  private pingReceived: boolean = true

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
  joinRoomRequest = joinRoomRequest
  leaveRoomRequest = leaveRoomRequest
  joinZoomGameRequest = joinZoomGame.requestMethod
  getUserBalanceInfo = userBalanceInfo.requestMethod
  setTableSettings = setTableSettings.requestMethod
  getProfitLossDetails = userProfitLoss.requestMethod
  getUserStatistics = userStatistics.requestMethod
  getGameHandHistory = tableGetGameHandHistory.requestMethod
  quitLobby = zoomLobbyQuitGame.requestMethod
  leaveLobby = zoomLobbyLeaveGame.requestMethod
  userSitOut = sitOut.requestMethod
  getUserTopUpAvailability = topUpLoad.requestMethod
  topUpUserChips = topUp.requestMethod
  joinGameRequest = joinGameRequest.requestMethod
  getLobbyBalance = getLobbyBalance.requestMethod
  joinPrivateTable = joinPrivateTable.requestMethod

  get isConnected() {
    return this.connected
  }

  async initSFS(username?, firebaseToken?, forceConnect = false) {
    if (firebaseToken && username) {
      // TODO [Bhavya] - Check if this case is still valid
      // limit no of attempt for this particular case
      if (firebaseToken === sfsLoginDetails.firebaseToken && this.willReconnect && !forceConnect) {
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

      // Removing all sfs listener in case of reconnection
      this.removeAllSfsListeners()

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
      [ZOOM_LOBBY_EVENT.JOIN_TABLE]: joinZoomGame,
      [ZOOM_LOBBY_EVENT.JOIN_GAME]: joinZoomGame,
      [LOBBY_EVENT.RESTORE_ZOOM_LOBBY]: restoreZoomLobby,
      [ZOOM_LOBBY_EVENT.USER_INFO]: zoomLobbyUserInfo,
      [ZOOM_LOBBY_EVENT.QUIT_GAME]: zoomLobbyQuitGame,
      [ZOOM_LOBBY_EVENT.TOP_UP_LOAD]: topUpLoad,
      [ZOOM_LOBBY_EVENT.TOP_UP]: topUp,
      [ZOOM_LOBBY_EVENT.SIT_OUT]: sitOut,
      [LOBBY_EVENT.BALANCE_REFRESH]: getLobbyBalance,
      [LOBBY_EVENT.JOIN_GAME_TABLE]: joinGameRequest,
      [LOBBY_EVENT.JOIN_PRIVATE_TABLE]: joinPrivateTable,
      [LOBBY_EVENT.PRIVATE_INFO]: privateTableConfig
    }
  }

  handleExtensionResponse(evtParams: any) {
    try {
      if ([LOBBY_EVENT.DUMMY, LOBBY_EVENT.DETAILS, LOBBY_EVENT.LOBBY_MENU].includes(evtParams.cmd)) {
        return
      }

      Logger.info(`SFSConnector - 1 Backend - Event - ${evtParams.cmd}  Table Name - ${evtParams?.room?.name} `)

      // For Sit-out users
      if (evtParams.cmd === ZOOM_LOBBY_EVENT.PLAYER_STATUS) {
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
        const gameHandId = JSON.parse(evtParams.params.getUtfString('gameHandId'))
        if (gameHandId) {
          data.gameHandId = gameHandId
        }
        Logger.info(`SFSConnector -2 Backend - Event - ${evtParams.cmd}  Table Name - ${evtParams?.room?.name} params - ${JSON.stringify(data) || {}}`)
        const eventName = evtParams.cmd
        if ([ZOOM_LOBBY_EVENT.JOIN_GAME, ZOOM_LOBBY_EVENT.USER_INFO].includes(eventName)) {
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
    if (this.sfs) {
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
      if (!this.willReconnect) {
        this?.removeAllListeners()
        this.removeAllSfsListeners()
      }
    }
  }

  async getConnection(evtParams: any) {
    if (evtParams?.success) {
      await this.logTrace('connected', { ...sfsLoginDetails })
      await this.stopSocketReConnectionTrace()
      await this.stopSocketConnectionTrace()

      this.socketConnectionTrace = null
      this.socketReConnectionTrace = null

      this.emit('connected', evtParams)
      this.isLoginInProgress = true
      this.reconnectAttemptCount = 0
      this.loginRequest(sfsLoginDetails.username, sfsLoginDetails.firebaseToken)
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
      this.emit('login_success', evtParams)

    }

    this.willReconnect = false

    if (this.address === config.SFS_SERVER.address) {
      const serverRoomSetMap = JSON.parse(evtParams.data._dataHolder.get('data').value).serverRoomSetMap
      this.handleUserJoinedRooms(serverRoomSetMap)
    }
  }

  handleUserJoinedRooms(serverRoomSetMap) {
    try {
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
              if (!roomManager.getRoomUsingRoomId(roomName)) {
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
            }
          })
        }
      })
      Logger.info('userJoinedLobbies', userJoinedLobbies)
      Logger.info('userJoinedTables', userJoinedTables)

      roomManager.getAllRooms().forEach((room) => {
        if (!uniqueLobbyNames.has(room.lobbyName) && room.gameType === GAME_TYPE.ZOOM_GAME) {
          room.roomHandler.fireAnimationEvent('table-closed', {})
        }
      })

      this.emit('join-zoom-lobby', { userJoinedLobbies })
      this.autoOpenTables(userJoinedTables)

    } catch (err) {
      Logger.error('ERROR IN [handleUserJoinedRooms]', err)
    }
  }

  /**
 * Handles auto opening and reconnection of user joined tables other than flash for new game server
 */
  autoOpenTables(joinedTables:Array<{serverAddress:string, tableName:string, lobbyId:number, gameId:number, numberOfSeats:number, coinTypeId:number}>) {
    try {
      joinedTables.filter(table => table.lobbyId !== LOBBY_ID.ZOOM_GAME).forEach((table) => {
        const result = {
          table: null,
          error: null,
        }
        const uniquePlayerId = Date.now()

        result.table = {
          uniquePlayerId,
          isSuccess: true,
          lobbyId: table.lobbyId,
          isZoom: false,
          id: String(uniquePlayerId),
          roomId: table.tableName,
          serverAddress: table.serverAddress || '',
          newGameEngine: true,
          gameId: table.gameId || 1,
          numberOfSeats: table.numberOfSeats,
          coinTypeId: table.coinTypeId,
          isAutoOpen: true,
        }
        this.fireLobbyDataEvent('go-to-table', result)
      })
    } catch (err) {
      Logger.error('ERROR IN [autoOpenTables]', err)
    }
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
    this.sendExtensionRequest(LOBBY_EVENT.DUMMY, null)

    if (!this.pingReceived) {
      this.emit('server-ping', { pingDropped: false })
      this.pingReceived = true
    }

    if (this.pingPongTimeOut) {
      clearTimeout(this.pingPongTimeOut)
    }
    this.pingPongTimeOut = setTimeout(() => {
      Logger.log(`ping drop - ${this.address}`)
      this.emit('server-ping', { pingDropped: true })
      this.pingReceived = false
    }, 5000)

    if (!Device.isRelease) {
      roomManager.getAllRooms().forEach((room) => {
        if (room.roomHandler.serverAddress === this.address) {
          room.roomHandler.fireAnimationEvent('table-update-server-latency', { serverLatency: message?.lagValue?.toFixed(2) })
        }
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
