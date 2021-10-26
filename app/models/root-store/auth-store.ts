import { flow, Instance, types } from 'mobx-state-tree'
import includes from 'lodash/includes'

import { Device, Storage, loadFirebaseMessagingTokenFromAsync, getCommonParams, addLoginEvent, getAvatarIcon } from '@utils'
import { SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import { Sentry } from '@services'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import ApiService from '../../services/account-api/network/api-service'
import {
  getFirebaseUser,
  deleteSecondaryFirebase,
  getFirebaseCustomClaimsUserId,
  getFirebaseInstance,
  initFirebase,
  signOutFirebase,
} from '../../services/firebase-oauth/react-hooks/firebase-config'
import { Api } from '../../services/account-api/network/api'

const authProps = {
  sessionId: types.maybeNull(types.string),
  userId: types.maybeNull(types.number),
}

const authInstance = () => ({
  isVerified: false,
  isLoggedIn: false,
  autoLogout: false,
  userNickname: '',
  userBalance: 0,
  avatarId: 1,
  userLevel: 'Bronze',
  totalPlayers: 0,
  totalTournaments: 0,
  userPromoBalance: 0
})

const authViews = (self) => ({
  get avatarImage() {
    return 'avatar-' + self.avatarId
  },
  get user() {
    return getFirebaseInstance()?.auth()?.currentUser
  },
})

// An example of switching auth methods
const authSessionActions = (self) => ({

  init: flow(function* () {
    yield initFirebase()
    ApiService.init(self.rootStore) // Initialize ApiService
  }),

  login: flow(function* () {
    const completed = yield self.check(true, false)
    if (!completed) {
      // Failed to connect to game
      // Sign out from firebase
      yield signOutFirebase()
      return false
    }
    return true
  }),

  checkPokerSchoolSession: flow(function* (force = false, autoLogin = true) {
    const user = yield getFirebaseUser()
    const gameUserId = yield getFirebaseCustomClaimsUserId(user)

    if (!self.isVerified || force) {
      self.isVerified = false
      try {
        // Might throw error [auth/user-token-expired], in case of backend invalidate the auth token
        const firebaseIdToken = yield user.getIdToken(force)
        ApiService.getInstance(firebaseIdToken) // Initialize ApiService

        const params = { key: 'info_params', value: ['personal_info'] }
        const profileResponse = yield Api.getProfileDetails(params)
        self.avatarId = profileResponse?.msg?.personalInformation?.avatarImg || 1

        if (autoLogin) addLoginEvent('signUpInMethods.autoLogin').then(() => {})
        self.userId = Number(user.uid)
        self.userNickname = user.displayName
        self.isLoggedIn = true
        self.autoLogout = false
        self.isVerified = true

        return true
      } catch (error) {
        Sentry.log(`Get game token failed for user: ${gameUserId} error: ${error}`)
        if (error?.code === 'auth/user-token-expired') {
          // Token expired/invalidated from backend, showing custom message
          self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.authTokenExpired' }, { priority: ToasterPriority.HIGH })
        } else if (!Device.isRelease && error.message) {
          self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error.message }, { translate: false, duration: SnackbarDuration.LONG, priority: ToasterPriority.HIGH })
        } else {
          self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.getGameTokenFailed' }, { priority: ToasterPriority.HIGH })
        }
        yield self.reset(true, false)
        yield signOutFirebase()
        return false
      }
    }
    return false
  }),

  checkPokerSession: flow(function* (force = false, autoLogin = true) {
    const user = yield getFirebaseUser()
    if (!self.isVerified || force) {
      self.isVerified = false

      const gameUserId = yield getFirebaseCustomClaimsUserId(user)

      if (gameUserId) {
        if (!self.env.lobbyConnector || !self.env.lobbyConnector.isConnected) {
          // Firebase user is presents and user signed in using custom token
          self.rootStore.PokerTables.disconnectTables()

          try {
            // Might throw error [auth/user-token-expired], in case of backend invalidate the auth token
            const firebaseIdToken = yield user.getIdToken(force)
            ApiService.getInstance(firebaseIdToken) // Initialize ApiService

            let userSessionData = null
            let gameAuthToken = ''
            if (!force) {
              // Get game auth token from async storage
              userSessionData = yield self.getUserSession()
              gameAuthToken = userSessionData?.['game_auth_token']
            }

            if (!gameAuthToken) {
              const firebaseMessagingToken = yield loadFirebaseMessagingTokenFromAsync()
              const deviceParams = yield getCommonParams()
              const gameLoginParams: any = {
                "firebase_id_token": firebaseIdToken,
                'user_id': gameUserId,
                'firebase_messaging_token': firebaseMessagingToken
              }
              const gameTokenResponse = yield Api.gameLogin({
                ...deviceParams,
                ...gameLoginParams
              })
              if (gameTokenResponse?.kind === 'ok' && gameTokenResponse?.msg?.['game_auth_token']) {
                userSessionData = gameTokenResponse.msg
                gameAuthToken = userSessionData['game_auth_token']
              } else {
                Sentry.log(`Game token not present for user: ${gameUserId}, response: ${gameTokenResponse}`)
                self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.getGameTokenNotPresent' }, { priority: ToasterPriority.HIGH })
              }
            }

            if (gameAuthToken) {
              const lobbyConnector = self.env.getLobbyConnector({
                SESSION_ID: gameAuthToken,
                USER_ID: Number(gameUserId),
              })
              console.log('yha tak aaya==')

              const sfsConnector = self.env.getSfsConnector(8080)
              console.log('yha tak aaya')
              self.rootStore.setLobbyConnector(lobbyConnector)

              lobbyConnector.removeAllListeners('error')
              lobbyConnector.on('error', async data => {
                if (data?.type === 'TransportError') {
                  lobbyConnector.connect()
                } else {
                  await self.clearUserSession()
                  lobbyConnector && lobbyConnector.disconnect()
                  if (autoLogin && (includes(data, 'Invalid Session'))) {
                    // Auto login on 'Invalid Session' error and 'Transport Error'
                    self.reset()
                    self.check()

                  } else {
                    self.reset(true, false)
                    await signOutFirebase()
                  }
                }
              })

              lobbyConnector.detachEventHandler()
              lobbyConnector.attachEventHandler((type, event) => event === 'lobby-auto-logout' && self.eject())

              try {

                // Now we're using an update tocken check on the server side (when client tries to
                // establish a connection). For now we assume that same approach is used at the backend,
                // which means: SERVER WILL TELL US TOKEN ISN'T VALID BY REJECTING A CONNECT (catch block).

                // An improvement point is to make this server-client communication more explicit.

                // This is weird, but we're checking SessionID by trying to connect to a WebSocket.
                // What about using REST API for the same?

                yield lobbyConnector.connect()
                self.rootStore.PokerTables.reconnectTables()

              } catch (err) {
                Sentry.log(`Lobby connection failed: ${err}`)
                lobbyConnector && lobbyConnector.disconnect()

                yield self.reset(true, false)
                yield signOutFirebase()
                yield self.clearUserSession()

                self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.lobbyConnectionFailed' }, { priority: ToasterPriority.HIGH })
                return false
              }

              try {
                const username = self.getLastUsername()
                const password = self.getLastPassword(username)
                // console.log(username, password, '==')
                sfsConnector.initSFS(8080, 'user789', 'test123')
              } catch (e) {
                console.log('sfsConnectorerr')
                sfsConnector.removeAllListeners()
              }

              // Should send a getUserInfo request to server after successful lobby socket connection
              try {
                const userInfo = yield lobbyConnector.getUserInfo(4, gameAuthToken, 2, 1, gameAuthToken, 1)
                if (userInfo.success) {
                  self.userBalance = userInfo.userBalance
                  self.totalPlayers = userInfo.totalPlayers
                  self.totalTournaments = userInfo.totalTournaments
                  self.rootStore.PokerTables.setData(userInfo)
                } else {
                  throw Error('Failed to fetch user info')
                }
              } catch (error) {
                Sentry.log(`Get user info failed for user: ${gameUserId}, error: ${error}`)
                yield self.reset(true, false)
                yield signOutFirebase()
                yield self.clearUserSession()
                self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.getUserInfoFailed' }, { priority: ToasterPriority.HIGH })
                return false
              }

              if (autoLogin) addLoginEvent('signUpInMethods.autoLogin').then(() => {})
              self.userId = Number(gameUserId)
              self.sessionId = gameAuthToken
              self.userNickname = userSessionData?.['user_details']?.['username']
              self.avatarId = getAvatarIcon(userSessionData?.['user_settings']?.['avatar_id'])
              self.isLoggedIn = true
              self.autoLogout = false
              self.isVerified = true

              autoLogin = true
              yield self.saveUserSession(userSessionData)
              return true
            }

          } catch (error) {
            Sentry.log(`Get game token failed for user: ${gameUserId} error: ${error}`)
            if (error?.code === 'auth/user-token-expired') {
              // Token expired/invalidated from backend, showing custom message
              self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.authTokenExpired' }, { priority: ToasterPriority.HIGH })
            } else if (!Device.isRelease && error.message) {
              self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: error.message }, { translate: false, duration: SnackbarDuration.LONG, priority: ToasterPriority.HIGH })
            } else {
              self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.getGameTokenFailed' }, { priority: ToasterPriority.HIGH })
            }
            yield self.clearUserSession()
            yield self.reset(true, false)
            yield signOutFirebase()
            return false
          }
        }
        return true
      }

      yield self.reset(true, false)

      if (user) {
        yield signOutFirebase()
      }

    }

    return false
  }),

  check: flow(function* (force = false, autoLogin = true) {
    if (Device.isSchool) {
      return yield self.checkPokerSchoolSession(force, autoLogin)
    } else {
      return yield self.checkPokerSession(force, autoLogin)
    }

  }),

  getUserBalance: flow(function*() {
    const listener = (type, event, data) => self.setUserBalance(data.realTotalBalance, data.realPromoBalance)
    const unsubscribe = self.env.lobbyConnector.attachEventHandler(listener, 'lobby-refresh-balance')
    yield self.env.lobbyConnector.getUserBalance(1)
    return unsubscribe
  }),

  clearUserSessionData: flow(function*() {
    self.rootStore.PaymentStore.clearLastTransaction()
    self.rootStore.MyRewardStore.clearStatusBenefitData()
    self.rootStore.MyRewardStore.clearVisitedScreenState()
    self.rootStore.CashierStore.clearCashierData()
    self.rootStore.PokerSchoolStore.clearUserSchoolData()
  }),

  logout: flow(function* () {
    yield self.clearUserSessionData()

    yield self.rootStore.appResetSession()
    yield self.reset(true, false)
    ApiService.getInstance().updateAuthToken('')
    yield Api.gameLogout()
    // Logout from firebase
    yield signOutFirebase()
    yield deleteSecondaryFirebase()
    yield self.env.lobbyConnector.logout()
    self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
    delete self.env.lobbyConnector

    return true

  }),

  eject: flow(function* () {
    yield self.clearUserSessionData()

    yield self.rootStore.appResetSession()
    yield self.reset(true, true)
    yield signOutFirebase()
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

  getFirebaseIdToken: flow(function* () {
    const user = yield getFirebaseUser()
    try {
      // Might throw error [auth/user-token-expired], in case of backend invalidate the auth token
      return yield user.getIdToken()
    } catch (error) {
      Sentry.log(`get firebase idToken failed :${error}`)
      if (error?.code === 'auth/user-token-expired') {
        // Token expired/invalidated from backend, showing custom message
        self.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.authTokenExpired' }, { priority: ToasterPriority.HIGH })
        yield self.clearUserSession()
        yield self.reset(true, false)
        yield signOutFirebase()
      }
    }
  })
})

const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'
const SECURE_STORAGE_USER_SESSION_DATA = 'USER_SESSION_DATA'

const authUserDataActions = (self) => ({

  saveCredentials: async (username: string, password: string) => {
    const userCredentials = {
      username: username,
      password: Device.isDebug ? password : ''
    }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, Device.isRelease)) || []
    const credentialListToSave = [
      userCredentials,
      ...credentialListFromStorage.filter(item => item.username.toLowerCase() !== username.toLowerCase()),
    ]
    await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, Device.isRelease)
  },

  getLastUsername: async (): Promise<string> => {
    const credentialListFromStorage = await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, Device.isRelease)
    return credentialListFromStorage && credentialListFromStorage[0] ? credentialListFromStorage[0].username : ''
  },

  getLastPassword: async (username: string): Promise<string> => {
    const credentialList = await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, Device.isRelease)
    const userCredentials = credentialList && credentialList.find(item => item.username.toLowerCase() === username.toLowerCase())
    return userCredentials ? userCredentials.password : ''
  },

  saveUserSession: async (userSessionData) => {
    await Storage.save(SECURE_STORAGE_USER_SESSION_DATA, JSON.stringify(userSessionData), Device.isRelease)
  },

  getUserSession: async () => {
    const userSession = await Storage.load(SECURE_STORAGE_USER_SESSION_DATA, Device.isRelease)
    return userSession ? JSON.parse(userSession) : null
  },

  clearUserSession: async () => {
    await Storage.remove(SECURE_STORAGE_USER_SESSION_DATA, Device.isRelease)
  },

  setAvatarIcon: (avatarId: number) => {
    self.avatarId = avatarId
  },

  setUserBalance: (balance: number, promoBalance: number) => {
    self.userBalance = balance
    self.userPromoBalance = promoBalance
  }

})

export const AuthStoreModel = types
  .model('Auth')
  .extend(withEnvironment)
  .extend(withRootStore)
  .props(authProps)
  .volatile(authInstance)
  .views(authViews)
  .actions(authSessionActions)
  .actions(authUserDataActions)

export interface AuthStore extends Instance<typeof AuthStoreModel> {}
