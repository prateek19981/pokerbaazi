import {Api} from '../services/api'
import {LoginConnector} from '../services/connector-old'

const ReactotronDev = __DEV__ &&
  require('../services/reactotron').Reactotron

const username = 'user303', password = 'test123'
const config = __DEV__ ?
  require('./../config/env.dev') :
  require('./../config/env.prod')

// const username = 'SergeyPoker1', password = 'Test@1234'
// const config = require('./../config/env.prod')

export class Environment {

  reactotron: typeof ReactotronDev
  api: Api
  loginConnector: LoginConnector

  constructor() {
    if (__DEV__) this.reactotron = new ReactotronDev()
    this.api = new Api(config)
    this.loginConnector = new LoginConnector(config)
  }

  async setup() {
    if (__DEV__) await this.reactotron.setup()
    await this.api.setup()
    // await this.testLogin()
  }

  async testLogin() {

    console.log('testLogin: ', config)

    const auth = await this.api.login(username, password)
    if (auth.kind === 'ok') {
      console.log('authResult: ', auth)
      console.log('authToken: ', auth.data.authToken)
      this.loginConnector.on('loginResponse', data => console.log('Logged in'))
      const data = await this.loginConnector.authenticate(username, password, auth.data.authToken)
      console.log('Authenticated: ', data)
    } else {
      console.error('Could not get authToken from REST: ', auth)
    }

  }

}
