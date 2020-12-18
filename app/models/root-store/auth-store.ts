import { flow, Instance, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import { Storage } from '@utils'
import ApiService from '../../services/account-api/network/api-service'
import { getFirebaseAuthInstance, getFirebaseCustomClaimsUserId, initFirebase } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { config } from '@config'
import { Alert } from 'react-native'
import { withOldAuthentication } from '../extensions/with-old-authentication'
import { withNewAuthentication } from '../extensions/with-new-authentication'

interface InterfaceUserData {
  userId: string
  sessionId: string
  userName: string
  avatarNumber: number
  loyaltyLevelText: string
  realTotalBalance: number,
}

const authProps = {
  isVerified: false,
  sessionId: types.maybeNull(types.string),
  userId: types.maybeNull(types.string),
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
  get user() {
    return getFirebaseAuthInstance()?.auth()?.currentUser
  }
})

// An example of switching auth methods
const authSessionActions = (self) => ({

  init: flow(function*() {
    if (config.AUTH_METHOD === 'new') {
      yield self.newInit()
    }

    // if (config.AUTH_METHOD === 'old') {
    //   console.warn("Init firebase action is not supported in production mode")
    // }

  }),

  login: flow(function*(username, password) {

    if (config.AUTH_METHOD === 'new') {
      Alert.alert("Login action is not supported in development mode")
    }

    if (config.AUTH_METHOD === 'old') {
      return yield self.oldLogin(username, password)
    }

    return true
  }),

  check: flow(function*(force = false) {

    if (config.AUTH_METHOD === 'new') {
      return yield self.newCheck(force)
    }

    if (config.AUTH_METHOD === 'old') {
      return yield self.oldCheck(force)
    }

    return false
  }),

  logout: flow(function*() {

    if (config.AUTH_METHOD === 'new') {
      yield self.newLogout()
    }

    if (config.AUTH_METHOD === 'old') {
      yield self.oldLogout()
    }

  }),

  eject: flow(function* () {

    yield self.reset(true, true)
    self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
    delete self.env.lobbyConnector

    return true

  }),

  // Reset session validity e.g. when app is minimized
  reset: flow(function* (force = false, autoLogout = false) {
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
      ...credentialListFromStorage.filter(item => item.username.toLowerCase() !== username.toLowerCase()),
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
  },

})

export const AuthStoreModel = types
  .model('Auth')
  .extend(withEnvironment)
  .extend(withRootStore)
  .extend(withOldAuthentication)
  .extend(withNewAuthentication)
  .props(authProps)
  .views(authViews)
  .actions(authSessionActions)
  .actions(authUserDataActions)

export interface AuthStore extends Instance<typeof AuthStoreModel> {}
