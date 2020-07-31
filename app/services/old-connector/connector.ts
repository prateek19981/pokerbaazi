import SocketClient from 'socket.io-client'
import * as config from '../../config/old-server-config'
import EventEmitter from 'events'
import loginRequest from './methods/lobby/login-request'
import logoutRequest from './methods/lobby/logout-request'
import getLobbyCashGamesList from './methods/lobby/fetch-table-grouping-request'
import getLobbyCashGamesTableList from './methods/lobby/fetch-table-list-request'
import getBalanceRequest from './methods/lobby/get-balance-request'
import cashGameGroupTableRequest from './methods/lobby/cash-game-group-table-request'
import changeGameSettings from './methods/lobby/game-settings-request'
import getCashGameTable from './methods/lobby/get-cash-game-table-request'
import refreshTableInfoRequest from './methods/lobby/refresh-table-info-request'
import similarTablesRequest from './methods/lobby/similar-table-request'
import tableUserRequest from './methods/lobby/table-user-request'
import tourneyJoinTable from './methods/lobby/tourney-join-table-request'
import getAvatarRequest from './methods/lobby/get-avatar-request'
import initRequest from './methods/game-table/init-request'
import waitingListRequest from './methods/game-table/waiting-list-request'
import chatRequest from './methods/game-table/chat-message-request'
import joinGameRequest from './methods/game-table/join-table-request'
import playerNotesRequest from './methods/game-table/player-notes-request'
import reserveSeatRequest from './methods/game-table/reserved-request'
import sitOutRequest from './methods/game-table/sit-out-request'
import smileyRequest from './methods/game-table/smiley-request'
import leaveSeatRequest from './methods/game-table/stand-request'
import topUpRequest from './methods/game-table/top-up-request'
import autoPostBBRStateRequest from './methods/game-table/wait-bb-state-request'
import callRequest from './methods/game-table/call-request'
import raiseRequest from './methods/game-table/raise-request'
import checkRequest from './methods/game-table/check-request'
import foldRequest from './methods/game-table/fold-request'
import resetResponse from './methods/game-table/reset-response'
import roundResponse from './methods/game-table/round-response'
import roundStopResponse from './methods/game-table/round-stop-response'
import spectatorResponse from './methods/game-table/spectator-response'
import startGameResponse from './methods/game-table/start-game-response'
import stateChangeResponse from './methods/game-table/state-change-response'
import timeRemainResponse from './methods/game-table/time-remain-response'
import userActionRequest from './methods/game-table/user-action-request'
import showCardRequest from './methods/game-table/show-card-request'
import advancePlayerActionRequest from './methods/game-table/advanced-action-request'
import runItTwiceRequest from './methods/game-table/run-it-twice-request'
import straddleRequest from './methods/game-table/straddle-request'
import autoRebuyTargetRequest from './methods/game-table/auto-re-buy-target-request'
import userStatisticsRequest from './methods/game-table/user-statistic-request'
import addOnRequest from './methods/game-table/add-on-request'
import rebuyRequest from './methods/game-table/rebuy-request'
import BBTargetRequest from './methods/game-table/bb-target-request'
import addOnLoadRequest from './methods/game-table/add-on-load-request'
import autoAddOnTargetRequest from './methods/game-table/auto-add-on-target-request'
import rebuyButtonRequest from './methods/game-table/rebuy-button-request'
import burstPopUpRequest from './methods/game-table/burst-pop-up-request'
import handHistoryRequest from './methods/game-table/hand-history-request'
import quitTableRequest from './methods/game-table/quit-table-request'
import topUpLoadRequest from './methods/game-table/top-up-load-request'
import userProfitLossRequest from './methods/game-table/view-profit-loss-request'
import sitOutResponse from './methods/game-table/sit-out-response'
import userBackActionResponse from './methods/game-table/user-back-response'
import winnerResponse from './methods/game-table/winner-response'
import flipCardResponse from './methods/game-table/flip-card-response'
import reservedTimerResponse from './methods/game-table/reserved-timer-response'
import fetchGameTableRequest from './methods/tourneys/fetch-game-table-request'
import scheduleTourneyRequest from './methods/tourneys/schedule-tourneys-reg-request'
import tourneyDetailsRequest from './methods/tourneys/tourneys-details-request'
import tourneyJoinNowTableRequest from './methods/tourneys/tourneys-join-now-table-request'
import tourneyObserveTableRequest from './methods/tourneys/tourneys-observable-table-request'

const modules = [
  waitingListRequest,
  chatRequest,
  joinGameRequest,
  playerNotesRequest,
  reserveSeatRequest,
  sitOutRequest,
  smileyRequest,
  leaveSeatRequest,
  topUpRequest,
  autoPostBBRStateRequest,
  callRequest,
  raiseRequest,
  checkRequest,
  foldRequest,
  resetResponse,
  roundResponse,
  roundStopResponse,
  spectatorResponse,
  startGameResponse,
  stateChangeResponse,
  timeRemainResponse,
  winnerResponse,
  sitOutResponse,
  userBackActionResponse,
  flipCardResponse,
  reservedTimerResponse,
]

const promisifySocket = function (socket) {
  socket.emitAsync = async function (eventName, request) {
    return new Promise((resolve, reject) => {
      socket.emit(eventName, request, (err, data) => {
        if (err) reject(err)
        const args = Array.from(arguments)
        return args[0] ? reject(new Error(args[0])) : resolve(...args)
      })
    })
  }
  return socket
}

export let self

export class Connector extends EventEmitter.EventEmitter {

  session: any = null

  loginSocket: SocketClient

  lobbySocket: SocketClient

  tourneys
  cashGames

  constructor() {
    super()
    self = this
  }

  // Lobby and tourney requests
  logoutRequest = logoutRequest.requestMethod
  getAvatarRequest = getAvatarRequest.requestMethod
  getBalanceRequest = getBalanceRequest.requestMethod
  loginRequest = loginRequest.requestMethod
  // Lobby?
  refreshTableInfoRequest = refreshTableInfoRequest.requestMethod // TODO: Understand what this is
  fetchGameTableRequest = fetchGameTableRequest.requestMethod

  getLobbyCashGamesList = getLobbyCashGamesList.requestMethod
  getLobbyCashGamesTableList = getLobbyCashGamesTableList.requestMethod
  cashGameGroupTableRequest = cashGameGroupTableRequest.requestMethod
  changeGameSettings = changeGameSettings.requestMethod
  getCashGameTable = getCashGameTable.requestMethod
  // Tourney request
  scheduleTourneyRequest = scheduleTourneyRequest.requestMethod
  tourneyDetailsRequest = tourneyDetailsRequest.requestMethod
  tableUserRequest = tableUserRequest.requestMethod
  tourneyJoinNowTableRequest = tourneyJoinNowTableRequest.requestMethod
  tourneyObserveTableRequest = tourneyObserveTableRequest.requestMethod

  getLoginSocket() {
    if (!this.loginSocket) {
      const params = {...config.socketParams, query: {cookie: 'authToken=' + this.session.sessionId}}
      const url = `${config.lobbyServerConfig.ws}://${config.lobbyServerConfig.server}:${config.lobbyServerConfig.port}/ws/mainLobby`
      this.loginSocket = promisifySocket(SocketClient.connect(url, params))
    }
    return this.loginSocket
  }

  getLobbySocket() {
    if (!this.lobbySocket) {
      const params = {...config.socketParams, query: {cookie: 'authToken=' + this.session.sessionId}}
      const url = `${config.lobbyServerConfig.ws}://${config.lobbyServerConfig.server}:${config.lobbyServerConfig.port}/ws/mainLobby`
      this.lobbySocket = promisifySocket(SocketClient.connect(url, params))
    }
    return this.lobbySocket
  }

  tourneyJoinTable = tourneyJoinTable.requestMethod


}

export class TableConnector extends EventEmitter.EventEmitter {

  connector: Connector

  socket: SocketClient
  // Game table requests
  initRequest = initRequest.requestMethod
  foldRequest = foldRequest.requestMethod
  callRequest = callRequest.requestMethod
  checkRequest = checkRequest.requestMethod
  raiseRequest = raiseRequest.requestMethod
  waitingListRequest = waitingListRequest.requestMethod
  chatRequest = chatRequest.requestMethod
  joinGameRequest = joinGameRequest.requestMethod
  playerNotesRequest = playerNotesRequest.requestMethod
  reserveSeatRequest = reserveSeatRequest.requestMethod
  sitOutRequest = sitOutRequest.requestMethod
  smileyRequest = smileyRequest.requestMethod
  leaveSeatRequest = leaveSeatRequest.requestMethod
  topUpRequest = topUpRequest.requestMethod
  autoPostBBRStateRequest = autoPostBBRStateRequest.requestMethod
  quitTableRequest = quitTableRequest.requestMethod
  userProfitLossRequest = userProfitLossRequest.requestMethod
  topUpLoadRequest = topUpLoadRequest.requestMethod
  userActionRequest = userActionRequest.requestMethod
  showCardRequest = showCardRequest.requestMethod
  advancePlayerActionRequest = advancePlayerActionRequest.requestMethod
  straddleRequest = straddleRequest.requestMethod
  runItTwiceRequest = runItTwiceRequest.requestMethod
  autoRebuyTargetRequest = autoRebuyTargetRequest.requestMethod
  userStatisticsRequest = userStatisticsRequest.requestMethod
  addOnRequest = addOnRequest.requestMethod
  rebuyRequest = rebuyRequest.requestMethod
  BBTargetRequest = BBTargetRequest.requestMethod
  addOnLoadRequest = addOnLoadRequest.requestMethod
  autoAddOnTargetRequest = autoAddOnTargetRequest.requestMethod
  rebuyButtonRequest = rebuyButtonRequest.requestMethod
  burstPopUpRequest = burstPopUpRequest.requestMethod
  handHistoryRequest = handHistoryRequest.requestMethod
  similarTablesRequest = similarTablesRequest.requestMethod

  constructor(connector: Connector) {
    super()
    this.connector = connector
  }

  async getGameSocket(roomId, tournamentId, serverId) {

    const params = {
      ...config.socketParams,
      query: {cookie: 'authToken=' + this.connector.session.sessionId},
    }

    const lobbyId = '1'
    const namespace = () => {
      if (lobbyId === '1') {
        return '/ws/' + roomId
      } else {
        return '/ws/' + serverId + ':' + tournamentId + 'T' + roomId
      }
    }
    const connectionUrl = config.cashGamesServerConfig.ws + '://' +
      config.cashGamesServerConfig.server + ':' +
      config.cashGamesServerConfig.port +
      namespace()

    const socket = await promisifySocket(SocketClient.connect(connectionUrl, params))
    const event = new EventEmitter.EventEmitter()

    socket.on('response', data => {
      const inputJson = JSON.parse(data)
      let action = inputJson.classObj.action
      if (inputJson.classObj.actionPerformed) action += ':' + inputJson.classObj.actionPerformed
      for (const method of modules) {
        if (action === method.triggerAction) {
          // console.log(action, 'from connector')
          for (const handler of method.responseHandlers) {
            event.emit(
              handler.mobxEventName,
              handler.processMethod && handler.processMethod(inputJson.classObj),
            )
          }
          return
        }
      }
    })

    return {socket, event}
  }

}

export class TourneyConnector extends EventEmitter.EventEmitter {

  connector: Connector

  socket: SocketClient

  constructor(connector: Connector) {
    super()
    this.connector = connector
  }

  getSocket(roomId, tournamentId, serverId, id) {

    const lobbyId = '2'

    const namespace = () => {
      if (lobbyId === '2') {
        return '/ws/' + serverId + ':/' + tournamentId + 'TD'
      } else {
        return '/ws/' + serverId + ':' + tournamentId + 'T' + roomId
      }
    }

    const params = {...config.socketParams, query: {cookie: 'authToken=' + this.connector.session.sessionId}}
    const tourneyConfig = config.getTourneyServerConfig(id)
    const url = `${tourneyConfig.ws}://${tourneyConfig.server}:${tourneyConfig.port}${namespace()}`
    const socket = promisifySocket(SocketClient.connect(url, params))

    return this.socket = socket
  }

  leaveTable() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket.close()
    }
  }

}
