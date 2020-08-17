import { flow, getEnv, IModelType, Instance, SnapshotOrInstance, SnapshotOut, types } from 'mobx-state-tree'
import { Environment } from '../environment'
import { SECURE_STORAGE_USER_DATA, SecureStorage } from '../../utils/secure-storage'
import { UserInformationModel, userInformationModelDefaultValue } from '../user-info'
import { CashGamesModel } from '../cash-games'
import { TourneysModel } from '../tourneys'
import { GameTableModel } from '../game-table'
import { LobbyConnector } from '@services'
import { LoginConnector } from '../../services/connector-ws'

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
    autoLogout: types.number,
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
      self.autoLogout = new Date().getHours() + new Date().getMinutes()
      self.setData({
        sessionId: '',
        authToken: '',
        userId: -1,
        isLoggedIn: false,
        loginError: '',
      })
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
            SecureStorage.saveUserDataAsync(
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
              isLoggedIn: true,
              isLoading: false,
              loginError: '',
            })
          }

          const lobbyConnector = getEnv(self).getLobbyConnector({
            SESSION_ID: loginSocketResponse.sessionId,
            USERNAME: '',
            USER_ID: userId,
          })

          yield lobbyConnector.getSocket()
          const logoutListener = () => {
            self.setAutoLogout()
            lobbyConnector.removeListener('logout', logoutListener)
          }
          lobbyConnector.on('logout', logoutListener)
        } else {
          self.setLoginError('Login failed. Please try later')
          self.setIsLoading(false)
        }
      } catch (err) {
        console.error('Login error: ', err)
      }
    }),

    checkSession: flow(function*() {
      const userData = yield SecureStorage.getLastUserDataAsync(SECURE_STORAGE_USER_DATA)
      const sessionId = userData.userSession
      const userId = userData.userId
      if (sessionId && userId) {
        const lobbyConnector = getEnv(self).getLobbyConnector({
          SESSION_ID: sessionId,
          USERNAME: '',
          USER_ID: userId,
        })

        const listener = () => {
          const userInfo = {
            userName: userData.userName,
            avatarNumber: self.UserInfoStore.avatarId,
            loyaltyLevelText: self.UserInfoStore.userLevel,
          }
          self.UserInfoStore.setUserData(userInfo)
          self.setData({
            sessionId,
            userId: +userId,
            isLoggedIn: true,
            loginError: '',
            isSessionVerified: true,
          })
          // lobbyConnector.closeSocket()
          // getEnv(self).removeLobbyConnector()
        }

        const errorListener = () => {
          SecureStorage.removeLastUserDataAsync(SECURE_STORAGE_USER_DATA).catch(err => console.error(err))
          self.setData({
            sessionId: '',
            userId: -1,
            isLoggedIn: false,
            loginError: '',
            isSessionVerified: true,
          })
          lobbyConnector.closeSocket()
          getEnv(self).removeLobbyConnector()
        }
        try {
          const socket = yield lobbyConnector.getSocket()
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
          SecureStorage.removeLastUserDataAsync(SECURE_STORAGE_USER_DATA).catch(err => console.error(err))
          self.setData({
            sessionId: '',
            authToken: '',
            userId: -1,
            isLoggedIn: false,
            loginError: '',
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
      self.GameTables.set(tableConnector.getId(), {
        roomId,
        tournamentId,
        serverId,
        lobbyId,
      })
      self.GameTables.get(tableConnector.getId()).responseHandler()
      self.GameTables.get(tableConnector.getId()).init()
      return tableConnector.getId()
    }),
    removeGameTableConnection: flow(function*(tableKeyHash) {
      const tableConnector = self.lobbyConnector.getTableConnectorById(tableKeyHash)
      self.lobbyConnector.removeTableConnector(tableConnector)
      self.GameTables.delete(tableKeyHash)
    }),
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
