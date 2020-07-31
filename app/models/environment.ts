import {Api} from '../services/api'
import {Connector} from '../services/old-connector'

let ReactotronDev
if (__DEV__) {
  const {Reactotron} = require('../services/reactotron')
  ReactotronDev = Reactotron
}

/**
 * The environment is a place where services and shared dependencies between
 * models live.  They are made available to every model via dependency injection.
 */
export class Environment {
  /**
   * Reactotron is only available in dev.
   */
  reactotron: typeof ReactotronDev
  /**
   * Our api.
   */
  api: Api

  connector: Connector

  constructor() {
    // create each service
    if (__DEV__) {
      // dev-only services
      this.reactotron = new ReactotronDev()
    }
    this.connector = new Connector()
    this.api = new Api()

    this.connector.on('loginResponse', data => {
      console.log('Logged in')
    });
  }

  async setup() {
    // allow each service to setup
    if (__DEV__) {
      await this.reactotron.setup()
    }
    await this.api.setup()

    // Temp login for testing/debug purposes
    await this.connector.loginRequest('sourav24', 'Test@123456')
  }
}
