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

interface SessionData {
  SESSION_ID: string
  USER_ID: number
  USERNAME: string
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
      const socket = SocketClient.connect(url, { ...SOCKET_PARAMS, ...params })
      socket.on('response', data => this.handleAutoResponse(data))
      socket.emitAsync = async (eventName, request, timeout = DEFAULT_RESPONSE_TIMEOUT) => {
        return new Promise((resolve, reject) => {
          const timer = setTimeout(
            () => reject(new Error(`Response timed out: ${timeout}`)),
            timeout,
          )
          socket.emit(eventName, request, (err, data) => {
            clearTimeout(timer)
            if (err) reject(err)
            else resolve(JSON.parse(data))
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
    if (json.classObj.actionPerformed) action += ':' + json.classObj.actionPerformed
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
    const params = { ...SOCKET_PARAMS, query: { cookie: 'authToken=' + authToken } } // TODO: Fix and make it work
    const url = `${config.OLD_LOBBY}/ws/mainLobby`
    return this.openSocket(url, params)
  }
}

export class LobbyConnector extends BaseConnector {
  // TODO: Import and inject LobbyConnector methods

  _session: SessionData

  getSocket(authToken): SocketClient {
    const config = this.getConfig()
    const params = { ...SOCKET_PARAMS, query: { cookie: 'authToken=' + authToken } } // TODO: Fix and make it work
    const url = `${config.OLD_LOBBY}/ws/mainLobby`
    return this.openSocket(url, params)
  }
}

export class TableConnector extends BaseConnector {
  // TODO: Import and inject TableConnector methods

  getSocket(roomId, tournamentId, serverId, lobbyId) {
    const config = this.getConfig()
    const params = { ...SOCKET_PARAMS, query: { cookie: 'authToken=' + this._session.SESSION_ID } } // TODO: Fix and make it work
    // const namespace = '/ws/' + lobbyId === '1' ? roomId : serverId + ':' + tournamentId + 'T' + roomId
    const url =
      config.OLD_TABLE +
      '/ws/' +
      (lobbyId === '1' ? roomId : `${serverId}:${tournamentId}T${roomId}`)
    return this.openSocket(url, params)
  }
}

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
