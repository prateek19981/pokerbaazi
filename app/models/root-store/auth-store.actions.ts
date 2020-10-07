import { flow, getEnv, getParent } from 'mobx-state-tree'
import { Storage } from '@utils'
import { RootStore } from '@models'
import { saveCredentials, saveUserSessionData } from './auth-store-secure'

interface InterfaceUserData {
  userId: string
  sessionId: string
  userName: string
  avatarNumber: number
  loyaltyLevelText: string
  realTotalBalance: number
}
const SECURE_STORAGE_USER_SESSION = 'USER_SESSION'
const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'
const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

// const saveUserSessionData = async (
//   userId: string,
//   sessionId: string,
//   userName: string,
//   avatarNumber: number,
//   loyaltyLevelText: string,
//   realTotalBalance: number,
// ) => {
//   const sessionData = { userId, sessionId, userName, avatarNumber, loyaltyLevelText, realTotalBalance }
//   const userData = await Storage.save(SECURE_STORAGE_USER_SESSION, sessionData, true)
// }

const getUserSessionData = async (): Promise<InterfaceUserData> => {
  return await Storage.load(SECURE_STORAGE_USER_SESSION, true)
}

const clearUserSessionData = async () => {
  return await Storage.remove(SECURE_STORAGE_USER_SESSION, true)
}

// const saveCredentials = async (username: string, password: string) => {
//   const userCredentials = { username, password }
//   const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)) || []
//   const credentialListToSave = [
//     userCredentials,
//     ...credentialListFromStorage.filter(item => item.username.toLowerCase() !== username.toLowerCase()),
//   ]
//   await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, true)
// }
//
const getLastUsername = async (): Promise<string> => {
  const credentialListFromStorage = await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)
  return credentialListFromStorage && credentialListFromStorage[0] ? credentialListFromStorage[0].username : ''
}

const getLastPassword = async (username: string): Promise<string> => {
  const credentialList = await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)
  const userCredentials =
    credentialList && credentialList.find(item => item.username.toLowerCase() === username.toLowerCase())
  return userCredentials ? userCredentials.password : ''
}

export const authUserDataActions = self => ({
  getUserSessionData,
  clearUserSessionData,
  getLastUsername,
  getLastPassword,
})

export const authActions = self => {

  const setLoginError = (error) => {
    self.loginError = error
  }

  const login = flow(function*(username, password) {
    try {
      const result = yield self.env.api.login(username, password)
      if (result.kind === 'ok' && result.data) {
        const { authToken, userId } = result.data
        yield self.env.loginConnector.getSocket(authToken)

        const loginSocketResponse = yield self.env.loginConnector.authenticate(username, password)

        if (loginSocketResponse.sessionId) {
          self.userNickname = loginSocketResponse.userName
          self.avatarId = Number(loginSocketResponse.avatarNumber)
          self.userLevel = loginSocketResponse.loyaltyLevelText
          self.userBalance = Number(loginSocketResponse.realTotalBalance)
          yield saveCredentials(username, password)

          yield saveUserSessionData(
            userId.toString(),
            loginSocketResponse.sessionId.toString(),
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
          lobbyConnector.listenerCount('logout') === 0 && lobbyConnector.once('logout', () => self.eject())

          self.sessionId = loginSocketResponse.sessionId
          self.authToken = authToken
          self.userId = userId
          self.loginError = ''
          self.isLoggedIn = true
          self.autoLogout = false
          self.rootStore.PokerTables.attachDataListeners()
          yield self.rootStore.PokerTables.getUserOpenTableList()
        }
      } else self.setLoginError('Login failed! Please try later.')
    } catch (err) {
      console.error('Login error: ', err)
    }
  })

  const sessionCheckErrorListener = flow(function*(lobbyConnector) {
    yield clearUserSessionData()
    self.isAppLoaded = true
    self.sessionId = ''
    self.userId = -1
    self.loginError = ''
    self.isLoggedIn = false
    self.autoLogout = false
    self.isSessionVerified = true

    lobbyConnector.closeSocket()
    getEnv(self).removeLobbyConnector()
  })

  const check = flow(function*() {
    const userData = yield getUserSessionData()
    const sessionId = userData && userData.sessionId
    const userId = userData && userData.userId

    if (sessionId && userId) {
      self.isAppLoaded = false
      const lobbyConnector = getEnv(self).getLobbyConnector({
        SESSION_ID: sessionId,
        USERNAME: '',
        USER_ID: userId,
      })

      const listener = () => {
        self.userNickname = userData.userName
        self.avatarId = Number(userData.avatarNumber)
        self.userLevel = userData.loyaltyLevelText
        self.userBalance = Number(userData.realTotalBalance)
        self.sessionId = sessionId
        self.userId = +userId
        self.loginError = ''
        self.isLoggedIn = true
        self.autoLogout = false
        self.isSessionVerified = true
        self.isAppLoaded = true
        self.rootStore.PokerTables.attachDataListeners()
        self.rootStore.PokerTables.getUserOpenTableList()
      }

      try {
        const socket = yield lobbyConnector.getSocket()
        lobbyConnector.listenerCount('logout') === 0 && lobbyConnector.once('logout', () => self.eject())
        if (socket.connected) listener()
        else yield self.sessionCheckErrorListener(lobbyConnector)
      } catch (err) {
        yield self.sessionCheckErrorListener(lobbyConnector)
      }
    } else {
      self.isSessionVerified = true
      self.isAppLoaded = true
    }
  })

  const logout = flow(function*() {
    self.sessionId = ''
    self.authToken = ''
    self.userId = -1
    self.loginError = ''
    self.isLoggedIn = false
    self.autoLogout = false
    self.isSessionVerified = true

    try {
      const result = yield self.env.api.logout('')
      yield self.env.lobbyConnector.logout()
      if (result.kind === 'ok') {
        yield clearUserSessionData()
        yield getParent<RootStore>(self).PokerTables.removeGameTables(true)
        getEnv(self).removeLobbyConnector()
      } else {
        self.setLoginError('error')
      }
    } catch (err) {
      console.error('Error at logout: ', err)
    }
  })

  const eject = flow(function*() {
    self.sessionId = ''
    self.authToken = ''
    self.userId = -1
    self.loginError = ''
    self.isLoggedIn = false
    self.autoLogout = true

    yield clearUserSessionData()
    yield getParent<RootStore>(self).PokerTables.removeGameTables(false)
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
    check,
    logout,
    eject,
    sessionCheckErrorListener,
    setLoginError,
    setAppLoaded,
  }
}
