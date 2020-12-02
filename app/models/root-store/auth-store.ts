import { Instance, types, flow } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { Storage, RootNavigation } from '@utils'
import { RootStore } from '@models'
import { AppState, AppStateStatus } from 'react-native'
import { config } from '@config'

import ApiService from '../../services/account-api/network/api-service'

interface InterfaceUserData {
  userId: string
  sessionId: string
  userName: string
  avatarNumber: number
  loyaltyLevelText: string
  realTotalBalance: number
}

const authProps = {
  isVerified: false,
  sessionId: types.maybeNull(types.string),
  userId: types.maybeNull(types.number),
  isLoggedIn: false,
  autoLogout: false,
  userNickname: '',
  userBalance: types.optional(types.maybeNull(types.number), 0),
  avatarId: 0,
  userLevel: 'Bronze',
}

const authViews = (self) => ({
  get avatarImage() {
    return 'avatar-' + (self.avatarId % 8)
  },
})

// An example of switching auth methods
// const authSessionActions = (self) => ({
//
//   login: flow(function*() {
//
//     if (config.AUTH_METHOD === 'new') {
//       // Your new code...
//     }
//
//     if (config.AUTH_METHOD === 'old') {
//       // Previous code
//     }
//
//   })
//
// })

const authSessionActions = (self) => ({

  login: flow(function*(username, password) {

    // Create REST client and consider dynamic config
    self.env.loginApi.setup()

    const loginRestApiResponse = yield self.env.loginApi.login(username, password)

    if (loginRestApiResponse.kind !== 'ok' || !loginRestApiResponse.data) {
      // If loginRestApiResponse is not a string, we should provide our own error message.
      if (typeof loginRestApiResponse === 'string') {
        return new Error(loginRestApiResponse)
      } else if (
        loginRestApiResponse.kind === 'cannot-connect' ||
        loginRestApiResponse.kind === 'timeout' ||
        loginRestApiResponse.kind === 'forbidden') { // VPN, Server forbidden
        return new Error('Could not connect')
      } else {
        return new Error('Wrong username or password')
      }
    }

    const { authToken, userId } = loginRestApiResponse.data
    self.env.getLoginConnector(authToken)
    yield self.env.loginConnector.connect()
    const loginSocketResponse = yield self.env.loginConnector.authenticate(username, password)
    self.env.loginConnector.disconnect()
    delete self.env.loginConnector

    if (!loginSocketResponse || !loginSocketResponse.sessionId) {
      return new Error('Login failed! Could not retrieve loginSocketResponse.sessionId.')
    }

    self.env.getLobbyConnector({
      SESSION_ID: loginSocketResponse.sessionId,
      USERNAME: username,
      USER_ID: userId,
    })

    try {

      // Suppress global error when disconnecting on iPhone/Expo setup.
      self.env.lobbyConnector.removeAllListeners('error')
      self.env.lobbyConnector.on('error', data => {})

      self.env.lobbyConnector.detachEventHandler()
      self.env.lobbyConnector.attachEventHandler((type, event) => event === 'lobby-auto-logout' && self.eject())

      // This is weird, but we're checking SessionID by trying to connect to a WebSocket.
      // What about using REST API for the same?
      yield self.env.lobbyConnector.connect()

    } catch (err) {

      self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
      delete self.env.lobbyConnector
      return err

    }

    yield self.saveCredentials(username, password)

    self.userNickname = loginSocketResponse.userName
    self.avatarId = Number(loginSocketResponse.avatarNumber)
    self.userLevel = loginSocketResponse.loyaltyLevelText
    self.userBalance = Number(loginSocketResponse.realTotalBalance)
    self.sessionId = loginSocketResponse.sessionId
    self.userId = userId
    self.isLoggedIn = true
    self.autoLogout = false
    self.isVerified = true

    ApiService.getInstance(self.userId) // Initialize ApiService

    return true

  }),

  check: flow(function*(force = false) {

    if (!self.isVerified || force) {

      self.isVerified = false

      if (self.sessionId && self.userId) {

        self.env.getLobbyConnector({
          SESSION_ID: self.sessionId,
          USERNAME: self.userNickname,
          USER_ID: self.userId,
        })

        try {

          // Suppress global error when disconnecting on iPhone/Expo setup.
          self.env.lobbyConnector.removeAllListeners('error')
          self.env.lobbyConnector.on('error', data => {})

          self.env.lobbyConnector.detachEventHandler()
          self.env.lobbyConnector.attachEventHandler(event => event === 'lobby-auto-logout' && self.eject())

          // This is weird, but we're checking SessionID by trying to connect to a WebSocket.
          // What about using REST API for the same?
          const connectError = () => self.eject()
          self.env.lobbyConnector.once('error', connectError)
          yield self.env.lobbyConnector.connect()
          self.env.lobbyConnector.off('error', connectError)

        } catch (err) {
          self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
          // delete self.env.lobbyConnector
          return false
        }

        self.isLoggedIn = true
        self.autoLogout = false
        self.isVerified = true

        ApiService.getInstance(self.userId) // Initialize ApiService

        return true

      }

      yield self.reset(true, false)

    }

    return false

  }),

  logout: flow(function*() {

    // Create REST client and consider dynamic config
    self.env.loginApi.setup()

    yield self.reset(true, false)
    const result = yield self.env.loginApi.logout('')
    yield self.env.lobbyConnector.logout()
    self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
    delete self.env.lobbyConnector

    return true

  }),

  eject: flow(function*() {

    yield self.reset(true, true)
    self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
    delete self.env.lobbyConnector

    return true

  }),

  // Reset session validity e.g. when app is minimized
  reset: flow(function*(force = false, autoLogout = false) {
    self.isVerified = false
    if (force) {
      self.sessionId = null
      self.userId = null
      self.isLoggedIn = false
      self.autoLogout = autoLogout
      self.isVerified = true
    }
  }),

})

const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'

const authUserDataActions = (self) => ({

  saveCredentials: async (username: string, password: string) => {
    const userCredentials = { username, password }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)) || []
    const credentialListToSave = [
      userCredentials,
      ...credentialListFromStorage.filter(item => item.username.toLowerCase() !== username.toLowerCase())
    ]
    await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, true)
  },

  getLastUsername: async (): Promise<string> => {
    const credentialListFromStorage = await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)
    return credentialListFromStorage && credentialListFromStorage[0] ? credentialListFromStorage[0].username : ''
  },

  getLastPassword: async (username: string): Promise<string> => {
    const credentialList = await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)
    const userCredentials = credentialList && credentialList.find(item => item.username.toLowerCase() === username.toLowerCase())
    return userCredentials ? userCredentials.password : ''
  }

})

export const AuthStoreModel = types
  .model('Auth')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(authProps)
  .views(authViews)
  .actions(authSessionActions)
  .actions(authUserDataActions)

export interface AuthStore extends Instance<typeof AuthStoreModel> {}
