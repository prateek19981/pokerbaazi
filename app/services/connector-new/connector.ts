import * as SFS2X from 'sfs2x-api'
import {
  advancePlayerActionRequest,
  autoPostBBRStateRequest,
  chatRequest,
  // eventObj,
  joinGameRequest,
  joinGameRequestAfterSitOut,
  joinRoomRequest,
  leaveSeatRequest,
  lobbyDummyRequest,
  loginRequest,
  makeConnectionRequest,
  playerNotesRequest,
  quitTableRequest,
  reserveSeatRequest,
  runItTwiceRequest,
  // serverConfig,
  showCardsRequest,
  sitOutRequest,
  smileyRequest,
  straddleRequest,
  topUpLoadRequest,
  topUpRequest,
  userActionRequest,
  userProfitLossRequest,
  userStatisticsRequest,
  waitingListRequest,
} from './index'
import * as CONSTANTS from './methods/sfs-connector-methods'

export class SfsConnector {
  sfs: any = null
  makeConnectionRequest = makeConnectionRequest
  loginRequest = loginRequest
  joinRoomRequest = joinRoomRequest
  reserveSeatRequest = reserveSeatRequest
  joinGameRequest = joinGameRequest
  leaveSeatRequest = leaveSeatRequest
  topUpLoadRequest = topUpLoadRequest
  topUpRequest = topUpRequest
  chatRequest = chatRequest

  // onJoinSecondRoomError(error) {
  //   // console.log("onJoinSecondRoomError ", error)
  // }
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

  constructor() {
    this.initSFS()
  }

  async initSFS() {
    // this.sfs = await new SFS2X.SmartFox(serverConfig)
    this.sfs = await new SFS2X.SmartFox({})
    this.sfs.addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, this.handleExtensionResponse, this)
  }

  removeAllListeners() {
    this.sfs.removeAllListeners()
  }

  removeEventListeners(eventName, listenerName) {
    this.sfs.removeEventListener(eventName, listenerName)
  }

  onConnectionLost(evtParams) {
    const reason = evtParams.reason
    if (reason !== SFS2X.ClientDisconnectionReason.MANUAL) {
      if (reason === SFS2X.ClientDisconnectionReason.IDLE) {
        // console.log("A disconnection occurred due to inactivity")
      } else if (reason === SFS2X.ClientDisconnectionReason.KICK) {
        // console.log("You have been kicked by the moderator")
      } else if (reason === SFS2X.ClientDisconnectionReason.BAN) {
        // console.log("You have been banned by the moderator")
      } else {
        // console.log("A disconnection occurred due to unknown reason; please check the server log")
      }
    } else {
    }
  }

  getConnection(evtParams: any) {
    if (evtParams.success) {
      // console.log('Connected to SmartFoxServer 2X!')
    } else {
      // console.log('Connection failed. Is the server running at all?')
    }
  }

  onLogin(evtParams: any) {
    // console.log('Login successful!')
  }

  onLoginError(evtParams: any) {
    // console.log('Login failure: ' + evtParams.errorMessage)
  }

  onJoinSecondRoom(evtParams) {
    // console.log("onJoinSecondRoom method called ", evtParams.room._name)
    const room = evtParams.room
    // eventObj.emit('roomData', room)
  }

  onRoomJoined(evtParams: any) {
    // console.log('onRoomJoined called ', evtParams.room._name)
    this.removeEventListeners(SFS2X.SFSEvent.ROOM_JOIN, this.onRoomJoined)
    this.removeEventListeners(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onRoomJoinError)
    // this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN, this.onJoinSecondRoom, this)
    // this.sfs.addEventListener(SFS2X.SFSEvent.ROOM_JOIN_ERROR, this.onJoinSecondRoomError, this)
    // this.sfs.send(new SFS2X.JoinRoomRequest('200Sec Turn Time 100001135'))
  }

  onRoomJoinError(evtParams: any) {
    // console.log('join room failure!', evtParams.errorMessage)
  }

  parseResponse(eventName, params) {
    try {
      const parsedResult = JSON.parse(params.getUtfString('data'))
      // console.log(eventName, parsedResult)
      // eventObj.emit(eventName, [{ ...parsedResult }])
    } catch (error) {
      console.log('error in parseResponse method ', error)
    }
  }

  handleExtensionResponse(evtParams: any) {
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
        // console.log('lobby.request_status', evtParams.params)
        break

      case CONSTANTS.LOBBY_DUMMY_REQUEST:
        // console.log('Lobby request dummy')
        break

      default:
      // console.log('event cmd default', evtParams.cmd)
      // console.log('event params default', evtParams.params)
    }
  }
}
