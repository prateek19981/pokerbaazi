import { Api } from '../services/api'
import { LobbyConnector, LoginConnector } from '../services/connector-old'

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

  getLoginConnector() {
    if (!this.lobbyConnector) {
      this.loginConnector = new LoginConnector(config)
    }
    return this.loginConnector
  }

  async setup() {
    if (__DEV__) await this.reactotron.setup()
    await this.api.setup()
    // await this.testLogin()
  }

  // async testLogin() {
  //   // const username = 'user303'
  //   // const password = 'test123'
  //
  //   const username = 'staspoker'
  //   const password = 'Test@1234'
  //   // const config = require('./../config/env.prod')
  //
  //   const auth = await this.api.login({ userName: username, password })
  //
  //   console.log('testLogin: ', config)
  //   console.log('authResult: ', auth)
  //
  //   if (auth.kind === 'ok') {
  //     console.log('authToken: ', auth.data.authToken)
  //     this.loginConnector.on('loginResponse', data => console.log('Logged in'))
  //     const data = await this.loginConnector.authenticate(username, password, auth.data.authToken)
  //     const lobbyConnector = new LobbyConnector(config, {
  //       SESSION_ID: data.sessionId,
  //       USER_ID: data.userId,
  //       USERNAME: data.username,
  //     })
  //     await lobbyConnector.getTableGroupList(2, 1)
  //     const tourneyConnector = lobbyConnector.getTourneyConnector(103329, 410567, 1, 1)
  //     // const tableConnector = lobbyConnector.getTableConnector(103329, 1, 1, 1)
  //     // console.log(tableConnector.getId())
  //     // tableConnector.init(tableConnector.getId())
  //     // console.log('authenticated: ', data)
  //   } else {
  //     console.error('Could not get authToken from REST: ', auth)
  //   }
  // }
}
