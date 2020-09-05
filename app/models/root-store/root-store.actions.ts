import { flow, getEnv } from 'mobx-state-tree'
import {
  getLastUserDataAsync,
  removeLastUserDataAsync,
  saveUserDataAsync,
  SECURE_STORAGE_USER_DATA,
} from '../../utils/store-user-data'

export const rootStoreActions = self => {
  const setData = (data: any) => {
    Object.keys(data).forEach(key => (self[key] = data[key]))
  }

  const setLoginError = error => (self.loginError = error)
  const setInternetConnection = isConnected => {
    if (isConnected !== self.isInternetConnected) {
      self.isInternetConnected = isConnected
    }
  }
  const login = flow(function* (username, password) {
    try {
      const result = yield self.environment.api.login(username, password)

      if (result.kind === 'ok' && result.data) {
        const { authToken, userId } = result.data
        yield self.loginConnector.getSocket(authToken)

        const loginSocketResponse = yield self.loginConnector.authenticate(username, password)

        if (loginSocketResponse.sessionId) {
          self.UserInfoStore.setUserData(loginSocketResponse)
          yield saveUserDataAsync(
            SECURE_STORAGE_USER_DATA,
            userId.toString(),
            loginSocketResponse.sessionId.toString(),
            username.toString(),
            password.toString(),
            loginSocketResponse.userName.toString(),
            loginSocketResponse.avatarNumber,
            loginSocketResponse.loyaltyLevelText.toString(),
            loginSocketResponse.realTotalBalance,
          )

          const lobbyConnector = getEnv(self).getLobbyConnector({
            SESSION_ID: loginSocketResponse.sessionId,
            USERNAME: '',
            USER_ID: userId,
          })
          yield lobbyConnector.getSocket()
          lobbyConnector.listenerCount('logout') === 0 && lobbyConnector.once('logout', () => self.setAutoLogout())

          self.setData({
            sessionId: loginSocketResponse.sessionId,
            authToken,
            userId,
            loginError: '',
            isLoggedIn: true,
            autoLogout: false,
          })
        }
      } else self.setLoginError('Login failed! Please try later.')
    } catch (err) {
      console.error('Login error: ', err)
    }
  })

  const checkSession = flow(function*() {
    const userData = yield getLastUserDataAsync(SECURE_STORAGE_USER_DATA)
    const sessionId = userData.sessionId
    const userId = userData.userId

    if (sessionId && userId) {
      self.setAppLoaded(false)
      const lobbyConnector = getEnv(self).getLobbyConnector({
        SESSION_ID: sessionId,
        USERNAME: '',
        USER_ID: userId,
      })

      const listener = () => {
        self.UserInfoStore.setUserData(userData)
        self.setData({
          sessionId,
          userId: +userId,
          loginError: '',
          isLoggedIn: true,
          autoLogout: false,
          isSessionVerified: true,
        })
        self.setAppLoaded(true)
      }

      const errorListener = async () => {
        await removeLastUserDataAsync(SECURE_STORAGE_USER_DATA)
        self.setAppLoaded(true)
        self.setData({
          sessionId: '',
          userId: -1,
          loginError: '',
          isLoggedIn: false,
          autoLogout: false,
          isSessionVerified: true,
        })

        lobbyConnector.closeSocket()
        getEnv(self).removeLobbyConnector()
      }

      try {
        const socket = yield lobbyConnector.getSocket()

        lobbyConnector.listenerCount('logout') === 0 && lobbyConnector.once('logout', () => self.setAutoLogout())

        if (socket.connected) listener()
        else yield errorListener()
      } catch (err) {
        yield errorListener()
      }
    } else {
      self.isSessionVerified = true
    }
  })

  const logout = flow(function*() {
    self.setData({
      sessionId: '',
      authToken: '',
      userId: -1,
      loginError: '',
      isLoggedIn: false,
      autoLogout: false,
      isSessionVerified: true,
    })

    try {
      const result = yield self.environment.api.logout('')
      yield self.lobbyConnector.logout()
      if (result.kind === 'ok') {
        yield removeLastUserDataAsync(SECURE_STORAGE_USER_DATA)
        // TODO: Should call this on the OpenGameTable model. Commeting out to fix app.
        // self.resetGameTables()
        getEnv(self).removeLobbyConnector()
      } else {
        self.setLoginError('error')
      }
    } catch (err) {
      console.error('Error at logout: ', err)
    }
  })

  const setAutoLogout = flow(function*() {
    self.setData({
      sessionId: '',
      authToken: '',
      userId: -1,
      loginError: '',
      isLoggedIn: false,
      autoLogout: true,
    })

    yield removeLastUserDataAsync(SECURE_STORAGE_USER_DATA)
    self.resetGameTables()
    getEnv(self).removeLobbyConnector()
  })

  const setAppLoaded = value => {
    self.isAppLoaded = value
  }

  const setActiveTableIndexes = array => {
    self.activeTableIndexes = array
  }

  const setInactiveTableIndexes = array => {
    self.inactiveTableIndexes = array
  }

  return {
    login,
    checkSession,
    logout,
    setAutoLogout,
    setData,
    setLoginError,
    setAppLoaded,
    setInternetConnection,
  }
}
