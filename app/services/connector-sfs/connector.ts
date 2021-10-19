import * as SFS2X from 'sfs2x-api'

import makeConnectionRequest from './methods/make-connection/make-connection-request'
import loginRequest from './methods/login/login'
import joinRoomRequest from './methods/game-table/join-room-request'
import reserveSeatRequest from './methods/game-table/reserve-seat-request'
import joinGameRequest from './methods/game-table/join-game-request'
import leaveSeatRequest from './methods/game-table/leave-seat-request'
import topUpLoadRequest from './methods/game-table/topUp-load-request'
import topUpRequest from './methods/game-table/topUp-request'
import chatRequest from './methods/game-table/chat-request'
import smileyRequest from './methods/game-table/smiley-request'
import userProfitLossRequest from './methods/game-table/user-profit-loss-request'
import userStatisticsRequest from './methods/game-table/user-statistics-request'
import sitOutRequest from './methods/game-table/sitout-request'
import waitingListRequest from './methods/game-table/waiting-list-request'
import showCardsRequest from './methods/game-table/show-cards-request'
import autoPostBBRStateRequest from './methods/game-table/auto-post-bbr-state-request'
import userActionRequest from './methods/game-table/user-action-request'
import runItTwiceRequest from './methods/game-table/run-it-twice-request'
import playerNotesRequest from './methods/game-table/player-notes-request'
import straddleRequest from './methods/game-table/straddle-request'
import advancePlayerActionRequest from './methods/game-table/advance-player-action-request'
import joinGameRequestAfterSitOut from './methods/game-table/join-game-request-after-sitout'
import quitTableRequest from './methods/game-table/quit-table-request'
import lobbyDummyRequest from './methods/game-table/lobby-dummy-request'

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
import getLobbyDetails from './methods/game-table/get-lobby-details'
import joinZoomGameRequest from './methods/game-table/join-zoom-game-request'
import leaveZoomGameRequest from './methods/game-table/leave-zoom-game-request'
import  getRoomDetails from './methods/game-table/get-room-details'
import { Device } from '@utils'

export class SfsConnector {
  sfs= {}
  sessionId = null
  makeConnectionRequest = makeConnectionRequest
  loginRequest = loginRequest
  joinRoomRequest = joinRoomRequest
  reserveSeatRequest = reserveSeatRequest
  joinGameRequest = joinGameRequest
  leaveSeatRequest = leaveSeatRequest
  topUpLoadRequest = topUpLoadRequest
  topUpRequest = topUpRequest
  chatRequest = chatRequest
  smileyRequest = smileyRequest
  userProfitLossRequest = userProfitLossRequest
  userStatisticsRequest = userStatisticsRequest
  sitOutRequest = sitOutRequest
  waitingListRequest = waitingListRequest
  showCardsRequest = showCardsRequest
  autoPostBBRStateRequest = autoPostBBRStateRequest
  userActionRequest = userActionRequest
  runItTwiceRequest = runItTwiceRequest
  playerNotesRequest = playerNotesRequest
  straddleRequest = straddleRequest
  advancePlayerActionRequest = advancePlayerActionRequest
  joinGameRequestAfterSitOut = joinGameRequestAfterSitOut
  quitTableRequest = quitTableRequest
  lobbyDummyRequest = lobbyDummyRequest
  getLobbyDetails = getLobbyDetails
  joinZoomGameRequest = joinZoomGameRequest
  leaveZoomGameRequest = leaveZoomGameRequest
  getRoomDetails = getRoomDetails
  _onConnection = null
  _onConnectionLost = null
  _handleExtensionResponse = null
  _getSfs = null

  initSFS(address, onConnection?, onConnectionLost?, handleExtensionResponse?) {
    // this.sfs = await new SFS2X.SmartFox(serverConfig)
    this._onConnection = onConnection || this.getConnection
    this._onConnectionLost = onConnectionLost || this.onConnectionLost
    this._handleExtensionResponse = handleExtensionResponse || this.handleExtensionResponse
    this._getSfs = this.getSfs
    const config = {
      host: '3.7.76.141',
      port: address,
      zone: 'PokerGame',
      debug: true,
    }
    if (!this.sfs?.[address]) {
      // Create SmartFox client instance
      this.sfs[address] = new SFS2X.SmartFox(config)
      this.sfs["currentServerAddress"] = address

      // Add event listeners
      // Add event listeners
      this.sfs[address].addEventListener(SFS2X.SFSEvent.CONNECTION, this._onConnection, this)
      this.sfs[address].addEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this._onConnectionLost, this)
      // this.sfs[address].addEventListener(SFS2X.SFSEvent.LOGIN, onLogin, this);
      // this.sfs[address].addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, onLoginError, this);
      this.sfs[address].addEventListener(SFS2X.SFSEvent.PING_PONG, this.onPingPong, this)
      this.sfs[address].addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this._handleExtensionResponse, this)

      // Connect to SFS2X
      this.sfs[address].connect()
    }
  }

  getInstance(address) {
    if (!this.sfs) {
      this.initSFS(address)
    }
    return this.sfs
  }

  getSfs(){
    return this.sfs[this.sfs["currentServerAddress"]]
  }

  setSessionId(sessionId) {
    this.sessionId = sessionId
  }

  removeAllListeners() {
    const sfs = Object.keys(this.sfs)
    for (let i = 0; i < sfs.length; i++) {
      this.sfs[sfs[i]].removeEventListener(SFS2X.SFSEvent.CONNECTION, this._onConnection, this)
      this.sfs[sfs[i]].removeEventListener(SFS2X.SFSEvent.CONNECTION_LOST, this._onConnectionLost, this)
      this.sfs[sfs[i]].removeEventListener(SFS2X.SFSEvent.LOGIN, this.onLogin, this)
      this.sfs[sfs[i]].removeEventListener(SFS2X.SFSEvent.LOGIN_ERROR, this.onLoginError, this)
      this.sfs[sfs[i]].removeEventListener(SFS2X.SFSEvent.PING_PONG, this.onPingPong, this)
      this.sfs[sfs[i]].removeEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this._handleExtensionResponse, this)
      this.sfs[sfs[i]].enableLagMonitor(false)
    }
  }

  removeEventListeners(serverAddress, eventName, listenerName) {
    this.sfs[serverAddress].removeEventListener(eventName, listenerName)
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
      if (!Device.isAndroid) {
        this.loginRequest('user735', 'test123')
      } else {
        this.loginRequest('user789', 'test123')
      }
      console.info('Connected to SmartFoxServer 2X!')
    } else {
      console.info('Connection failed. Is the server running at all?')
    }
  }

  onLogin(evtParams: any) {
    console.info('Login successful!')
    this.getSfs().enableLagMonitor(true, 3)
    const sessionId = JSON.parse(evtParams.data._dataHolder.get('data').value).sessionId
    this.setSessionId(sessionId)
  }

  onPingPong() {
    this.getSfs().send(new SFS2X.ExtensionRequest('lobby.dummy', null))
    console.log('PING PONG')
  }

  onLoginError(evtParams: any) {
    console.info('Login failure: ' + evtParams.errorMessage)
  }

  onJoinSecondRoom(evtParams) {
    console.info('onJoinSecondRoom method called ', evtParams.room._name)
    const room = evtParams.room
    // eventObj.emit('roomData', room)
  }

  onRoomJoined(evtParams: any, serverAddress) {
    console.info('onRoomJoined called ', evtParams.room._name)
    // this.joinZoomGameRequest(20, this.sfs.lastJoinedRoom)
    this.removeEventListeners(serverAddress, SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined)
    this.removeEventListeners(serverAddress, SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError)
    // this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onJoinSecondRoom, this)
    // this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onJoinSecondRoomError, this)
    // this.sfs.send(new SFS2X.JoinRoomRequest('200Sec Turn Time 100001135'))
  }

  onRoomJoinError(evtParams: any) {
    console.info('join room failure!', evtParams.errorMessage)
  }

  parseResponse(eventName, params) {
    try {
      const parsedResult = JSON.parse(params.getUtfString('data'))
      console.info(eventName, parsedResult)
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

      case 'lobby.lobby_details':
        this.parseResponse('lobby.lobby_details', evtParams.params)
        break
    }
  }
}
