import * as SFS2X from 'sfs2x-api'

import makeConnectionRequest from './methods/make-connection/make-connection-request'
import loginRequest from './methods/login/login'
import joinRoomRequest from './methods/game-table/join-room-request'
import reserveSeat from './methods/game-table/reserve-seat-request'
import takeSeat from './methods/game-table/take-seat-request'
import leaveSeat from './methods/game-table/leave-seat-request'
import topUpLoad from './methods/game-table/topUp-load-request'
import topUp from './methods/game-table/topUp-request'
import chat from './methods/game-table/chat-request'
import smiley from './methods/game-table/smiley-request'
import userProfitLoss from './methods/game-table/user-profit-loss-request'
import userStatistics from './methods/game-table/user-statistics-request'
import sitOut from './methods/game-table/sitout-request'
import waitingList from './methods/game-table/waiting-list-request'
import showCards from './methods/game-table/show-cards-request'
import autoPostBB from './methods/game-table/auto-post-bbr-state-request'
import userAction from './methods/game-table/user-action-request'
import runItTwice from './methods/game-table/run-it-twice-request'
import playerNotes from './methods/game-table/player-notes-request'
import straddle from './methods/game-table/straddle-request'
import advancePlayerAction from './methods/game-table/advance-player-action-request'
import joinGameAfterSitOut from './methods/game-table/join-game-request-after-sitout'
import quitTable from './methods/game-table/quit-table-request'
import lobbyDummyRequest from './methods/game-table/lobby-dummy-request'
import showHoleCards from './methods/game-table/show-hole-cards'

// import {
//   advancePlayerActionRequest,
//   autoPostBBRStateRequest,
//   chatRequest,
//   joinGameRequest,
//   joinGameRequestAfterSitOut,
//   joinRoomRequest,
//   leaveSeatRequest,
//   lobbyDummyRequest,
//   loginRequest,
//   makeConnectionRequest,
//   playerNotesRequest,
//   quitTableRequest,
//   reserveSeatRequest,
//   runItTwiceRequest,
//   showCardsRequest,
//   sitOutRequest,
//   smileyRequest,
//   straddleRequest,
//   topUpLoadRequest,
//   topUpRequest,
//   userActionRequest,
//   userProfitLossRequest,
//   userStatisticsRequest,
//   waitingListRequest,
// } from './index'
import * as CONSTANTS from './methods/sfs-connector-methods'
import lobbyDetails from './methods/game-table/get-lobby-details'
import joinZoomGame from './methods/game-table/join-zoom-game-request'
import leaveZoomGame from './methods/game-table/leave-zoom-game-request'
import roomDetails from './methods/game-table/get-room-details'
import gameInit from './methods/game-table/game-init'
import seatInfo from './methods/game-table/seat-info'
import seatAction from './methods/game-table/seat-action'
import gameReady from './methods/game-table/game-ready'
import potInfo from './methods/game-table/pot-info'
import gameStart from './methods/game-table/game-start-details'
import userTurn from './methods/game-table/user-turn'
import dealerCards from './methods/game-table/dealer-cards-details'
import holeCards from './methods/game-table/user-hole-cards-details'
import winnerInfo from './methods/game-table/game-winner-info'
import EventEmitter from 'events'

export class RoomHandler extends EventEmitter.EventEmitter {
  protected sfs: any
  private room: any
  constructor(sfsObject, room) {
    super()
    this.sfs = sfsObject
    this.room = room
  }

  makeConnectionRequest = makeConnectionRequest
  joinRoomRequest = joinRoomRequest
  reserveSeatRequest = reserveSeat.triggerMethod
  takeSeatRequest = takeSeat.triggerMethod
  leaveSeatRequest = leaveSeat.triggerMethod
  topUpLoadRequest = topUpLoad.triggerMethod
  topUpRequest = topUp.triggerMethod
  chatRequest = chat.triggerMethod
  smileyRequest = smiley.triggerMethod
  userProfitLossRequest = userProfitLoss.triggerMethod
  userStatisticsRequest = userStatistics.triggerMethod
  sitOutRequest = sitOut.triggerMethod
  waitingListRequest = waitingList.triggerMethod
  showCardsRequest = showCards.triggerMethod
  autoPostBBRStateRequest = autoPostBB.triggerMethod
  userActionRequest = userAction.triggerMethod
  runItTwiceRequest = runItTwice.triggerMethod
  playerNotesRequest = playerNotes.triggerMethod
  straddleRequest = straddle.triggerMethod
  advancePlayerActionRequest = advancePlayerAction.triggerMethod
  joinGameRequestAfterSitOut = joinGameAfterSitOut.triggerMethod
  quitTableRequest = quitTable.triggerMethod
  lobbyDummyRequest = lobbyDummyRequest
  getLobbyDetails = lobbyDetails.triggerMethod
  joinZoomGameRequest = joinZoomGame.triggerMethod
  leaveZoomGameRequest = leaveZoomGame.triggerMethod
  getRoomDetails = roomDetails.triggerMethod
  processExtensionResponse() {
    return {
      [CONSTANTS.LOBBY_DETAILS]: lobbyDetails.processMethod,
      [CONSTANTS.GAME_INIT]: gameInit.processMethod,
      [CONSTANTS.SEAT_INFO_REQUEST]: seatInfo.processMethod,
      [CONSTANTS.SEAT]: seatAction.processMethod,
      [CONSTANTS.GAME_READY]: gameReady.processMethod,
      [CONSTANTS.POT_INFO]: potInfo.processMethod,
      [CONSTANTS.AUTO_POST_BB]: autoPostBB.processMethod,
      [CONSTANTS.GAME_START]: gameStart.processMethod,
      [CONSTANTS.USER_TURN]: userTurn.processMethod,
      [CONSTANTS.DEALER_CARDS]: dealerCards.processMethod,
      [CONSTANTS.HOLE_CARDS]: holeCards.processMethod,
      [CONSTANTS.RESERVE_SEAT]: reserveSeat.processMethod,
      [CONSTANTS.TAKE_SEAT]: takeSeat.processMethod,
      [CONSTANTS.LEAVE_SEAT]: leaveSeat.processMethod,
      [CONSTANTS.SHOW_HOLE_CARDS]: showHoleCards.processMethod,
      [CONSTANTS.WINNER_INFO]: winnerInfo.processMethod,
      [CONSTANTS.TOPUP_LOAD]: topUpLoad.processMethod,
      [CONSTANTS.TOPUP]: topUp.processMethod,
      [CONSTANTS.USER_STATISTICS]: userStatistics.processMethod,
      [CONSTANTS.USER_PROFIT_LOSS]: userProfitLoss.processMethod,
      [CONSTANTS.PLAYER_NOTES]: playerNotes.processMethod,
      [CONSTANTS.SMILY]: smiley.processMethod,
      [CONSTANTS.CHATTING]: chat.processMethod,
      [CONSTANTS.ADVANCE_PLAYER_ACTION]: advancePlayerAction.processMethod,
      [CONSTANTS.ROOM_DETAILS]: roomDetails.processMethod,
      [CONSTANTS.JOIN]: joinGameAfterSitOut.processMethod,
      [CONSTANTS.WAIT_LIST_STATUS]: waitingList.processMethod,
      [CONSTANTS.SITOUT]: sitOut.processMethod,
      [CONSTANTS.ZOOM_GAME_JOINED]: joinZoomGame.processMethod,
    }
  }

  parseResponse(eventName, params) {
    try {
      const parsedResult = JSON.parse(params.getUtfString('data'))
      console.info(eventName, parsedResult, 'parseResponse')
      const event = this.processExtensionResponse()
      event[eventName].call(this, parsedResult)
      // eventObj.emit(eventName, [{ ...parsedResult }])
    } catch (err) {
      console.error('Error in parseResponse method: ', err)
    }
  }

  onConnection() {
    console.log('Connected to room')
  }

  onConnectionLost() {
    console.log('not connected to room')
  }

  onRoomJoin(evt) {
    console.log('room joined', evt)
  }

  public fireDataEvent(type, params) {
    return this.emit('sfsConnector', 'data', type, params)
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

  handleExtensionResponse(evtParams: any) {
    console.log('HanldeExistingResp', evtParams)
    switch (evtParams.cmd) {
      case CONSTANTS.ROOM_DETAILS_REQUEST:
        this.parseResponse(CONSTANTS.ROOM_DETAILS, evtParams.params)
        break

      case CONSTANTS.GAME_INIT_REQUEST:
        this.parseResponse(CONSTANTS.GAME_INIT, evtParams.params)
        break

      case CONSTANTS.SEAT_INFO_REQUEST:
        this.parseResponse(CONSTANTS.SEAT_INFO, evtParams.params)
        break

      case CONSTANTS.POT_INFO_REQUEST:
        this.parseResponse(CONSTANTS.POT_INFO, evtParams.params)
        break

      case CONSTANTS.SEAT_REQUEST:
        this.parseResponse(CONSTANTS.SEAT, evtParams.params)
        break

      case CONSTANTS.GAME_START_REQUEST:
        this.parseResponse(CONSTANTS.GAME_START, evtParams.params)
        break

      case CONSTANTS.HOLE_CARDS_REQUEST:
        this.parseResponse(CONSTANTS.HOLE_CARDS, evtParams.params)
        break

      case CONSTANTS.USER_TURN_REQUEST:
        this.parseResponse(CONSTANTS.USER_TURN, evtParams.params)
        break

      case CONSTANTS.ADVANCE_PLAYER_ACTION_REQUEST:
        this.parseResponse(CONSTANTS.ADVANCE_PLAYER_ACTION, evtParams.params)
        break

      case CONSTANTS.DEALER_CARDS_REQUEST:
        this.parseResponse(CONSTANTS.DEALER_CARDS, evtParams.params)
        break

      case CONSTANTS.WINNER_INFO_REQUEST:
        this.parseResponse(CONSTANTS.WINNER_INFO, evtParams.params)
        break

      case CONSTANTS.GAME_READY_REQUEST:
        this.parseResponse(CONSTANTS.GAME_READY, evtParams.params)
        break

      case CONSTANTS.HAND_STRENGTH_REQUEST:
        this.parseResponse(CONSTANTS.HAND_STRENGTH, evtParams.params)
        break

      case CONSTANTS.WAIT_LIST_STATUS_REQUEST:
        this.parseResponse(CONSTANTS.WAIT_LIST_STATUS, evtParams.params)
        break

      case CONSTANTS.PLAYER_INFO_REQUEST:
        this.parseResponse(CONSTANTS.PLAYER_INFO, evtParams.params)
        break

      case CONSTANTS.REQUEST_STATUS_REQUEST:
        this.parseResponse(CONSTANTS.REQUEST_STATUS, evtParams.params)
        break

      case CONSTANTS.RESERVE_SEAT_REQUEST:
        this.parseResponse(CONSTANTS.RESERVE_SEAT, evtParams.params)
        break

      case CONSTANTS.TAKE_SEAT_REQUEST:
        this.parseResponse(CONSTANTS.TAKE_SEAT, evtParams.params)
        break

      case CONSTANTS.LEAVE_SEAT_REQUEST:
        this.parseResponse(CONSTANTS.LEAVE_SEAT, evtParams.params)
        break

      case CONSTANTS.TOPUP_LOAD_REQUEST:
        this.parseResponse(CONSTANTS.TOPUP_LOAD, evtParams.params)
        break

      case CONSTANTS.TOPUP_REQUEST:
        this.parseResponse(CONSTANTS.TOPUP, evtParams.params)
        break

      case CONSTANTS.CHATING_REQUEST:
        this.parseResponse(CONSTANTS.CHATTING, evtParams.params)
        break

      case CONSTANTS.SMILY_REQUEST:
        this.parseResponse(CONSTANTS.SMILY, evtParams.params)
        break

      case CONSTANTS.USERS_PROFIT_LOSS_REQUEST:
        this.parseResponse(CONSTANTS.USER_PROFIT_LOSS, evtParams.params)
        break

      case CONSTANTS.USER_STATISTICS_REQUEST:
        this.parseResponse(CONSTANTS.USER_STATISTICS, evtParams.params)
        break

      case CONSTANTS.SITOUT_REQUEST:
        this.parseResponse(CONSTANTS.SITOUT, evtParams.params)
        break

      case CONSTANTS.WAITING_LIST_REQUEST:
        this.parseResponse(CONSTANTS.WAITING_LIST, evtParams.params)
        break

      case CONSTANTS.SHOW_CARDS_REQUEST:
        this.parseResponse(CONSTANTS.SHOW_CARDS, evtParams.params)
        break

      case CONSTANTS.AUTO_POST_BB_REQUEST:
        this.parseResponse(CONSTANTS.AUTO_POST_BB, evtParams.params)
        break

      case CONSTANTS.USER_ACTION_REQUEST:
        this.parseResponse(CONSTANTS.USER_ACTION, evtParams.params)
        break

      case CONSTANTS.RIT_REQUEST:
        this.parseResponse(CONSTANTS.RIT, evtParams.params)
        break

      case CONSTANTS.PLAYER_NOTES_REQUEST:
        this.parseResponse(CONSTANTS.PLAYER_NOTES, evtParams.params)
        break

      case CONSTANTS.STRADDE_REQUEST:
        this.parseResponse(CONSTANTS.STRADDLE, evtParams.params)
        break

      case CONSTANTS.JOIN_GAME_REQUEST:
        this.parseResponse(CONSTANTS.JOIN, evtParams.params)
        break

      case CONSTANTS.QUIT_TABLE_REQUEST:
        this.parseResponse(CONSTANTS.QUIT_TABLE, evtParams.params)
        break

      case CONSTANTS.LOBBY_REQUEST_STATUS:
        console.info('lobby.request_status', evtParams.params)
        break

      case CONSTANTS.LOBBY_DUMMY_REQUEST:
        console.info('lobby.request_dummy')
        break

      case CONSTANTS.LOBBY_DETAILS_REQUEST:
        this.parseResponse(CONSTANTS.LOBBY_DETAILS, evtParams.params)
        break

      case CONSTANTS.SHOW_HOLE_CARDS_REQUEST:
        this.parseResponse(CONSTANTS.SHOW_HOLE_CARDS, evtParams.params)
        break
      case CONSTANTS.ZOOM_JOIN_GAME_REQUEST:
        this.parseResponse(CONSTANTS.ZOOM_GAME_JOINED, evtParams.params)
        break
      case CONSTANTS.ZOOM_LEAVE_GAME_REQUEST:
        this.parseResponse(CONSTANTS.LEAVE_ZOOM_GAME, evtParams.params)
        break
    }
  }
}

export class SfsConnector extends EventEmitter.EventEmitter {
  private readonly address: number
  constructor(address) {
    super()
    this.address = address
  }

  sfs = null
  loginRequest = loginRequest
  getLobbyDetails = lobbyDetails.triggerMethod

  _onConnection = null
  _onConnectionLost = null
  _handleExtensionResponse = null
  _getSfs = null
  username = null
  password = null
  responses = null
  joinedRoom = null

  static sessionId = null
  // static serverAddress = {}

  static setSessionId(sessionId) {
    this.sessionId = sessionId
  }

  initSFS(address, username, password, onConnection?, onConnectionLost?, handleExtensionResponse?) {
    // this.sfs = await new SFS2X.SmartFox(serverConfig)
    this.username = username
    this.password = password
    this._onConnection = onConnection || this.getConnection
    this._onConnectionLost = onConnectionLost || this.onConnectionLost
    // this._handleExtensionResponse = handleExtensionResponse || this.handleExtensionResponse
    this._getSfs = this.getSfs
    const config = {
      host: '3.7.76.141',
      port: this.address,
      zone: 'PokerGame',
      debug: true,
    }
    // Create SmartFox client instance
    this.sfs = new SFS2X.SmartFox(config)
    this._handleExtensionResponse = this.handleExtensionResponse
    // this.sfs = address

    // Add event listeners
    this.sfs.addEventListener(SFS2X.SFSEvent.CONNECTION, this._onConnection, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this._onConnectionLost, this)
    // this.sfs[address].addEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this);
    // this.sfs[address].addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this);
    this.sfs.addEventListener(SFS2X.SFSEvent.PING_PONG, this.onPingPong, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this._handleExtensionResponse, this)

    // Connect to SFS2X
    this.sfs.connect()
  }

  processExtensionResponse() {
    return {
      [CONSTANTS.LOBBY_DETAILS]: lobbyDetails.processMethod,
      [CONSTANTS.ZOOM_GAME_JOINED]: joinZoomGame.processMethod,
    }
  }

  parseResponse(eventName, params) {
    try {
      const parsedResult = JSON.parse(params.getUtfString('data'))
      console.info(eventName, parsedResult, 'parseResponse')
      const event = this.processExtensionResponse()
      event[eventName].call(this, parsedResult)
      // eventObj.emit(eventName, [{ ...parsedResult }])
    } catch (err) {
      console.error('Error in parseResponse method: ', err)
    }
  }

  handleExtensionResponse(evtParams: any) {
    console.log('HanldeExistingResp', evtParams)
    switch (evtParams.cmd) {
      case CONSTANTS.ROOM_DETAILS_REQUEST:
        this.parseResponse(CONSTANTS.ROOM_DETAILS, evtParams.params)
        break

      case CONSTANTS.LOBBY_REQUEST_STATUS:
        console.info('lobby.request_status', evtParams.params)
        break

      case CONSTANTS.LOBBY_DUMMY_REQUEST:
        console.info('lobby.request_dummy')
        break

      case CONSTANTS.LOBBY_DETAILS_REQUEST:
        this.parseResponse(CONSTANTS.LOBBY_DETAILS, evtParams.params)
        break
    }
  }

  // getInstance(address) {
  //   if (!this.sfs) {
  //     this.initSFS(address)
  //   }
  //   return this.sfs
  // }

  getSfs() {
    return this.sfs[this.sfs['currentServerAddress']]
  }

  _removeAllListeners() {
    this.sfs.removeEventListener(SFS2X.SFSEvent.CONNECTION, this._onConnection, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this._onConnectionLost, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.LOGIN, this.onLogin, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.LOGIN_ERROR, this.onLoginError, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.PING_PONG, this.onPingPong, this)
    this.sfs.removeEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this._handleExtensionResponse, this)
    this.sfs.enableLagMonitor(false)
  }

  removeEventListeners(serverAddress, eventName, listenerName) {
    this.sfs.removeEventListener(eventName, listenerName)
  }

  onConnectionLost(evtParams) {
    const reason = evtParams.reason
    if (reason !== SFS2X.ClientDisconnectionReason.MANUAL) {
      if (reason === SFS2X.ClientDisconnectionReason.IDLE) {
        console.error('A disconnection occurred due to inactivity')
      } else if (reason === SFS2X.ClientDisconnectionReason.KICK) {
        console.error('You have been kicked by the moderator')
      } else if (reason === SFS2X.ClientDisconnectionReason.BAN) {
        console.error('You have been banned by the moderator')
      } else {
        console.error('A disconnection occurred due to unknown reason; please check the server log')
      }
    } else {
    }
  }

  getConnection(evtParams: any) {
    console.log(evtParams, 'evtParamss')
    if (evtParams.success) {
      console.log(this.username, this.password)
      if (SfsConnector.sessionId) {
        this.loginRequest(this.username, this.password, SfsConnector.sessionId)
      } else {
        this.loginRequest(this.username, this.password)
      }
      // if (!Device.isAndroid) {
      //   this.loginRequest('user735', 'test123')
      // } else {
      //   this.loginRequest('user789', 'test123')
      // }
      console.info('Connected to SmartFoxServer 2X!')
    } else {
      console.info('Connection failed. Is the server running at all?')
    }
  }

  onLogin(evtParams: any) {
    console.info('Login successful!')
    this.sfs.enableLagMonitor(true, 3)
    if (!SfsConnector.sessionId) {
      const sessionId = JSON.parse(evtParams.data._dataHolder.get('data').value).sessionId
      SfsConnector.setSessionId(sessionId)
    }
  }

  onPingPong() {
    this.sfs.send(new SFS2X.ExtensionRequest('lobby.dummy', null))
    console.log('PING PONG')
  }

  onLoginError(evtParams: any) {
    console.info('Login failure: ' + evtParams.errorMessage)
  }

  onRoomJoined(evtParams: any, serverAddress) {
    console.info('onRoomJoined called ', evtParams.room._name)
    // this.joinZoomGameRequest(20, this.sfs.lastJoinedRoom)
    this.joinedRoom[evtParams.room._name] = new RoomHandler(this.sfs, evtParams.room)
    this.removeEventListeners(serverAddress, SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined)
    this.removeEventListeners(serverAddress, SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError)
    // this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onJoinSecondRoom, this)
    // this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onJoinSecondRoomError, this)
    // this.sfs.send(new SFS2X.JoinRoomRequest('200Sec Turn Time 100001135'))
  }

  onRoomJoinError(evtParams: any) {
    console.info('join room failure!', evtParams.errorMessage)
  }

}
