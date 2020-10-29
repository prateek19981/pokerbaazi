import { Instance, types, flow, getEnv, getParent } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { Storage, RootNavigation } from '@utils'
import { RootStore } from '@models'
import { AppState, AppStateStatus } from 'react-native'

interface InterfaceUserData {
  userId: string
  sessionId: string
  userName: string
  avatarNumber: number
  loyaltyLevelText: string
  realTotalBalance: number
}

const authProps = {
  isSessionVerified: false,
  sessionId: '',
  userId: -1,
  isLoggedIn: false,
  autoLogout: false,
  userNickname: '',
  userBalance: types.optional(types.maybeNull(types.number), 0),
  avatarId: 0,
  userLevel: 'Bronze',
}

const authViews = self => ({
  get avatarImage() {
    return 'avatar-' + (self.avatarId % 8)
  },
  get lobbyConnector() {
    return self.env.getLobbyConnector({
      SESSION_ID: self.sessionId,
      USERNAME: self.userNickname,
      USER_ID: self.userId,
    })
  }
})

const authSessionActions = self => {

  const login = flow(function*(username, password) {

    const loginRestApiResponse = yield self.env.api.login(username, password)
    if (loginRestApiResponse.kind !== 'ok' || !loginRestApiResponse.data) {
      /**
       * If loginRestApiResponse is not a string that means its coming from api-problem
       * and problem doesn't contain any error meassge
       */
      const errorMessage = typeof loginRestApiResponse === 'string' ? loginRestApiResponse : 'Wrong username or password'
      throw new Error(errorMessage)
    }

    const { authToken, userId } = loginRestApiResponse.data
    yield self.env.loginConnector.getSocket(authToken)
    const loginSocketResponse = yield self.env.loginConnector.authenticate(username, password)
    if (!loginSocketResponse.sessionId) {
      throw new Error('Login failed! Could not retrieve loginSocketResponse.sessionId.')
    }

    const lobbyConnector = getEnv(self).getLobbyConnector({
      SESSION_ID: loginSocketResponse.sessionId,
      USERNAME: username,
      USER_ID: userId,
    })

    // IMPORTANT: Following line may throw an exception.
    // Check guest-login-password.tsx for respective try/catch.
    const lobbySocket = yield lobbyConnector.getSocket()

    if (!lobbyConnector.listenerCount('logout'))
      lobbyConnector.once('logout', () => self.eject())

    yield self.saveCredentials(username, password)

    self.sessionId = loginSocketResponse.sessionId
    self.userId = userId
    self.isLoggedIn = true
    self.autoLogout = false

    self.userNickname = loginSocketResponse.userName
    self.avatarId = Number(loginSocketResponse.avatarNumber)
    self.userLevel = loginSocketResponse.loyaltyLevelText
    self.userBalance = Number(loginSocketResponse.realTotalBalance)

    // This call is moved to the auto-load-poker-table componennt
    yield self.rootStore.PokerTables.getPlayerOpenTables()

    const openTableIds = self.rootStore.PokerTables.autoOpenTables
    if (openTableIds && openTableIds.length)
      RootNavigation.navigate('PokerTableMain', { openTableIds })

    return true

  })

  const check = flow(function*() {

    if (self.sessionId && self.userId) {

      const lobbyConnector = getEnv(self).getLobbyConnector({
        SESSION_ID: self.sessionId,
        USERNAME: self.userNickname,
        USER_ID: self.userId,
      })

      try {

        // This is weird, but we're checking SessionID by trying to connect to a WebSocket.
        // What about using REST API for the same?
        const lobbySocket = yield lobbyConnector.getSocket()

        if (!lobbyConnector.listenerCount('logout'))
          lobbyConnector.once('logout', () => self.eject())

        self.isLoggedIn = true
        self.autoLogout = false
        self.isSessionVerified = true

        // This call is moved to the auto-load-poker-table componennt
        yield self.rootStore.PokerTables.getPlayerOpenTables()

        const openTableIds = self.rootStore.PokerTables.autoOpenTables
        if (openTableIds && openTableIds.length)
          RootNavigation.navigate('PokerTableMain', { openTableIds })

      } catch (err) {

        lobbyConnector.closeSocket()

        getEnv(self).removeLobbyConnector()

        self.sessionId = ''
        self.userId = -1
        self.isLoggedIn = false
        self.autoLogout = false
        self.isSessionVerified = true
      }

    } else {
      self.isSessionVerified = true
    }
  })

  const logout = flow(function*() {

    self.sessionId = ''
    self.userId = -1
    self.isLoggedIn = false
    self.autoLogout = false
    self.isSessionVerified = true

    const result = yield self.env.api.logout('')

    yield self.env.lobbyConnector.logout()

    if (result.kind === 'ok') {
      yield self.rootStore.PokerTables.removeGameTables(true)
      getEnv(self).removeLobbyConnector()
    }

  })

  const eject = flow(function*() {

    self.sessionId = ''
    self.userId = -1
    self.isLoggedIn = false
    self.autoLogout = true

    yield self.rootStore.PokerTables.removeGameTables(false)
    getEnv(self).removeLobbyConnector()

  })

  // Reset session validity e.g. when app is minimized
  const reset = flow(function*() {
    self.isSessionVerified = false
  })

  return {
    login,
    check,
    logout,
    eject,
    reset,
  }
}

const authUserDataActions = self => {

  const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'

  const saveCredentials = async (username: string, password: string) => {
    const userCredentials = { username, password }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)) || []
    const credentialListToSave = [
      userCredentials,
      ...credentialListFromStorage.filter(item => item.username.toLowerCase() !== username.toLowerCase())
    ]
    await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, true)
  }

  const getLastUsername = async (): Promise<string> => {
    const credentialListFromStorage = await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)
    return credentialListFromStorage && credentialListFromStorage[0] ? credentialListFromStorage[0].username : ''
  }

  const getLastPassword = async (username: string): Promise<string> => {
    const credentialList = await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)
    const userCredentials = credentialList && credentialList.find(item => item.username.toLowerCase() === username.toLowerCase())
    return userCredentials ? userCredentials.password : ''
  }

  return {
    saveCredentials,
    getLastUsername,
    getLastPassword,
  }
}

export const AuthStoreModel = types
  .model('Auth')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(authProps)
  .views(authViews)
  .actions(authSessionActions)
  .actions(authUserDataActions)

export interface AuthStore extends Instance<typeof AuthStoreModel> {}
