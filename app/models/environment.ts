import {Api} from '../services/api'
import {LoginConnector} from '../services/connector-old'

const ReactotronDev = __DEV__ &&
  require('../services/reactotron').Reactotron

const config = __DEV__ ?
  require('./../config/env.dev') :
  require('./../config/env.prod')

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
    await this.testLogin()
  }

  async testLogin() {

    const username = 'user303', password = 'test123'
    // const username = 'SergeyPoker1', password = 'Test@1234'

    const auth = await this.api.login(username, password)
    console.log('Retrieved auth: ', auth)

    if (auth.kind === 'ok') {
      this.loginConnector.on('loginResponse', data => console.log('Logged in'))
      const data = await this.loginConnector.authenticate(username, password, auth.data.authToken)
      console.log('Retrieved data: ', data)
    } else {
      console.error('Could not retrieve authToken from REST: ', auth)
    }

  }

}
