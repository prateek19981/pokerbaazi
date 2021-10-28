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
import { SFSRoom } from "sfs2x-api"

export class RoomHandler extends EventEmitter.EventEmitter {
  protected sfs: any
  protected room: any

  constructor(sfsObject, room) {
    super()
    this.sfs = sfsObject
    this.room = room
  }

  makeConnectionRequest = makeConnectionRequest
  reserveSeatRequest = reserveSeat.requestMethod
  takeSeatRequest = takeSeat.requestMethod
  leaveSeatRequest = leaveSeat.requestMethod
  topUpLoadRequest = topUpLoad.requestMethod
  topUpRequest = topUp.requestMethod
  chatRequest = chat.requestMethod
  smileyRequest = smiley.requestMethod
  userProfitLossRequest = userProfitLoss.requestMethod
  userStatisticsRequest = userStatistics.requestMethod
  sitOutRequest = sitOut.requestMethod
  waitingListRequest = waitingList.requestMethod
  showCardsRequest = showCards.requestMethod
  autoPostBBRStateRequest = autoPostBB.requestMethod
  userActionRequest = userAction.requestMethod
  runItTwiceRequest = runItTwice.requestMethod
  playerNotesRequest = playerNotes.requestMethod
  straddleRequest = straddle.requestMethod
  advancePlayerActionRequest = advancePlayerAction.requestMethod
  joinGameRequestAfterSitOut = joinGameAfterSitOut.requestMethod
  quitTableRequest = quitTable.requestMethod
  lobbyDummyRequest = lobbyDummyRequest
  getLobbyDetails = lobbyDetails.requestMethod
  joinZoomGameRequest = joinZoomGame.requestMethod
  leaveZoomGameRequest = leaveZoomGame.requestMethod
  getRoomDetails = roomDetails.requestMethod

  processExtensionResponse() {
    return {
      [CONSTANTS.LOBBY_DETAILS_REQUEST]: lobbyDetails,
      [CONSTANTS.GAME_INIT_REQUEST]: gameInit,
      [CONSTANTS.SEAT_INFO_REQUEST]: seatInfo,
      [CONSTANTS.SEAT_REQUEST]: seatAction,
      [CONSTANTS.GAME_READY_REQUEST]: gameReady,
      [CONSTANTS.POT_INFO_REQUEST]: potInfo,
      [CONSTANTS.AUTO_POST_BB_REQUEST]: autoPostBB,
      [CONSTANTS.GAME_START_REQUEST]: gameStart,
      [CONSTANTS.USER_TURN_REQUEST]: userTurn,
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
      [CONSTANTS.SMILY_REQUEST]: smiley,
      [CONSTANTS.CHATING_REQUEST]: chat,
      [CONSTANTS.ADVANCE_PLAYER_ACTION_REQUEST]: advancePlayerAction,
      [CONSTANTS.ROOM_DETAILS_REQUEST]: roomDetails,
      [CONSTANTS.JOIN_GAME_REQUEST]: joinGameAfterSitOut,
      [CONSTANTS.WAIT_LIST_STATUS_REQUEST]: waitingList,
      [CONSTANTS.SITOUT_REQUEST]: sitOut,
      [CONSTANTS.ZOOM_GAME_JOINED]: joinZoomGame,
    }
  }

  dispatchEvent() {
    console.log(this.room, this.room._name, 'RoomHandler')
    // this.sfs.addEventListener(SFS2X.SFSEvent.CONNECTION, this.onConnection, this)
    // this.sfs.addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this.onConnectionLost, this)
    // // this.sfs[address].addEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this);
    // // this.sfs[address].addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this);
    // this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoin)
    // this.sfs.addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this.handleExtensionResponse, this)
  }


  onConnection() {
    console.log('Connected to room')
  }

  onConnectionLost() {
    console.log('not connected to room')
  }

  onRoomJoin(evt) {
    console.log('room joined', evt, 'Roomhandler')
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
    console.log('RoomHandlerExtens', evtParams, this.room._name)
    try {
      const parsedResult = JSON.parse(evtParams.getUtfString('data'))
      const eventName = evtParams.cmd
      // console.info(eventName, parsedResult, 'parseResponse')
      const autoResponseModules = this.processExtensionResponse()
      const handlerMethod = autoResponseModules[eventName]
      if (handlerMethod && handlerMethod.responseHandlers) {
        for (const handler of handlerMethod.responseHandlers) {
          if (eventName === handler.triggerAction) {
            handler.processMethod && handler.processMethod.call(this, parsedResult)
          }
        }
      }
      // eventObj.emit(eventName, [{ ...parsedResult }])
    } catch (err) {
      console.error('Error in parseResponse method: ', err)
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
  getLobbyDetails = lobbyDetails.requestMethod
  joinRoomRequest = joinRoomRequest

  _onConnection = null
  _onConnectionLost = null
  _handleExtensionResponse = null
  _getSfs = null
  username = null
  password = null
  responses = null
  joinedRoom = { }

  static sessionId = null
  // static serverAddress = {}

  static setSessionId(sessionId) {
    this.sessionId = sessionId
  }

  initSFS(username, password, onConnection?, onConnectionLost?, handleExtensionResponse?) {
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
      [CONSTANTS.LOBBY_DETAILS]: lobbyDetails,
      [CONSTANTS.ZOOM_GAME_JOINED]: joinZoomGame,
    }
  }

  parseResponse(eventName, params) {
    try {
      const parsedResult = JSON.parse(params.getUtfString('data'))
      console.log('SfsConnector', params)
      const event = this.processExtensionResponse()
      event[eventName].call(this, parsedResult)
      // eventObj.emit(eventName, [{ ...parsedResult }])
    } catch (err) {
      console.error('Error in parseResponse method: ', err)
    }
  }

  handleExtensionResponse(evtParams: any) {
    console.log('Sfsconnector handle', evtParams)
    if (this.joinedRoom[evtParams?.room?._name]) {
      this.joinedRoom[evtParams.room._name].handleExtensionResponse(evtParams)
    }
    switch (evtParams.cmd) {
      case CONSTANTS.ROOM_DETAILS_REQUEST:
        this.parseResponse(CONSTANTS.ROOM_DETAILS, evtParams.params)
        break

      case CONSTANTS.LOBBY_REQUEST_STATUS:
        console.info('lobby.request_status', evtParams.params)
        break

      case CONSTANTS.LOBBY_DUMMY_REQUEST:
        console.log('lobby.request_dummy', 'sfs', evtParams)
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
    // console.log(evtParams, 'evtParamss')
    if (evtParams.success) {
      // console.log(this.username, this.password)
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
    // console.log('PING PONG')
  }

  onLoginError(evtParams: any) {
    console.info('Login failure: ' + evtParams.errorMessage)
  }

  onRoomJoined(evtParams: any, serverAddress) {
    try {
      console.info('onRoomJoined called ', evtParams.room._name, evtParams)
      this.joinedRoom[evtParams.room._name] = new RoomHandler(this.sfs, evtParams.room)
      this.joinedRoom[evtParams.room._name].dispatchEvent()
      this.removeEventListeners(serverAddress, SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined)
      this.removeEventListeners(serverAddress, SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError)
    } catch (e) {
      console.log(e, 'err')
    }
  }

  onRoomJoinError(evtParams: any) {
    console.info('join room failure!', evtParams.errorMessage)
  }
}
