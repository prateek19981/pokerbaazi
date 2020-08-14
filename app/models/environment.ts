import { Api } from '../services/api'
import { LobbyConnector, LoginConnector } from '../services/connector-ws'

const ReactotronDev = __DEV__ && require('../services/reactotron').Reactotron

// const config = __DEV__ ? require('./../config/env.dev') : require('./../config/env.prod')

const config = require('./../config/env.prod')

export class Environment {
  reactotron: typeof ReactotronDev
  api: Api
  loginConnector: LoginConnector
  lobbyConnector: LobbyConnector

  constructor() {
    if (__DEV__) this.reactotron = new ReactotronDev()
    this.api = new Api(config)
    this.loginConnector = new LoginConnector(config)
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

  getLoginConnector() {
    if (!this.loginConnector) {
      this.loginConnector = new LoginConnector(config)
    }
    return this.loginConnector
  }

  async setup() {
    if (__DEV__) await this.reactotron.setup()
    await this.api.setup()
  }
}
