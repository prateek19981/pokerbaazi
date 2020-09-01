import { flow, getEnv } from 'mobx-state-tree'
import {
  getLastUserDataAsync,
  removeLastUserDataAsync,
  saveUserDataAsync,
  SECURE_STORAGE_USER_DATA,
} from '../../utils/store-user-data'
import { Storage } from '@utils'

const MAX_GAME_TABLE_MODEL = 3

export const rootStoreActions = self => {
  const setData = (data: any) => {
    Object.keys(data).forEach(key => (self[key] = data[key]))
  }

  const setLoginError = error => (self.loginError = error)

  const login = flow(function*(username, password) {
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
      }

      const errorListener = async () => {
        await removeLastUserDataAsync(SECURE_STORAGE_USER_DATA)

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
        self.resetGameTables()
        getEnv(self).removeLobbyConnector()
      } else {
        self.setLoginError('error')
      }
    } catch (err) {
      console.error('Error at logout: ', err)
    }
  })

  const getTableConnectorId = (roomId, tournamentId, serverId, lobbyId) => {
    const tableConnector = self.lobbyConnector.getTableConnector(roomId, tournamentId, serverId, lobbyId)
    return tableConnector ? tableConnector.getId() : null
  }

  const initializeGameTable = flow(function*(tableConnectorId, roomId, tournamentId, serverId, lobbyId) {
    if (!self.GameTables.has(tableConnectorId.toString())) {
      self.GameTables.set(tableConnectorId, { roomId, tournamentId, serverId, lobbyId, identifier: tableConnectorId })
      self.GameTables.get(tableConnectorId).responseHandler()
      yield self.GameTables.get(tableConnectorId).init()
    }
  })

  const createGameTableConnection = flow(function*(roomId, tournamentId, serverId, lobbyId) {
    if (self.GameTables.size <= MAX_GAME_TABLE_MODEL) {
      const tableConnectorId = getTableConnectorId(roomId, tournamentId, serverId, lobbyId)
      yield initializeGameTable(tableConnectorId, roomId, tournamentId, serverId, lobbyId)
      return tableConnectorId
    } else {
      console.warn('Already created 3 game table model !')
      return null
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

  const removeGameTableConnection = tableKeyHash => {
    if (self.lobbyConnector) {
      const tableConnector = self.lobbyConnector.getTableConnectorById(tableKeyHash)

      if (tableConnector) {
        tableConnector.removeAllListeners()
        // self.GameTables.get(tableKeyHash).removeAllListeners()
        self.lobbyConnector.removeTableConnector(tableConnector)
        self.GameTables.delete(tableKeyHash)
      }
    }
  }

  const resetGameTables = () => {
    if (self.GameTables.size > 0) {
      self.GameTables.forEach(model => model.tableConnector && model.tableConnector.removeAllListeners())
      self.GameTables.clear()
    }
  }

  const setAppState = value => {
    self.appState = value
  }

  const setActiveGameTableId = value => {
    self.activeGameTableId = value
  }

  return {
    login,
    checkSession,
    logout,
    setAutoLogout,
    createGameTableConnection,
    initializeGameTable,
    setData,
    setLoginError,
    removeGameTableConnection,
    getTableConnectorId,
    resetGameTables,
    setAppState,
    setActiveGameTableId,
  }
}
