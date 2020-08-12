import { flow, getEnv, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { Environment } from '../environment'
import * as SecureStore from 'expo-secure-store'
import { UserInformationModel, userInformationModelDefaultValue } from '../user-info'
import { CashGamesModel } from '../cash-games'
import { TourneysModel } from '../tourneys'
// import { getItemAsync } from '../../app'
import { GameTable } from '../game-table'
import { instance } from '../game-table/game-table-model-instance'

export const getItemAsync = async (key: string, options?: SecureStore.SecureStoreOptions): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync(key, options)
  } catch {
    return null
  }
}
/**
 * A RootStore model.
 */

const USER_SESSION_ID = 'USER_SESSION_ID'
const AUTH_TOKEN = 'AUTH_TOKEN'
const USER_ID = 'USER_ID'
export const USER_NAME = 'USER_NAME'
export const USER_PASSWORD = 'USER_PASSWORD'

export const RootStoreModel = types
  .model('RootStore')
  .props({
    isSessionVerified: types.boolean,
    authToken: types.maybe(types.string),
    sessionId: types.maybe(types.string),
    isLoggedIn: types.boolean,
    isLoading: types.boolean,
    userId: types.maybe(types.number),
    loginError: types.string,
    UserInfoStore: types.optional(
      types.late(() => UserInformationModel),
      userInformationModelDefaultValue,
    ),
    CashGameStore: types.optional(CashGamesModel, {}),
    TourneyStore: types.optional(TourneysModel, {}),
    GameTables: types.map(GameTable),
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
      return getEnv(self).getLoginConnector()
    },
  }))
  .actions(self => ({
    authenticateUser: flow(function*(credentials) {
      try {
        self.setIsLoading(true)
        const result = yield self.environment.api.login(credentials)
        if (result.kind === 'ok' && result.data) {
          const { authToken, userId } = result.data
          self.loginConnector.getSocket(authToken)
          const loginSocketResponse = yield self.loginConnector.authenticate(
            credentials.userName,
            credentials.password,
            authToken,
          )
          if (loginSocketResponse.sessionId) {
            self.UserInfoStore.setUserData(loginSocketResponse)
            SecureStore.setItemAsync(AUTH_TOKEN, authToken).catch(err => console.error(err))
            SecureStore.setItemAsync(USER_ID, userId.toString()).catch(err => console.error(err))
            SecureStore.setItemAsync(USER_SESSION_ID, loginSocketResponse.sessionId.toString()).catch(err =>
              console.error(err),
            )
            if (__DEV__) {
              SecureStore.setItemAsync(USER_NAME, credentials.userName.toString()).catch(err => console.error(err))
              SecureStore.setItemAsync(USER_PASSWORD, credentials.password.toString()).catch(err => console.error(err))
            }
            self.setData({
              sessionId: loginSocketResponse.sessionId,
              authToken,
              userId,
              isLoggedIn: true,
              isLoading: false,
              loginError: '',
            })
          }
        } else {
          self.setLoginError(result.kind || result)
          self.setIsLoading(false)
        }
      } catch (err) {
        console.error('Login error: ', err)
      }
    }),

    validateSessionId: flow(function*() {
      const sessionId = yield getItemAsync(USER_SESSION_ID)
      const userId = yield getItemAsync(USER_ID)
      if (sessionId && userId) {
        const lobbyConnector = getEnv(self).getLobbyConnector({
          SESSION_ID: sessionId,
          USERNAME: '',
          USER_ID: userId,
        })

        const listener = data =>
          self.setData({
            sessionId,
            userId: +userId,
            isLoggedIn: true,
            loginError: '',
            isSessionVerified: true,
          })

        // eslint-disable-next-line handle-callback-err
        const errorListener = error => {
          self.setSessionVerified(true)
          self.lobbyConnector.removeListener('connect_error', errorListener)
          self.lobbyConnector.removeListener('cashierDetails', listener)
        }

        try {
          self.lobbyConnector.on('cashierDetails', listener)
          self.lobbyConnector.on('connect_error', errorListener)
          yield lobbyConnector.getUserCashierDetails(1)
        } catch (err) {
          console.error(err)
          self.lobbyConnector.removeListener('connect_error', errorListener)
          self.lobbyConnector.removeListener('cashierDetails', listener)
          self.setSessionVerified(true)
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
          SecureStore.deleteItemAsync(AUTH_TOKEN).catch(err => console.error(err))
          SecureStore.deleteItemAsync(USER_SESSION_ID).catch(err => console.error(err))
          SecureStore.deleteItemAsync(USER_ID).catch(err => console.error(err))
          self.setData({
            sessionId: '',
            authToken: '',
            userId: -1,
            isLoggedIn: false,
            loginError: '',
          })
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
        ...instance,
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

export interface RootStore extends Instance<typeof RootStoreModel> {
  lobbyConnector: any
}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
