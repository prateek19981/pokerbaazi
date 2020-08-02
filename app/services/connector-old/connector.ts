import SocketClient from 'socket.io-client'
import EventEmitter from 'events'

import loginAuthenticate from './methods/login/login-authenticate'

const DEFAULT_RESPONSE_TIMEOUT = 5000

const SOCKET_PARAMS = {
  transports: ['websocket'],
  multiplex: false,
  reconnection: false,
  reconnectionAttempts: 5,
}

export interface ConnectorConfig {
  OLD_LOBBY: string
  OLD_TABLE: string
  OLD_TOURNEY_TABLE: string
}

abstract class BaseConnector extends EventEmitter.EventEmitter {

  _config: ConnectorConfig

  _socket: SocketClient

  modules: Array<any>

  constructor(config: ConnectorConfig) {
    super()
    this._config = config
  }

  getConfig(): ConnectorConfig {
    return this._config
  }

  openSocket(url, params): SocketClient {
    if (!this._socket) {
      const socket = SocketClient.connect(url, {...SOCKET_PARAMS, ...params})
      socket.emitAsync = async (eventName, request, timeout = DEFAULT_RESPONSE_TIMEOUT) => {
        return new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error(`Response timed out: ${timeout}`)), timeout)
          socket.emit(eventName, request, (err, data) => {
            clearTimeout(timer)
            if (err) reject(err)
            else resolve(data)
          })
        })
      }
      this._socket = socket
    }
    return this._socket
  }

  closeSocket() {
    const socket = this._socket
    this._socket = null
    return socket && socket.close()
  }

  handleAutoResponse(data) {
    const json = JSON.parse(data)
    let action = json.classObj.action
    if (json.classObj.actionPerformed)
      action += ':' + json.classObj.actionPerformed
    for (const method of this.modules) {
      if (action === method.triggerAction) {
        for (const handler of method.responseHandlers) {
          this.emit(
            handler.mobxEventName,
            handler.processMethod && handler.processMethod(json.classObj),
          )
        }
        return true
      }
    }
    return false
  }

}

export class LoginConnector extends BaseConnector {

  authenticate = loginAuthenticate.requestMethod

  getSocket(authToken): SocketClient {
    const config = this.getConfig()
    const params = {query: {cookie: 'authToken=' + authToken}}
    const url = `${config.OLD_LOBBY}/ws/mainLobby`
    // return this.openSocket(`ws://localhost:3000/ws/mainLobby`, params)

    console.log('url: ', url)
    console.log('params: ', params)

    return this.openSocket(url, params)
  }

}

// import lobbyTableSimilarTables from './methods/lobby/lobby-similar-table'
// import lobbyAlreadyOpenTable from './methods/lobby/lobby-already-open-table'
// import lobbyTourneyJoinTable from './methods/lobby/lobby-join-tourney-table'
// import lobbyGetTableGrouping from './methods/lobby/lobby-get-table-grouping'
//
// import tourneyScheduleReg from './methods/tourney/tourney-schedule-reg'
// import tourneyDetails from './methods/tourney/tourney-details'
// import tourneyJoinNowTable from './methods/tourney/tourney-join-now-table'
// import tourneyObserveTable from './methods/tourney/tourney-observable-table'
// import tourneyLoyalty from './methods/tourney/tourney-loyalty'
// import tourneyLoyaltyTour from './methods/tourney/tourney-loyalty-tour'
// import tourneyInfo from './methods/tourney/tourney-info'
// import tourneyMessage from './methods/tourney/tourney-message'
// import tourneyStatus from './methods/tourney/tourney-status'
//
// import tableInit from './methods/table/table-init'
// import tableWaitingList from './methods/table/table-waiting-list'
// import tableChat from './methods/table/table-chat-message'
// import tableJoinGame from './methods/table/table-join-table'
// import tablePlayerNotes from './methods/table/table-player-notes'
// import tableReserveSeat from './methods/table/table-reserved'
// import tableSitOut from './methods/table/table-sit-out'
// import tableSmiley from './methods/table/table-smiley'
// import tableLeaveSeat from './methods/table/table-leave-seat'
// import tableTopUp from './methods/table/table-top-up'
// import tableAutoPostBBRState from './methods/table/table-wait-bb-state'
// import tableCall from './methods/table/table-call'
// import tableRaise from './methods/table/table-raise'
// import tableCheck from './methods/table/table-check'
// import tableFold from './methods/table/table-fold'
// import tableReset from './methods/table/table-reset'
// import tableRound from './methods/table/table-round'
// import tableRoundStop from './methods/table/table-round-stop'
// import tableSpectator from './methods/table/table-spectator'
// import tableStartGame from './methods/table/table-start-game'
// import tableStateChange from './methods/table/table-state-change'
// import tableTimeRemain from './methods/table/table-time-remain'
// import tableUserAction from './methods/table/table-user-action'
// import tableShowCard from './methods/table/table-show-card'
// import tableAdvancePlayerAction from './methods/table/table-advanced-action'
// import tableRunItTwice from './methods/table/table-run-it-twice'
// import tableStraddle from './methods/table/table-straddle'
// import tableAutoRebuyTarget from './methods/table/table-auto-re-buy-target'
// import tableUserStatistics from './methods/table/table-user-statistic'
// import tableAddOn from './methods/table/table-add-on'
// import tableRebuy from './methods/table/table-rebuy'
// import tableBBTarget from './methods/table/table-bb-target'
// import tableAddOnLoad from './methods/table/table-add-on-load'
// import tableAutoAddOnTarget from './methods/table/table-auto-add-on-target'
// import tableRebuyButton from './methods/table/table-rebuy-button'
// import tableBurstPopUp from './methods/table/table-burst-pop-up'
// import tableHandHistory from './methods/table/table-hand-history'
// import tableQuit from './methods/table/table-quit'
// import tableTopUpLoad from './methods/table/table-top-up-load'
// import tableUserProfitLoss from './methods/table/table-view-profit-loss'
// import tableUserBackAction from './methods/table/table-user-back'
// import tableWinner from './methods/table/table-winner'
// import tableFlipCard from './methods/table/table-flip-card'
// import tableReservedTimer from './methods/table/table-reserved-timer'

// export class LobbyConnector extends BaseConnector {
//
//   modules = [
//     getTableGrouping
//   ]
//
//   session: any = null
//
//   constructor() {
//     super()
//   }
//
//   getAvatar = getAvatar.requestMethod
//   getBalance = getBalance.requestMethod
//
//   logout = logout.requestMethod
//   getLobbyCashGamesList = getLobbyCashGamesList.requestMethod
//   cashGameTableList = cashGameTableList.requestMethod
//   changeGameSettings = changeGameSettings.requestMethod
//   registeredTourneyDetails = registeredTourneyDetails.requestMethod
//
//   getSocket() {
//     const params = {...socketParams, query: {cookie: 'authToken=' + this.session.sessionId}}
//     const url = `${config.qaLobbyServerConfig.ws}://${config.qaLobbyServerConfig.host}:${config.qaLobbyServerConfig.port}/ws/mainLobby`
//     this.socket = this.openSocket(url, params)
//     this.socket.on('response', data => this.handleAutoResponse(data))
//     return this.lobbySocket
//   }
//
// }
//
// export class TableConnector extends BaseConnector {
//
//   connector: LobbyConnector
//
//   modules = [
//     tableWaitingList,
//     tableChat,
//     tableJoinGame,
//     tablePlayerNotes,
//     tableReserveSeat,
//     tableSitOut,
//     tableSmiley,
//     tableLeaveSeat,
//     tableTopUp,
//     tableAutoPostBBRState,
//     tableCall,
//     tableRaise,
//     tableCheck,
//     tableFold,
//     tableReset,
//     tableRound,
//     tableRoundStop,
//     tableSpectator,
//     tableStartGame,
//     tableStateChange,
//     tableTimeRemain,
//     tableWinner,
//     tableSitOut,
//     tableUserBackAction,
//     tableFlipCard,
//     tableReservedTimer,
//   ]
//
//   tableInit = tableInit.requestMethod
//   tableFold = tableFold.requestMethod
//   tableCall = tableCall.requestMethod
//   tableCheck = tableCheck.requestMethod
//   tableRaise = tableRaise.requestMethod
//   tableWaitingList = tableWaitingList.requestMethod
//   tableChat = tableChat.requestMethod
//   tableJoinGame = tableJoinGame.requestMethod
//   tablePlayerNotes = tablePlayerNotes.requestMethod
//   tableReserveSeat = tableReserveSeat.requestMethod
//   tableSitOut = tableSitOut.requestMethod
//   tableSmiley = tableSmiley.requestMethod
//   tableLeaveSeat = tableLeaveSeat.requestMethod
//   tableTopUp = tableTopUp.requestMethod
//   tableAutoPostBBRState = tableAutoPostBBRState.requestMethod
//   tableQuitTable = tableQuit.requestMethod
//   tableUserProfitLoss = tableUserProfitLoss.requestMethod
//   tableTopUpLoad = tableTopUpLoad.requestMethod
//   tableUserAction = tableUserAction.requestMethod
//   tableShowCard = tableShowCard.requestMethod
//   tableAdvancePlayerAction = tableAdvancePlayerAction.requestMethod
//   tableStraddle = tableStraddle.requestMethod
//   tableRunItTwice = tableRunItTwice.requestMethod
//   tableAutoRebuyTarget = tableAutoRebuyTarget.requestMethod
//   tableUserStatistics = tableUserStatistics.requestMethod
//   tableAddOn = tableAddOn.requestMethod
//   tableRebuy = tableRebuy.requestMethod
//   tableBBTarget = tableBBTarget.requestMethod
//   tableAddOnLoad = tableAddOnLoad.requestMethod
//   tableAutoAddOnTarget = tableAutoAddOnTarget.requestMethod
//   tableRebuyButton = tableRebuyButton.requestMethod
//   tableBurstPopUp = tableBurstPopUp.requestMethod
//   tableHandHistory = tableHandHistory.requestMethod
//   tableSimilarTables = tableSimilarTables.requestMethods
//
//   constructor(connector: LobbyConnector) {
//     super()
//     this.connector = connector
//   }
//
//   getGameSocket(roomId, tournamentId, serverId, lobbyId) {
//     const params = {...socketParams, query: {cookie: 'authToken=' + this.connector.session.sessionId}}
//     const namespace = () => '/ws/' + lobbyId === '1' ? roomId : serverId + ':' + tournamentId + 'T' + roomId;
//     const connectionUrl = config.qaCashGamesServerConfig.ws + '://' +
//       config.qaCashGamesServerConfig.server + ':' +
//       config.qaCashGamesServerConfig.port + namespace()
//     const socket = this.openSocket(connectionUrl, params)
//     socket.on('response', data => this.connector.autoResponseHandler(data))
//     return socket
//   }
// }
//
// export class TourneyConnector extends BaseConnector {
//
//   connector: LobbyConnector
//
//   socket: SocketClient
//
//   id: string
//
//   tourneyModules = [
//     tourneyLoyalty,
//     tourneyLoyaltyTour,
//     tourneyInfo,
//     tourneyMessage,
//     tourneyStatus,
//   ]
//
//   scheduleTourney = tourneyScheduleReg.requestMethod
//   tourneyDetails = tourneyDetails.requestMethod
//   alreadyOpenTable = alreadyOpenTable.requestMethod
//   tourneyJoinNowTable = tourneyJoinNowTable.requestMethod
//   tourneyObserveTable = tourneyObserveTable.requestMethod
//   tourneyJoinTable = tourneyJoinTable.requestMethod
//
//   constructor(connector: LobbyConnector, roomId, tournamentId, serverId, hostPostfix) {
//     super()
//     this.connector = connector
//     this.socket = this.openSocket(roomId, tournamentId, serverId, hostPostfix)
//     this.id = roomId + '-' + tournamentId + '-' + serverId + '-' + hostPostfix
//   }
//
//   getId() {
//     return this.id
//   }
//
//   getSocket(roomId, tournamentId, serverId, hostPostfix) {
//     const namespace = '/ws/' + serverId + ':' + tournamentId + 'TD'
//     const params = {...socketParams, query: {cookie: 'authToken=' + this.connector.session.sessionId}}
//     const tourneyConfig = config.getTourneyServerConfig(hostPostfix)
//     const url = `${tourneyConfig.ws}://${tourneyConfig.host}:${tourneyConfig.port}${namespace}`
//     const socket = this.openSocket(url, params)
//     socket.on('response', data => this.connector.autoResponseHandler(data, this.tourneyModules))
//     return socket
//   }
//
// }
