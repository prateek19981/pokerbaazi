import SocketClient from 'socket.io-client'
import * as config from '../../config/old-server-config'
import EventEmitter from 'events'
import loginRequest from './methods/lobby/login-request'
import logoutRequest from './methods/lobby/logout-request'
import getLobbyCashGamesList from './methods/lobby/fetch-table-grouping-request'
import getBalanceRequest from './methods/lobby/get-user-balance-request'
import cashGameTableListRequest from './methods/lobby/cash-game-table-list-request'
import changeGameSettings from './methods/lobby/game-settings-request'
import tableSimilarTablesRequest from './methods/lobby/similar-table-request'
import alreadyOpenTableRequest from './methods/lobby/already-open-table-request'
import tourneyJoinTable from './methods/lobby/tourney-join-table-request'
import getAvatarRequest from './methods/lobby/avatar-request'
import refreshTableInfoResponse from './methods/lobby/refresh-tables-info-response'
import registeredTourneyDetailsRequest from './methods/lobby/registered-tourney-details-request'
import tableInitRequest from './methods/game-table/table-init-request'
import tableWaitingListRequest from './methods/game-table/table-waiting-list-request'
import tableChatRequest from './methods/game-table/table-chat-message-request'
import tableJoinGameRequest from './methods/game-table/table-join-table-request'
import tablePlayerNotesRequest from './methods/game-table/table-player-notes-request'
import tableReserveSeatRequest from './methods/game-table/table-reserved-request'
import tableSitOutRequest from './methods/game-table/table-sit-out-request'
import tableSmileyRequest from './methods/game-table/table-smiley-request'
import tableLeaveSeatRequest from './methods/game-table/table-leave-seat-request'
import tableTopUpRequest from './methods/game-table/table-top-up-request'
import tableAutoPostBBRStateRequest from './methods/game-table/table-wait-bb-state-request'
import tableCallRequest from './methods/game-table/table-call-request'
import tableRaiseRequest from './methods/game-table/table-raise-request'
import tableCheckRequest from './methods/game-table/table-check-request'
import tableFoldRequest from './methods/game-table/table-fold-request'
import tableResetResponse from './methods/game-table/table-reset-response'
import tableRoundResponse from './methods/game-table/table-round-response'
import tableRoundStopResponse from './methods/game-table/table-round-stop-response'
import tableSpectatorResponse from './methods/game-table/table-spectator-response'
import tableStartGameResponse from './methods/game-table/table-start-game-response'
import tableStateChangeResponse from './methods/game-table/table-state-change-response'
import tableTimeRemainResponse from './methods/game-table/table-time-remain-response'
import tableUserActionRequest from './methods/game-table/table-user-action-request'
import tableShowCardRequest from './methods/game-table/table-show-card-request'
import tableAdvancePlayerActionRequest from './methods/game-table/table-advanced-action-request'
import tableRunItTwiceRequest from './methods/game-table/table-run-it-twice-request'
import tableStraddleRequest from './methods/game-table/table-straddle-request'
import tableAutoRebuyTargetRequest from './methods/game-table/table-auto-re-buy-target-request'
import tableUserStatisticsRequest from './methods/game-table/table-user-statistic-request'
import tableAddOnRequest from './methods/game-table/table-add-on-request'
import tableRebuyRequest from './methods/game-table/table-rebuy-request'
import tableBBTargetRequest from './methods/game-table/table-bb-target-request'
import tableAddOnLoadRequest from './methods/game-table/table-add-on-load-request'
import tableAutoAddOnTargetRequest from './methods/game-table/table-auto-add-on-target-request'
import tableRebuyButtonRequest from './methods/game-table/table-rebuy-button-request'
import tableBurstPopUpRequest from './methods/game-table/table-burst-pop-up-request'
import tableHandHistoryRequest from './methods/game-table/table-hand-history-request'
import tableQuitTableRequest from './methods/game-table/quit-table-request'
import tableTopUpLoadRequest from './methods/game-table/table-top-up-load-request'
import tableUserProfitLossRequest from './methods/game-table/table-view-profit-loss-request'
import tableSitOutResponse from './methods/game-table/table-sit-out-response'
import tableUserBackActionResponse from './methods/game-table/table-user-back-response'
import tableWinnerResponse from './methods/game-table/table-winner-response'
import tableFlipCardResponse from './methods/game-table/table-flip-card-response'
import tableReservedTimerResponse from './methods/game-table/table-reserved-timer-response'
import scheduleTourneyRequest from './methods/tourneys/schedule-tourneys-reg-request'
import tourneyDetailsRequest from './methods/tourneys/tourneys-details-request'
import tourneyJoinNowTableRequest from './methods/tourneys/tourneys-join-now-table-request'
import tourneyObserveTableRequest from './methods/tourneys/tourneys-observable-table-request'
import kenisisRakeAndLoyalty from './methods/tourneys/kenisis-rake-and-loyalty-response'
import tourneyKenisisRakeAndLoyalty from './methods/tourneys/tourney-kenisis-rake-and-loyalty-response'
import tourneyInfoResponse from './methods/tourneys/tourney-info-response'
import tourneyMessageResponse from './methods/tourneys/tourney-message-response'
import tourneyStatusResponse from './methods/tourneys/tourney-status-response'

const tableModules = [
  tableWaitingListRequest,
  tableChatRequest,
  tableJoinGameRequest,
  tablePlayerNotesRequest,
  tableReserveSeatRequest,
  tableSitOutRequest,
  tableSmileyRequest,
  tableLeaveSeatRequest,
  tableTopUpRequest,
  tableAutoPostBBRStateRequest,
  tableCallRequest,
  tableRaiseRequest,
  tableCheckRequest,
  tableFoldRequest,
  tableResetResponse,
  tableRoundResponse,
  tableRoundStopResponse,
  tableSpectatorResponse,
  tableStartGameResponse,
  tableStateChangeResponse,
  tableTimeRemainResponse,
  tableWinnerResponse,
  tableSitOutResponse,
  tableUserBackActionResponse,
  tableFlipCardResponse,
  tableReservedTimerResponse,
]

const lobbyModules = [refreshTableInfoResponse]

const tourneyModules = [
  kenisisRakeAndLoyalty,
  tourneyKenisisRakeAndLoyalty,
  tourneyInfoResponse,
  tourneyMessageResponse,
  tourneyStatusResponse,
]

// Socket.prototype.emit = function (ev) {
//   if (events.hasOwnProperty(ev)) {
//     emit.apply(this, arguments);
//     return this;
//   }
//
//   var args = toArray(arguments);
//   var packet = {
//     type: (this.flags.binary !== undefined ? this.flags.binary : hasBin(args)) ? parser.BINARY_EVENT : parser.EVENT,
//     data: args
//   };
//
//   packet.options = {};
//   packet.options.compress = !this.flags || false !== this.flags.compress;
//
//   // event ack callback
//   if ('function' === typeof args[args.length - 1]) {
//     debug('emitting packet with ack id %d', this.ids);
//     this.acks[this.ids] = args.pop();
//     packet.id = this.ids++;
//   }
//
//   if (this.connected) {
//     this.packet(packet);
//   } else {
//     this.sendBuffer.push(packet);
//   }
//
//   this.flags = {};
//
//   return this;
// };
const promisifySocket = function (socket) {
  socket.emitAsync = async function (eventName, request) {
    return new Promise((resolve, reject) => {
      socket.emit(eventName, request, (err, data) => {
        console.log(err, data)
        if (err) {
          console.log(err)
          reject(err)
        }
        // const args = Array.from(arguments)
        resolve(data)
      })
    })
  }
  return socket
}

export class TableConnector extends EventEmitter.EventEmitter {
  connector: Connector

  socket: SocketClient
  // Game table requests
  tableInitRequest = tableInitRequest.requestMethod
  tableFoldRequest = tableFoldRequest.requestMethod
  tableCallRequest = tableCallRequest.requestMethod
  tableCheckRequest = tableCheckRequest.requestMethod
  tableRaiseRequest = tableRaiseRequest.requestMethod
  tableWaitingListRequest = tableWaitingListRequest.requestMethod
  tableChatRequest = tableChatRequest.requestMethod
  tableJoinGameRequest = tableJoinGameRequest.requestMethod
  tablePlayerNotesRequest = tablePlayerNotesRequest.requestMethod
  tableReserveSeatRequest = tableReserveSeatRequest.requestMethod
  tableSitOutRequest = tableSitOutRequest.requestMethod
  tableSmileyRequest = tableSmileyRequest.requestMethod
  tableLeaveSeatRequest = tableLeaveSeatRequest.requestMethod
  tableTopUpRequest = tableTopUpRequest.requestMethod
  tableAutoPostBBRStateRequest = tableAutoPostBBRStateRequest.requestMethod
  tableQuitTableRequest = tableQuitTableRequest.requestMethod
  tableUserProfitLossRequest = tableUserProfitLossRequest.requestMethod
  tableTopUpLoadRequest = tableTopUpLoadRequest.requestMethod
  tableUserActionRequest = tableUserActionRequest.requestMethod
  tableShowCardRequest = tableShowCardRequest.requestMethod
  tableAdvancePlayerActionRequest = tableAdvancePlayerActionRequest.requestMethod
  tableStraddleRequest = tableStraddleRequest.requestMethod
  tableRunItTwiceRequest = tableRunItTwiceRequest.requestMethod
  tableAutoRebuyTargetRequest = tableAutoRebuyTargetRequest.requestMethod
  tableUserStatisticsRequest = tableUserStatisticsRequest.requestMethod
  tableAddOnRequest = tableAddOnRequest.requestMethod
  tableRebuyRequest = tableRebuyRequest.requestMethod
  tableBBTargetRequest = tableBBTargetRequest.requestMethod
  tableAddOnLoadRequest = tableAddOnLoadRequest.requestMethod
  tableAutoAddOnTargetRequest = tableAutoAddOnTargetRequest.requestMethod
  tableRebuyButtonRequest = tableRebuyButtonRequest.requestMethod
  tableBurstPopUpRequest = tableBurstPopUpRequest.requestMethod
  tableHandHistoryRequest = tableHandHistoryRequest.requestMethod
  tableSimilarTablesRequest = tableSimilarTablesRequest.requestMethods

  constructor(connector: Connector) {
    super()
    this.connector = connector
  }

  async getGameSocket(roomId, tournamentId, serverId, lobbyId) {
    const params = {
      ...config.socketParams,
      query: { cookie: 'authToken=' + this.connector.session.sessionId },
    }

    const namespace = () => {
      if (lobbyId === '1') {
        return '/ws/' + roomId
      } else {
        return '/ws/' + serverId + ':' + tournamentId + 'T' + roomId
      }
    }
    const connectionUrl =
      config.qaCashGamesServerConfig.ws +
      '://' +
      config.qaCashGamesServerConfig.server +
      ':' +
      config.qaCashGamesServerConfig.port +
      namespace()

    const socket = await promisifySocket(SocketClient.connect(connectionUrl, params))
    const event = new EventEmitter.EventEmitter()

    socket.on('response', data => this.connector.autoResponseHandler(data, lobbyModules))

    return { socket, event }
  }
}

export class TourneyConnector extends EventEmitter.EventEmitter {
  connector: Connector

  socket: SocketClient
  scheduleTourneyRequest = scheduleTourneyRequest.requestMethod
  tourneyDetailsRequest = tourneyDetailsRequest.requestMethod
  alreadyOpenTableRequest = alreadyOpenTableRequest.requestMethod
  tourneyJoinNowTableRequest = tourneyJoinNowTableRequest.requestMethod
  tourneyObserveTableRequest = tourneyObserveTableRequest.requestMethod
  tourneyJoinTable = tourneyJoinTable.requestMethod

  constructor(connector: Connector) {
    super()
    this.connector = connector
  }

  // Didn't get better name
  disconnectSocket() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket.close()
    }
  }

  getSocket(roomId, tournamentId, serverId, id) {
    const namespace = '/ws/' + serverId + ':' + tournamentId + 'TD'

    const params = {
      ...config.socketParams,
      query: { cookie: 'authToken=' + this.connector.session.sessionId },
    }
    const tourneyConfig = config.getTourneyServerConfig(id)
    const url = `${tourneyConfig.ws}://${tourneyConfig.server}:${tourneyConfig.port}${namespace}`
    const socket = promisifySocket(SocketClient.connect(url, params))
    socket.on('response', data => this.connector.autoResponseHandler(data, tourneyModules))

    return (this.socket = socket)
  }
}

export class Connector extends EventEmitter.EventEmitter {
  session: any = null

  loginSocket: SocketClient

  lobbySocket: SocketClient

  table: TableConnector

  tourneys: TourneyConnector

  cashGames
  getAvatarRequest = getAvatarRequest.requestMethod
  getBalanceRequest = getBalanceRequest.requestMethod
  logoutRequest = logoutRequest.requestMethod
  loginRequest = loginRequest.requestMethod
  getLobbyCashGamesList = getLobbyCashGamesList.requestMethod
  cashGameTableListRequest = cashGameTableListRequest.requestMethod
  changeGameSettings = changeGameSettings.requestMethod
  registeredTourneyDetailsRequest = registeredTourneyDetailsRequest.requestMethod

  constructor() {
    super()
    // Discuss, should they be created here or in a separate method
    this.table = new TableConnector(this)
    this.tourneys = new TourneyConnector(this)
  }

  createTableInstance() {
    this.table = new TableConnector(this)
    return this.table
  }

  createTourneyInstance() {
    this.tourneys = new TourneyConnector(this)
    return this.tourneys
  }

  async getLoginSocket(sessionId) {
    const params = {
      ...config.socketParams,
      query: { cookie: 'authToken=' + sessionId },
    }
    const url = `${config.lobbyServerConfig.ws}://${config.lobbyServerConfig.server}:${config.lobbyServerConfig.port}/ws/mainLobby`
    this.loginSocket = promisifySocket(SocketClient.connect(url, params))
    return this.loginSocket
  }

  getLobbySocket() {
    const params = {
      ...config.socketParams,
      query: { cookie: 'authToken=' + this.session.sessionId },
    }
    const url = `${config.lobbyServerConfig.ws}://${config.lobbyServerConfig.server}:${config.lobbyServerConfig.port}/ws/mainLobby`
    this.lobbySocket = promisifySocket(SocketClient.connect(url, params))

    this.lobbySocket.on('response', data => this.autoResponseHandler(data, tableModules))
    return this.lobbySocket
  }

  autoResponseHandler(data, modules) {
    const inputJson = JSON.parse(data)
    let action = inputJson.classObj.action
    if (inputJson.classObj.actionPerformed) action += ':' + inputJson.classObj.actionPerformed
    for (const method of modules) {
      if (action === method.triggerAction) {
        for (const handler of method.responseHandlers) {
          this.emit(
            handler.mobxEventName,
            handler.processMethod && handler.processMethod(inputJson.classObj),
          )
        }
        return
      }
    }
  }
}
