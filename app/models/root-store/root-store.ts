import { flow, getEnv, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { Environment } from '../environment'
import { deleteItemAsync, setItemAsync, USER_ID, USER_SESSION_ID } from '../../utils/secure-storage'
import { GameTableListModel, GameTableModel, UserInformationModel, userInformationModelDefaultValue } from '..'

/**
 * A RootStore model.
 */
console.log('GameTableListModel', GameTableListModel, GameTableModel)

export const RootStoreModel = types
  .model('RootStore')
  .props({
    sessionId: types.string,
    isLoggedIn: types.boolean,
    userId: types.number,
    loginError: types.string,
    UserInfoStore: types.optional(types.late(() => UserInformationModel), userInformationModelDefaultValue),
    GameTableListStore: types.optional(
      types.late(() => GameTableListModel),
      {
        tables: [],
        isLogin: false,
        alreadyOpenTables: [],
      },
    ),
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
    }
  }))
  .views(self => ({
    get environment() {
      return getEnv(self) as Environment
    },
    get connector() {
      return getEnv(self).connector
    }
  }))
  .actions(self => ({
    authenticateUser: flow(function*(credentials) {
      try {
        const result = yield self.environment.api.authenticateUser(credentials)
        if (result.kind === 'ok' && result.data) {
          const { authToken: sessionId, userId } = result.data
          setItemAsync(USER_SESSION_ID, sessionId).catch(error => console.log(error))
          setItemAsync(USER_ID, userId.toString()).catch(error => console.warn(error))
          self.setData({ sessionId, userId, isLoggedIn: true, loginError: '' })
        } else {
          self.setLoginError(result.kind || result)
        }
      } catch (error) {
        console.log('Login error : ' + error)
      }
    }),
    checkSession: flow(function*() {
      self.isLoggedIn = false
      console.warn('checkSession')
      const response = yield self.connector.getAvatarRequest({ sessionId: self.sessionId, userId: self.userId })
      console.warn('checkSession 2', response)
      if (response.result === "Success") {
        // self.alreadyLogin = true
        // self.userId = userInfo.userId
        // self.userName = userInfo.userName
        // self.emailId = userInfo.emailId
        // self.gameId = userInfo.gameId
        // self.sessionId = userInfo.sessionId
        // self.themeEngineObject = userInfo.themeEngineObject
      } else {
        throw Object.assign({
          Error: {
            'session-err': 'Session error',
          },
        })
      }
    }),
    logoutUser: flow(function*() {
      try {
        const result = yield self.environment.api.logout(self.sessionId)
        if (result.kind === 'ok') {
          deleteItemAsync(USER_SESSION_ID).catch(error => console.log(error))
          deleteItemAsync(USER_ID).catch(error => console.log(error))
          self.setData({ sessionId: '', userId: -1, isLoggedIn: false, loginError: '' })
        } else {
          self.setLoginError('error')
        }
      } catch {
        self.setLoginError('error')
      }
    })
  }))

export interface RootStore extends Instance<typeof RootStoreModel> {}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
