import { LoginApi } from '../services/login-api'
import { LobbyConnector, LoginConnector } from '../services/connector-ws'
import config from '@config'

const ReactotronDev = __DEV__ && require('../services/reactotron').Reactotron

export class Environment {
  reactotron: typeof ReactotronDev
  loginApi: LoginApi
  loginConnector: LoginConnector
  lobbyConnector: LobbyConnector

  constructor() {
    if (__DEV__) this.reactotron = new ReactotronDev()
    this.loginApi = new LoginApi(config)
  }

  getLoginConnector() {
    if (!this.loginConnector) {
      this.loginConnector = new LoginConnector(config)
    }
    return this.loginConnector
  }

  getLobbyConnector(sessionData) {
    if (sessionData.SESSION_ID) {
      if (!this.lobbyConnector) {
        this.lobbyConnector = new LobbyConnector(config, sessionData)
      }
    }
    return this.lobbyConnector
  }

  removeLobbyConnector() {
    this.lobbyConnector && (this.lobbyConnector = null)
  }

  async setup() {
    if (__DEV__) await this.reactotron.setup()
    await this.loginApi.setup()
  }
}
