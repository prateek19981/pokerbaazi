import { LoginApi } from '../services/login-api'
import { LobbyConnector, LoginConnector, TableConnector, TourneyConnector } from '../services/connector-ws'
import { config } from '@config'

const ReactotronDev = __DEV__ && require('../services/reactotron').Reactotron

export class Environment {

  reactotron: typeof ReactotronDev
  loginApi: LoginApi
  loginConnector: LoginConnector
  lobbyConnector: LobbyConnector
  tourneyConnector: TourneyConnector

  constructor() {
    if (__DEV__)
      this.reactotron = new ReactotronDev()
    this.loginApi = new LoginApi(config)
  }

  getLoginConnector(authToken) {
    if (!this.loginConnector && authToken) {
      this.loginConnector = new LoginConnector(config, authToken)
    }
    return this.loginConnector
  }

  getLobbyConnector(sessionData) {
    if (!this.lobbyConnector && sessionData.SESSION_ID) {
      this.lobbyConnector = new LobbyConnector(config, sessionData)
    } else if (this.lobbyConnector && sessionData.SESSION_ID && sessionData.SESSION_ID !== this.lobbyConnector.getSession().SESSION_ID) {
      this.lobbyConnector.destroy()
      this.lobbyConnector = new LobbyConnector(config, sessionData)
    }
    return this.lobbyConnector
  }

  getTableConnector(gameType, roomId, gameId, tourneyId, lobbyId, serverId, serverUrl) {
    // Note that we're not storing tabel connector instances here, since this
    // would require to maintain a map of [tableId -> connectorInstance].
    return new TableConnector(
      config,
      this.lobbyConnector,
      gameType,
      roomId,
      gameId,
      tourneyId,
      lobbyId,
      serverId,
      serverUrl,
    )
  }

  getTourneyConnector(tourneyId, serverId, serverUrl) {
    if (!this.tourneyConnector && tourneyId && serverId && serverUrl) {
      this.tourneyConnector = new TourneyConnector(
        config,
        this.lobbyConnector,
        tourneyId,
        serverId,
        serverUrl,
      )
    }
    return this.tourneyConnector
  }

  async setup() {
    if (__DEV__)
      await this.reactotron.setup()
    await this.loginApi.setup()
  }

}
