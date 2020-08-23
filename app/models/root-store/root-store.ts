import { flow, getEnv, IModelType, Instance, SnapshotOrInstance, SnapshotOut, types } from 'mobx-state-tree'
import { Environment } from '../environment'
import { UserInformationModel, userInformationModelDefaultValue } from '../user-info'
import { CashGamesModel } from '../cash-games'
import { TourneysModel } from '../tourneys'
import { GameTableModel } from '../game-table'
import { LobbyConnector, LoginConnector } from '@services'
import { Storage } from '@utils'
import config from '@config'

export const SECURE_STORAGE_USER_DATA = 'USER_DATA'

interface InterfaceUserData {
  userId: string
  sessionId: string
  username: string
  password: string
}

const getUserById = (loadedUserData, userId) => {
  return loadedUserData && loadedUserData.find(item => item.userId === userId)
}

const updateUserSessionAsync = async (key: string, userId: string, newSessionId: string) => {
  try {
    const userData = await Storage.load(key, true)
    return (
      userData &&
      userData.map(item => {
        if (item.userId === userId) {
          return { ...item, sessionId: newSessionId }
        } else {
          return item
        }
      })
    )
  } catch (err) {
    console.error(err)
    return null
  }
}

const saveUserDataAsync = async (
  key: string,
  userId: string,
  sessionId: string,
  username: string,
  password: string,
) => {
  try {
    const userData = { userId, sessionId, username, password }
    const updatedData = (await updateUserSessionAsync(key, userId, sessionId)) || []
    if (!getUserById(updatedData, userId)) {
      updatedData && updatedData.push(userData)
    }
    // console.warn('updatedData', updatedData)
    await Storage.save(key, updatedData, true)
  } catch (err) {
    console.error(err)
  }
}

export const getUserPasswordByUserName = async (key: string, username: string) => {
  const loadedUserData = await Storage.load(key, true)
  const user = loadedUserData && loadedUserData.find(item => item.username === username)
  if (user) {
    return user.password
  } else {
    return ''
  }
}

export const getLastUserDataAsync = async (key: string): Promise<InterfaceUserData> => {
  const DEFAULT_DATA = { userId: null, sessionId: null, username: null, password: null }
  try {
    const loadedUserData = await Storage.load(key, true)
    return loadedUserData ? loadedUserData[loadedUserData.length - 1] : DEFAULT_DATA
  } catch {
    return DEFAULT_DATA
  }
}

const removeLastUserDataAsync = async (key: string) => {
  try {
    const loadedUserData = await Storage.load(key, true)
    if (loadedUserData && loadedUserData.length >= 2) {
      loadedUserData.splice(0, 1)
    }
    await Storage.save(key, loadedUserData, true)
  } catch (err) {
    console.error(err)
  }
}

/**
 * A RootStore model.
 */

export const RootStoreModel = types
  .model('RootStore')
  .props({
    isSessionVerified: types.boolean,
    authToken: types.maybe(types.string),
    sessionId: types.maybe(types.string),
    isLoggedIn: types.boolean,
    isLoading: types.boolean,
    autoLogout: types.boolean,
    userId: types.maybe(types.number),
    loginError: types.string,
    UserInfoStore: types.optional(
      types.late(() => UserInformationModel),
      userInformationModelDefaultValue,
    ),
    CashGameStore: types.optional(CashGamesModel, {}),
    TourneyStore: types.optional(TourneysModel, {}),
    GameTables: types.map(GameTableModel),
  })
  .actions(self => ({
    setSessionId(value: string) {
      self.sessionId = value
    },
    setUserId(value: number) {
      self.userId = value
    },
    setIsLoggedIn(value: boolean) {
      self.isLoggedIn = value
    },
    setIsLoading(value: boolean) {
      self.isLoading = value
    },
    setLoginError(value: string) {
      self.loginError = value
    },
    setSessionVerified(value: boolean) {
      self.isSessionVerified = value
    },
    setData(data: any) {
      Object.keys(data).forEach(key => (self[key] = data[key]))
    },
  }))
  .actions(self => ({
    setAutoLogout() {
      console.log('Calling setAutoLogout')

      // self.autoLogout = new Date().getHours() + new Date().getMinutes()
      self.setData({
        sessionId: '',
        authToken: '',
        userId: -1,
        loginError: '',
        isLoggedIn: false,
        autoLogout: true,
      })

      removeLastUserDataAsync(SECURE_STORAGE_USER_DATA).catch(err => console.error(err))
      getEnv(self).removeLobbyConnector()
    },
  }))
  .views(self => ({
    get environment() {
      return getEnv(self) as Environment
    },
    get lobbyConnector() {
      return getEnv(self).getLobbyConnector({
        SESSION_ID: self.sessionId,
        USER_ID: self.userId,
        USERNAME: '',
      })
    },
    get loginConnector() {
      return getEnv(self).getLoginConnector() as LoginConnector
    },
    get redirectRoute() {
      if (self.isLoggedIn) return 'LobbyNavigator'
      if (config.IS_RELEASE) return 'GuestLoginUsername'
      return 'AppDebug'
    }
  }))
  .actions(self => ({
    login: flow(function*(username, password) {
      try {
        self.setIsLoading(true)
        const result = yield self.environment.api.login(username, password)
        if (result.kind === 'ok' && result.data) {
          const { authToken, userId } = result.data
          yield self.loginConnector.getSocket(authToken)
          const loginSocketResponse = yield self.loginConnector.authenticate(username, password)
          if (loginSocketResponse.sessionId) {
            self.UserInfoStore.setUserData(loginSocketResponse)
            saveUserDataAsync(
              SECURE_STORAGE_USER_DATA,
              userId.toString(),
              loginSocketResponse.sessionId.toString(),
              username.toString(),
              password.toString(),
            ).catch(err => console.error(err))
            self.setData({
              sessionId: loginSocketResponse.sessionId,
              authToken,
              userId,
              loginError: '',
              isLoggedIn: true,
              autoLogout: false,
              isLoading: false,
            })
          }

          const lobbyConnector = getEnv(self).getLobbyConnector({
            SESSION_ID: loginSocketResponse.sessionId,
            USERNAME: '',
            USER_ID: userId,
          })

          yield lobbyConnector.getSocket()

          lobbyConnector.once('logout', () => self.setAutoLogout())
        } else {
          self.setLoginError('Login failed. Please try later')
          self.setIsLoading(false)
        }
      } catch (err) {
        console.error('Login error: ', err)
      }
    }),

    checkSession: flow(function*() {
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
          const userInfo = {
            userName: userData.username,
            avatarNumber: self.UserInfoStore.avatarId,
            loyaltyLevelText: self.UserInfoStore.userLevel,
          }
          self.UserInfoStore.setUserData(userInfo)
          self.setData({
            sessionId,
            userId: +userId,
            loginError: '',
            isLoggedIn: true,
            autoLogout: false,
            isSessionVerified: true,
          })
          // lobbyConnector.closeSocket()
          // getEnv(self).removeLobbyConnector()
        }

        const errorListener = () => {
          removeLastUserDataAsync(SECURE_STORAGE_USER_DATA).catch(err => console.error(err))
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
          lobbyConnector.once('logout', () => self.setAutoLogout())
          if (socket.connected) listener()
          else errorListener()
        } catch (err) {
          errorListener()
        }
      } else {
        self.setSessionVerified(true)
      }
    }),

    logout: flow(function*() {
      try {
        const result = yield self.environment.api.logout('')
        yield self.lobbyConnector.logout(1)
        if (result.kind === 'ok') {
          removeLastUserDataAsync(SECURE_STORAGE_USER_DATA).catch(err => console.error(err))
          self.setData({
            sessionId: '',
            authToken: '',
            userId: -1,
            loginError: '',
            isLoggedIn: false,
            autoLogout: false,
            isSessionVerified: true,
          })
          getEnv(self).removeLobbyConnector()
        } else {
          self.setLoginError('error')
        }
      } catch {
        self.setLoginError('error')
      }
    }),
  }))
  .actions(self => ({
    createGameTableConnection: flow(function*(roomId, tournamentId, serverId, lobbyId) {
      const tableConnector = self.lobbyConnector.getTableConnector(roomId, tournamentId, serverId, lobbyId)
      const tableConnectorId = tableConnector.getId()
      if (!self.GameTables.has(tableConnectorId)) {
        self.GameTables.set(tableConnectorId, { roomId, tournamentId, serverId, lobbyId })
        self.GameTables.get(tableConnectorId).responseHandler()
        yield self.GameTables.get(tableConnectorId).init()
      }
      return tableConnectorId
    }),
    removeGameTableConnection: function(tableKeyHash) {
      if (self.lobbyConnector) {
        const tableConnector = self.lobbyConnector.getTableConnectorById(tableKeyHash)
        if (tableConnector) {
          tableConnector.removeAllListeners()
          self.GameTables.get(tableKeyHash).removeAllListeners()
          self.lobbyConnector.removeTableConnector(tableConnector)
          self.GameTables.delete(tableKeyHash)
        }
      }
    },
  }))

/**
 * The RootStore instance.
 */
export interface RootStore extends Instance<typeof RootStoreModel> {
  lobbyConnector: IModelType<any, LobbyConnector>
  createGameTableConnection
}

/**
 * The data of a RootStore.
 */
export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}

/**
 * The data and snapshots of a RootStore.
 */
export interface RootStoreSnapshotOrInstance extends SnapshotOrInstance<typeof RootStoreModel> {}
