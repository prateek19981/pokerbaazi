import { flow, getEnv, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { Environment } from '../environment'
import * as SecureStore from 'expo-secure-store'
import { UserInformationModel, userInformationModelDefaultValue } from '../user-info/user-info'
import { CashGamesModel } from '../cash-games'
import { TourneysModel } from '../tourneys'
import { lobbyType } from '../constants'

/**
 * A RootStore model.
 */

const USER_SESSION_ID = 'USER_SESSION_ID'
const AUTH_TOKEN = 'AUTH_TOKEN'
const USER_ID = 'USER_ID'

export const RootStoreModel = types
  .model('RootStore')
  .props({
    authToken: types.maybe(types.string),
    sessionId: types.maybe(types.string),
    isLoggedIn: types.boolean,
    userId: types.maybe(types.number),
    loginError: types.string,
    UserInfoStore: types.optional(
      types.late(() => UserInformationModel),
      userInformationModelDefaultValue,
    ),
    CashGameStore: types.optional(CashGamesModel, {}),
    TourneyStore: types.optional(TourneysModel, {}),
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
    setLoginError(value: string) {
      self.loginError = value
    },
    setData(data: any) {
      self.sessionId = data.sessionId
      self.userId = data.userId
      self.isLoggedIn = data.isLoggedIn
      self.loginError = data.loginError
      self.authToken = data.authToken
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
            SecureStore.setItemAsync(AUTH_TOKEN, authToken).catch(error => console.error(error))
            SecureStore.setItemAsync(USER_ID, userId.toString()).catch(error =>
              console.error(error),
            )
            SecureStore.setItemAsync(
              USER_SESSION_ID,
              loginSocketResponse.sessionId.toString(),
            ).catch(error => console.error(error))
            self.setData({
              sessionId: loginSocketResponse.sessionId,
              authToken,
              userId,
              isLoggedIn: true,
              loginError: '',
            })
          }
        } else {
          self.setLoginError(result.kind || result)
        }
      } catch (error) {
        console.error('Login error : ' + error)
      }
    }),
    checkSession: flow(function*(sessionData) {
      const lobbyConnector = getEnv(self).getLobbyConnector({
        SESSION_ID: sessionData.sessionId,
        USERNAME: '',
        USER_ID: sessionData.userId,
      })

      const listener = data => {
        self.setData({
          sessionId: '',
          authToken: '',
          userId: +sessionData.userId,
          isLoggedIn: true,
          loginError: '',
        })
      }

      try {
        self.lobbyConnector.removeListener('cashGameGroupListResponse', listener)
        self.lobbyConnector.on('cashGameGroupListResponse', listener)

        yield lobbyConnector.getTableGroupList(lobbyType.cashGame, 1)
        lobbyConnector.getTableConnector(103329, 1, 1, 1)
        lobbyConnector.getTableConnector(103329, 1, 1, 1)
        lobbyConnector.getTableConnector(103329, 1, 1, 1)
      } catch (error) {
        self.lobbyConnector.removeListener('cashGameGroupListResponse', listener)
        self.lobbyConnector.on('cashGameGroupListResponse', listener)
        self.setData({
          sessionId: '',
          authToken: '',
          isLoggedIn: false,
          loginError: '',
          userId: -1,
        })
      }
    }),

    logout: flow(function*() {
      try {
        const result = yield self.environment.api.logout('')
        yield self.lobbyConnector.logout(1)
        if (result.kind === 'ok') {
          SecureStore.deleteItemAsync(AUTH_TOKEN).catch(error => console.error(error))
          SecureStore.deleteItemAsync(USER_SESSION_ID).catch(error => console.error(error))
          SecureStore.deleteItemAsync(USER_ID).catch(error => console.error(error))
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

export interface RootStore extends Instance<typeof RootStoreModel> {}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
