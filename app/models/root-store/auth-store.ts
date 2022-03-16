import { flow, Instance, types } from 'mobx-state-tree'
import includes from 'lodash/includes'

import {
  Device,
  Storage,
  loadFirebaseMessagingTokenFromAsync,
  getCommonParams,
  addLoginEvent,
  getAvatarIcon,
  AppGeoLocation,
} from '@utils'
import { SNACKBAR_STATUS, SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import { Sentry, SfsConnector } from '@services'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import ApiService from '../../services/account-api/network/api-service'
import {
  getFirebaseUser,
  getFirebaseCustomClaimsUserId,
  getFirebaseInstance,
  initFirebase,
  signOutFirebase,
} from '../../services/firebase-oauth/react-hooks/firebase-config'
import { Api } from '../../services/account-api/network/api'
import {
  DEFAULT_MFA,
  SERVER_MFA_SUPPORT,
  SUPPORTED_API_CODE_MAX,
  SUPPORTED_API_CODE_MIN,
} from '../../services/firebase-oauth/config'
import { signInMfaRequiredType, SignUpFlowTypes } from '../../services/firebase-oauth/api-types'
import { MfaChannels } from '../../services/firebase-oauth/types/others/mfa-helper'
import { SendOtp } from '../../services/firebase-oauth/types/others/send-otp'
import { ActivateSendOtp } from 'app/services/firebase-oauth/types/legacy-user/activate-send-otp'
import { ActivateLegacy } from 'app/services/firebase-oauth/types/legacy-user/acitvate-legacy'
import { ActivateUpdate } from 'app/services/firebase-oauth/types/legacy-user/activate-update'
import { UpdatePass } from 'app/services/firebase-oauth/types/legacy-user/update-pass'
import { ForgetPassword } from 'app/services/firebase-oauth/types/legacy-user/forget-password'
import { ChangePassword } from 'app/services/firebase-oauth/types/legacy-user/change-password'
import { SignInOtp } from '../../services/firebase-oauth/types/sign-in/sign-in-otp'
import { SignUpOtp } from '../../services/firebase-oauth/types/sign-up/sign-up-otp'
import { API_OK } from '../../services/account-api/network/api-constants'
import { ERROR_CODES } from '../../services/account-api/network/api-error-code'
import { config } from '@config'
import { Logger } from '../../services/logger'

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
  userPromoBalance: 0,
  isLoginError: false,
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
    if (!completed.success) {
      // Failed to connect to game
      // Sign out from firebase
      yield signOutFirebase()
      return false
    }
    return true
  }),

  checkPokerSchoolSession: flow(function* (force = false, autoLogin = true) {
    const user = yield getFirebaseUser()

    if (!user) {
      yield self.reset(true, false)
      yield signOutFirebase()
      return { success: false }
    }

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

        return { success: true }
      } catch (error) {
        if (error?.code === 'auth/user-token-expired') {
          // Token expired/invalidated from backend, showing custom message
          self.rootStore.ToasterStore.showSnackbar({
            status: SnackbarStatus.ERROR,
            error: 'authApi.authTokenExpired',
          }, { priority: ToasterPriority.HIGH })
        } else if (!Device.isRelease && error.message) {
          self.rootStore.ToasterStore.showSnackbar({
            status: SnackbarStatus.ERROR,
            error: error.message,
          }, { translate: false, duration: SnackbarDuration.LONG, priority: ToasterPriority.HIGH })
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            status: SnackbarStatus.ERROR,
            error: 'authApi.getGameTokenFailed',
          }, { priority: ToasterPriority.HIGH })
        }
        yield self.reset(true, false)
        yield signOutFirebase()
        return { success: false }
      }
    }
    return { success: false }
  }),

  onFailure: flow(function*(error:string) {
    yield self.reset(true, false)
    yield signOutFirebase()
    yield self.clearUserSession()

    self.rootStore.ToasterStore.showSnackbar({
      status: SnackbarStatus.ERROR,
      error: error,
    }, { priority: ToasterPriority.HIGH })
    self.isLoginError = true

  }),

  checkPokerSession: flow(function* (force = false, autoLogin = true) {
    const user = yield getFirebaseUser()
    if (!self.isVerified || force) {
      self.isVerified = false

      const gameUserId = yield getFirebaseCustomClaimsUserId(user)
      if (gameUserId) {
        Sentry.addBreadcrumb({ gameUserId })
        if (!self.env.lobbyConnector || !self.env.lobbyConnector.isConnected || !self.env.sfsConnector.sfs?.isConnected || !self.env.sfsConnector.isConnected) {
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
              const location = yield AppGeoLocation.getGeoCoordinates()
              const gameLoginParams: any = {
                'firebase_id_token': firebaseIdToken,
                'user_id': gameUserId,
                'firebase_messaging_token': firebaseMessagingToken,
                'location': location
              }
              const gameTokenResponse = yield Api.gameLogin({
                ...deviceParams,
                ...gameLoginParams,
              })
              if (gameTokenResponse?.kind === 'ok' && gameTokenResponse?.msg?.['game_auth_token']) {
                Sentry.addBreadcrumb(`Got game token for user : ${gameUserId}`)
                userSessionData = gameTokenResponse.msg
                gameAuthToken = userSessionData['game_auth_token']
                self.isLoggedIn = true
              } else {
                Sentry.log(`Game token not present for user: ${gameUserId}, response: ${JSON.stringify(gameTokenResponse)}`)
                self.rootStore.ToasterStore.showSnackbar({
                  status: SnackbarStatus.ERROR,
                  error: 'authApi.getGameTokenNotPresent',
                }, { priority: ToasterPriority.HIGH })
                self.isLoggedIn = false
                yield self.clearUserSession()
                yield self.reset(true, false)
                yield signOutFirebase()
                return { success: false }
              }
            } else {
              self.isLoggedIn = true
            }

            if (gameAuthToken) {
              const lobbyConnector = self.env.getLobbyConnector({
                SESSION_ID: gameAuthToken,
                USER_ID: Number(gameUserId),
              })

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
              let userJoinedRooms = false

              const response = yield Api.getUserJoinedRooms()
              try {
                const { msg } = response
                Object.values(msg.serverRoomSetMap).forEach((values: []) => {
                  if (values.length) {
                    userJoinedRooms = true
                  }
                })
              } catch (e) {
                Sentry.addBreadcrumb(`Error in fetching smartfox joined rooms - ${e}`)
              }
              if (userJoinedRooms) {
                const sfsConnector = self.env.getSfsConnector(config.SFS_SERVER.address)
                self.rootStore.setSfsLobbyConnector(sfsConnector)
                sfsConnector.setUserJoinedRooms(true)

                if (!sfsConnector.sfs?.isConnected || !sfsConnector.isConnected) {
                  sfsConnector.removeAllListeners('login_failure')
                  let resolver, rejector
                  const sfsLoginPromise = new Promise((resolve, reject) => {
                    resolver = resolve
                    rejector = reject
                  })
                  const loginSuccess = data => {
                    resolver(data)
                  }
                  sfsConnector.once('login_success', loginSuccess)
                  const loginFailure = async data => {
                    self.rootStore.ToasterStore.showSnackbar({
                      status: SnackbarStatus.ERROR,
                      error: data.errorMessage,
                    }, { translate: false, priority: ToasterPriority.HIGH, duration: SnackbarDuration.LONG })
                    if (data.errorCode === 7) {
                      self.rootStore.setZoomServerFull(true)
                    } else if (data.errorCode === 3 || data.errorCode === 21) {
                      // Wrong password due to session expiry
                      Sentry.addBreadcrumb({ autoLogin, errorCode: data.errorCode })
                      await self.clearUserSession()
                      // sfsConnector && sfsConnector.disconnect()
                      if (autoLogin) {
                        // Auto login on 'Invalid Session' error and 'Transport Error'
                        self.reset()
                        self.check()

                      } else {
                        self.reset(true, false)
                        await signOutFirebase()
                      }
                    }
                    rejector(data)
                  }
                  const disconnected = data => {
                    self.rootStore.ToasterStore.showSnackbar({
                      status: SnackbarStatus.ERROR,
                      error: `Disconnected from SmartFox reason - ${data ?? 'unkown'}`,
                    }, { translate: false, priority: ToasterPriority.HIGH, duration: SnackbarDuration.LONG })
                    rejector(data)
                  }
                  const connectionFailed = () => {
                    self.rootStore.ToasterStore.showSnackbar({
                      status: SnackbarStatus.ERROR,
                      error: `Not able to connect to Game Engine Server`,
                    }, { translate: false, priority: ToasterPriority.HIGH, duration: SnackbarDuration.LONG })
                    rejector()
                  }
                  const lobbyRoomFailed = (data) => {
                    self.rootStore.ToasterStore.showSnackbar({
                      status: SnackbarStatus.ERROR,
                      error: `Lobby Room join failed - ${data.errorMessage}`,
                    }, { translate: false, priority: ToasterPriority.HIGH, duration: SnackbarDuration.LONG })
                    rejector(data)
                  }
                  sfsConnector.on('login_failure', loginFailure)
                  sfsConnector.once('disconnected', disconnected)
                  sfsConnector.once('connection_failed', connectionFailed)
                  sfsConnector.once('room_join_error', lobbyRoomFailed)
                  try {

                    // Not making connection with sfs if user has not joined any rooms
                    sfsConnector.initSFS(user.displayName, null, firebaseIdToken)
                    const sfsLoginData = yield sfsLoginPromise
                    if (sfsLoginData.zoomLobbyServerAddress.length > 0) {
                      Logger.addLog(`Auto open tables - ${JSON.stringify(sfsLoginData.userTablesWithAddress)}`)
                      sfsLoginData.zoomLobbyServerAddress.forEach(async (address) => {
                        const zoomLobbyConnector = self.env.getSfsConnector(address)
                        self.rootStore.setZoomLobbyConnector(zoomLobbyConnector, address)
                        if (
                          !zoomLobbyConnector[address]?.sfs?.isConnected ||
                          !zoomLobbyConnector[address]?.isConnected
                        ) {
                          let resolver
                          const zoomLobbyLogin = new Promise((resolve) => {
                            resolver = resolve
                          })
                          const loginSuccess = (data) => {
                            resolver(data)
                          }
                          zoomLobbyConnector.once('login_success', loginSuccess)
                          zoomLobbyConnector.initSFS()
                          await zoomLobbyLogin
                          zoomLobbyConnector.setZoomLobbyData(sfsLoginData.userTablesWithAddress[address])
                          zoomLobbyConnector.off('login_success', loginSuccess)
                        }
                      })
                    }
                  } catch (e) {
                    Sentry.addBreadcrumb(`Error smartfox - ${e}`)
                    // sfsConnector.removeAllSfsListeners()
                  }
                  sfsConnector.off('login_success', loginSuccess)
                  sfsConnector.off('disconnected', disconnected)
                  sfsConnector.off('connection_failed', connectionFailed)
                  sfsConnector.off('room_join_error', lobbyRoomFailed)
                }
              }
              try {

                // Now we're using an update token check on the server side (when client tries to
                // establish a connection). For now, we assume that same approach is used at the backend,
                // which means: SERVER WILL TELL US TOKEN ISN'T VALID BY REJECTING A CONNECT (catch block).

                // An improvement point is to make this server-client communication more explicit.

                // This is weird, but we're checking SessionID by trying to connect to a WebSocket.
                // What about using REST API for the same?
                Sentry.addBreadcrumb(`Trying to connect lobby for user : ${gameUserId}`)
                yield lobbyConnector.connect()
                self.rootStore.PokerTables.reconnectTables()
                Sentry.addBreadcrumb(`Lobby connected Successfully for user : ${gameUserId}`)

              } catch (err) {
                Sentry.log(`Lobby connection failed: ${err}`)
                lobbyConnector && lobbyConnector.disconnect()
                self.onFailure('authApi.lobbyConnectionFailed')
                return { success: true }
              }

              // Should send a getUserInfo request to server after successful lobby socket connection
              try {
                const userInfo = yield lobbyConnector.getUserInfo(4, gameAuthToken, 2, 1, gameAuthToken, 1)
                if (userInfo.success) {
                  self.userBalance = userInfo.userBalance
                  self.totalPlayers = userInfo.totalPlayers
                  self.totalTournaments = userInfo.totalTournaments
                  self.rootStore.PokerTables.setData(userInfo)
                  Sentry.addBreadcrumb(`Got user info from lobby for user : ${gameUserId}, response : ${JSON.stringify(userInfo)} `)
                } else {
                  Sentry.log(`Get user info failed for user: ${gameUserId}, error: Failed to fetch user info`)
                  self.onFailure('authApi.getUserInfoFailed')
                  return { success: false }
                }
              } catch (error) {
                Sentry.log(`Get user info failed for user: ${gameUserId}, error: ${error}`)
                self.onFailure('authApi.getUserInfoFailed')
                return { success: false }
              }

              if (autoLogin) addLoginEvent('signUpInMethods.autoLogin').then(() => {})
              self.userId = Number(gameUserId)
              self.sessionId = gameAuthToken
              self.userNickname = userSessionData?.['user_details']?.['username']
              self.avatarId = getAvatarIcon(userSessionData?.['user_settings']?.['avatar_id'])
              // self.isLoggedIn = true
              self.autoLogout = false
              self.isVerified = true

              autoLogin = true
              yield self.saveUserSession(userSessionData)
              return { success: true }
            }

          } catch (error) {
            Sentry.log(`Get game token failed for user: ${gameUserId} error: ${error}`)
            if (error?.code === ERROR_CODES.CUSTOM_API_TIMEOUT_ERROR) {
              return { success: false, networkError: true }
            }
            if (error?.code === 'auth/user-token-expired') {
              // Token expired/invalidated from backend, showing custom message
              self.rootStore.ToasterStore.showSnackbar({
                status: SnackbarStatus.ERROR,
                error: 'authApi.authTokenExpired',
              }, { priority: ToasterPriority.HIGH })
            } else if (!Device.isRelease && error.message) {
              self.rootStore.ToasterStore.showSnackbar({
                status: SnackbarStatus.ERROR,
                error: error.message,
              }, { translate: false, duration: SnackbarDuration.LONG, priority: ToasterPriority.HIGH })
            } else {
              self.rootStore.ToasterStore.showSnackbar({
                status: SnackbarStatus.ERROR,
                error: 'authApi.getGameTokenFailed',
              }, { priority: ToasterPriority.HIGH })
            }
            // self.isLoggedIn = false
            yield self.clearUserSession()
            yield self.reset(true, false)
            yield signOutFirebase()
            return { success: false }
          }
        }
        return { success: true }
      }

      yield self.reset(true, false)

      if (user) {
        yield signOutFirebase()
      }

    }

    return { success: false }
  }),

  check: flow(function* (force = false, autoLogin = true) {
    if (Device.isSchool) {
      return yield self.checkPokerSchoolSession(force, autoLogin)
    } else {
      return yield self.checkPokerSession(force, autoLogin)
    }
  }),

  getOnlineUsers: flow(function*() {
    const lobbyConnector = self.env.lobbyConnector
    try {
      const userInfo = yield lobbyConnector.getUserInfo(4, self.sessionId, 2, 1, self.sessionId, 1)
      if (userInfo.success) {
        self.totalPlayers = userInfo.totalPlayers
        Sentry.addBreadcrumb(`Got total online players : ${self.totalPlayers}, response : ${self.totalPlayers} `)
      } else {
        Sentry.log(`Got total online players failed for user: ${self.userId}, error: Failed to fetch total online players`)
      }
    } catch (error) {
      Sentry.log(`Get total online players failed for user: ${self.userId}, error: ${error}`)
    }
  }),

  getUserBalance: flow(function* () {
    const listener = (type, event, data) => self.setUserBalance(data.realTotalBalance, data.realPromoBalance)
    const unsubscribe = self.env.lobbyConnector.attachEventHandler(listener, 'lobby-refresh-balance')
    yield self.env.lobbyConnector.getUserBalance(1)
    return unsubscribe
  }),

  clearUserSchoolSessionData: flow(function* () {
    self.rootStore.PokerSchoolStore.clearUserSchoolData()
  }),

  clearUserSessionData: flow(function* () {
    self.rootStore.PaymentStore.clearLastTransaction()
    self.rootStore.MyRewardStore.clearStatusBenefitData()
    self.rootStore.MyRewardStore.clearVisitedScreenState()
    self.rootStore.CashierStore.clearCashierData()
    self.rootStore.UserStore.clearUserData()
    self.rootStore.FTDBonusStore.clearFtdData()
    self.rootStore.WalletTransactionStore.clearTransactionsData()
    self.rootStore.PaymentStore.clearPaymentData()
  }),

  onLoginError: flow(function* () {
    self.isLoginError = false
    self.isLoggedIn = false
  }),

  logout: flow(function* () {
    yield self.clearUserSessionData()

    yield self.rootStore.appResetSession()
    yield self.reset(true, false)

    if (Device.isSchool) {
      yield self.clearUserSchoolSessionData()
    }
    ApiService.getInstance().updateAuthToken('')
    yield Api.gameLogout()
    // Logout from firebase
    yield signOutFirebase()
    yield self.env.lobbyConnector.logout()
    Object.values(self.env.sfsConnector).forEach((connector:SfsConnector) => {
      connector.logout()
    })

    self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
    Object.values(self.env.sfsConnector).forEach((connector:SfsConnector) => {
      connector.disconnect()
    })

    delete self.env.lobbyConnector
    Object.keys(self.env.sfsConnector).forEach((port) => {
      delete self.env.sfsConnector[port]
    })
    return true

  }),

  eject: flow(function* () {
    yield self.clearUserSessionData()

    yield self.rootStore.appResetSession()
    yield self.reset(true, true)
    yield signOutFirebase()
    self.env.lobbyConnector && self.env.lobbyConnector.disconnect()
    Object.values(self.env.sfsConnector).forEach((connector:SfsConnector) => {
      connector.disconnect()
    })
    delete self.env.lobbyConnector
    Object.keys(self.env.sfsConnector).forEach((port) => {
      delete self.env.sfsConnector[port]
    })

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
      self.avatarId = 1
      self.userNickname = ''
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
        self.rootStore.ToasterStore.showSnackbar({
          status: SnackbarStatus.ERROR,
          error: 'authApi.authTokenExpired',
        }, { priority: ToasterPriority.HIGH })
        yield self.clearUserSession()
        yield self.reset(true, false)
        yield signOutFirebase()
      }
    }
  }),

  updateFirebaseDeviceToken: flow(function* (data) {
    Api.updateFirebaseDeviceToken({
      'device_token': data.deviceToken,
      'firebase_token': data.firebaseToken
    })
  })
})

const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'
const SECURE_STORAGE_USER_MOBILE = 'USER_MOBILE'
const SECURE_STORAGE_USER_SESSION_DATA = 'USER_SESSION_DATA'

const authUserDataActions = (self) => ({

  saveCredentials: async (username: string, password: string) => {
    const userCredentials = {
      username: username,
      password: Device.isDebug ? password : '',
    }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, Device.isRelease)) || []
    const credentialListToSave = [
      userCredentials,
      ...credentialListFromStorage.filter(item => item.username.toLowerCase() !== username.toLowerCase()),
    ]
    await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, Device.isRelease)
  },

  saveMobile: async (mobile: string) => {
    const userMobile = {
      mobile: mobile,
    }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_MOBILE, Device.isRelease)) || []
    const credentialListToSave = [
      userMobile,
      ...credentialListFromStorage.filter(item => item.mobile.toLowerCase() !== mobile.toLowerCase()),
    ]
    await Storage.save(SECURE_STORAGE_USER_MOBILE, credentialListToSave, Device.isRelease)
  },

  getLastMobile: async (): Promise<string> => {
    const credentialListFromStorage = await Storage.load(SECURE_STORAGE_USER_MOBILE, Device.isRelease)
    return credentialListFromStorage && credentialListFromStorage[0] ? credentialListFromStorage[0].mobile : ''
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
  },

})

const authUtil = (self) => ({
  makeFirebaseSession: flow(function* (customToken: string) {
    Sentry.addBreadcrumb(`Trying to create firebase session`)
    const session = yield getFirebaseInstance().auth().signInWithCustomToken(customToken)
    Sentry.addBreadcrumb(`Firebase session created : ${JSON.stringify(session?.user?.providerData)}`)
    return !!session?.user
  }),

  validateResponse: (resp) => {
    // check for the api version
    if (!(resp.api_code <= SUPPORTED_API_CODE_MAX && resp.api_code >= SUPPORTED_API_CODE_MIN)) {
      self.rootStore.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: `API VERSION not supported ${resp.api_code}, should be <=${SUPPORTED_API_CODE_MAX} and >=${SUPPORTED_API_CODE_MIN}`,
      }, { translate: false })
      return false
    }
    // check for the API status
    return resp?.status === API_OK ? resp : { error: resp }
  },

  handleError: (apiError, defaultError, sentryLogText = '') => {
    const code = 'code' in apiError ? apiError?.code : apiError?.errCode
    self.rootStore.showApiError({
      error: {
        code: typeof code !== 'undefined' ? code : ERROR_CODES.SDK_API_UNKNOWN_SERVER_ERROR,
        message: apiError?.errMessage || '',
      },
      defaultError,
      sentryLogText: sentryLogText || defaultError,
      snackbarOptions: {
        priority: ToasterPriority.HIGH
      }
    })
  },

  sendOTP: flow(function* (request: SendOtp, isProtected = true, dontHandleError) {
    Sentry.addBreadcrumb(`Sending OTP to user`)
    const commonParams = yield getCommonParams()
    const location = yield AppGeoLocation.getGeoCoordinates()
    const result = yield Api.postUserSendOTP({ body: { ...request, ...commonParams, ...{ "location": location } }, isProtected })
    const response = self.validateResponse(result.msg)
    Sentry.addBreadcrumb(`Sending OTP response : ${JSON.stringify(response)}`)
    if (dontHandleError) {
      return response
    } else {
      if (!response?.error) {
        return response
      } else {
        self.handleError(response?.error, 'sendOTP')
        return false
      }
    }
  }),
})

const authSignupInCreds = (self) => ({
  /**
   * Signs in the user with the credentials
   * Makes the Firebase session
   * and updates the context for the react application
   *
   * user will be Authenticated using the Credentials
   *
   * If Mfa is required by the process, returns MFA as Observable value
   * Automatically sends the OTP to the user, if server supports custom MFA is supported
   *
   * if server supports both , defaults to the DEFAULT_MFA value
   *
   * If server doesnt support the firebase MFA , and firebase object is present throws as error
   *
   * todo add all the possible errors list here which can be thrown by the  API call here
   * @param {SignInCredentials} creds
   *
   * @return {Observable<boolean>}
   * */
  signInCreds: flow(function* (creds: any) {
    try {
      if (
        (creds.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') ||
        (creds.firebase_token && SERVER_MFA_SUPPORT === 'custom')
      ) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.apiNotImplemented' })
        return false
      }
      Sentry.addBreadcrumb(`Trying to sign-in using creds`)
      const result = yield Api.postUserSignInCreds(creds)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        Sentry.addBreadcrumb(`Sign-in using creds success`)
        return self.makeFirebaseSession(response.data)
      } else {
        const err = response.error
        switch (err?.errCode) {
          case 100: {
            // get the data from response
            const data: signInMfaRequiredType = err.data
            // check server support for Custom MFA
            // check the default set
            if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
              if (!data) {
                self.rootStore.showApiError({
                  error: {
                    code: ERROR_CODES.SDK_API_UNKNOWN_SERVER_ERROR,
                  },
                  defaultError: 'signInCredsUserInfo',
                  sentryLogText: 'signInCredsUserInfo',
                  snackbarOptions: {
                    priority: ToasterPriority.HIGH
                  }
                })
              }
              const mfaChannels: MfaChannels = { phno: data.phno, for_app: Device.appGroupType }
              // send new observable back to the front en
              yield self.sendOTP({ 'mfa_channels': mfaChannels })
              return <SignUpFlowTypes>({ 'mfa_flow': 'CUSTOM_MFA', userInfo: data })
            } else
              // server doesn't support custom MFA , or the default is not set to custom
              // we are returning with MFA Flow
              return <SignUpFlowTypes>({ 'mfa_flow': 'FIREBASE_MFA', userInfo: data })
          }
          case ERROR_CODES.SDK_API_VERSION_NOT_SUPPORTED:
          case 422089:
          case 124: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: err.errCode })
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: errorText,
            }, { translate: false, priority: ToasterPriority.HIGH })
            return err
          }
          default: {
            self.handleError(err, 'signInCreds')
            return err
          }
        }
      }
    } catch (err) {
      self.handleError(err, 'signInCreds')
      return err
    }
  }),
})

const authSignUpInOTP = (self) => ({
  signInOtp: flow(function* (signInOtp: SignInOtp) {
    try {
      // check the server support for MFA
      // do a preliminary check on the front END
      if (
        (signInOtp.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') ||
        (signInOtp.firebase_token && SERVER_MFA_SUPPORT === 'custom')
      ) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.apiNotImplemented' })
        return false
      }
      Sentry.addBreadcrumb(`Trying to sign-in using OTP`)
      const result = yield Api.postUserSignInOTP(signInOtp)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        Sentry.addBreadcrumb(`Sign-in sign-in OTP success`)
        return self.makeFirebaseSession(response.data)
      } else {
        const apiError = response.error
        switch (apiError?.errCode) {
          case ERROR_CODES.OTP_LIMIT_EXCEED: // Otp verification exceeded
          case ERROR_CODES.OTP_EXPIRED: // Otp expired
          case 101: // Invalid OTP entered
          {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: errorText,
            }, { translate: false, priority: ToasterPriority.HIGH })
            return apiError
          }
          default: {
            // Show error message and redirect back user to parent screen
            self.handleError(apiError, 'signInOtpFailed', 'signInOtp')
            return apiError
          }
        }
      }
    } catch (apiError) {
      self.handleError(apiError, 'signInOtpFailed', 'signInOtp')
      return apiError
    }
  }),
  signInSendOtp: flow(function* (phno: number, countryCode: string, isProtected = true) {
    try {
      // check server support for Custom MFA
      // check the default set
      if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
        const mfaChannels: MfaChannels = { phno: { 'number': phno, 'country_code': countryCode }, for_app: Device.appGroupType }
        Sentry.addBreadcrumb(`Sending OTP for sign-in mfaChannels : ${JSON.stringify(mfaChannels)}`)
        const apiStatus = yield self.sendOTP({ 'mfa_channels': mfaChannels }, isProtected, true)
        if (!apiStatus?.error) {
          Sentry.addBreadcrumb(`Sending OTP for sign-in success`)
          return ({ 'mfa_flow': 'CUSTOM_MFA' })
        } else {
          const error = apiStatus.error
          switch (error?.errCode) {
            case ERROR_CODES.SDK_API_VERSION_NOT_SUPPORTED:
            case 124: {
              const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: error.errCode })
              self.rootStore.ToasterStore.showSnackbar({
                status: SNACKBAR_STATUS.ERROR,
                error: errorText,
              }, { translate: false, priority: ToasterPriority.HIGH })
              return error
            }
            default: {
              self.handleError(error, 'signInSendOtp')
              return error
            }
          }
        }
      } else {
        // server doesn't support custom MFA , or the default is not set to custom
        // we are returning with MFA Flow
        return ({
          'mfa_flow': 'FIREBASE_MFA',
        })
      }
    } catch (error) {
      self.handleError(error, 'signInSendOtp')
      return error
    }
  }),
  signUpOtp: flow(function* (signUpOtp: SignUpOtp) {
    try {
      // check the server support for MFA
      // do a preliminary check on the front END
      if (
        (signUpOtp.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') ||
        (signUpOtp.firebase_token && SERVER_MFA_SUPPORT === 'custom')
      ) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.apiNotImplemented' })
        return false
      }
      Sentry.addBreadcrumb(`Trying to signup using OTP`)
      const result = yield Api.postUserSignupOTP(signUpOtp)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        Sentry.addBreadcrumb(`Signup using OTP success`)
        return self.makeFirebaseSession(response.data)
      } else {
        const apiError = response.error
        switch (apiError?.errCode) {
          case 100: {
            // check server support for Custom MFA
            // check the default set
            if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
              const mfaChannels: MfaChannels = {
                phno: signUpOtp.phno,
                for_app: Device.appGroupType
              }
              // send new observable back to the front en
              yield self.sendOTP({ 'mfa_channels': mfaChannels }, false)
              return <SignUpFlowTypes>({ 'mfa_flow': 'CUSTOM_MFA' })
            } else
              // server doesn't support custom MFA , or the default is not set to custom
              // we are returning with Firebase MFA Flow
              return <SignUpFlowTypes>({ 'mfa_flow': 'FIREBASE_MFA', userInfo: { phno: signUpOtp.phno } })
          }
          case 122: {
            if (apiError.data && apiError.data.length !== 0) {
              const error = {}
              apiError.data.forEach(field => {
                if (field === 'username') {
                  error['username'] = 'This username is already taken. Try a different one'
                } else if (field === 'phno') {
                  error['phno'] = 'Mobile no. already registered. Please try to log in'
                } else {
                  self.handleError(apiError, 'signUpOtpFailed', 'signUpOtp')
                }
              })
              return ({ ...apiError, validationErrors: error })
            }
            return apiError
          }
          case ERROR_CODES.ALREADY_GOT_REFER_BENEFITS:
          case ERROR_CODES.REFER_FROM_SAME_DEVICE: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: errorText,
            }, { translate: false, priority: ToasterPriority.HIGH })
            return apiError
          }
          default: {
            self.handleError(apiError, 'signUpOtpFailed', 'signUpOtp')
            return apiError
          }
        }
      }
    } catch (apiError) {
      self.handleError(apiError, 'signUpOtpFailed', 'signUpOtp')
      return apiError
    }
  }),
})

const activateLegacyUser = (self) => ({
  sendOtpLegacyUser: flow(function* (creds: ActivateSendOtp) {
    if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
      try {
        Sentry.addBreadcrumb(`Activate legacy user sending OTP`)
        const result = yield Api.postLegacyUserActivateSendOTP(creds)
        if (result.msg.status !== API_OK) {
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: result.msg.errMessage,
          }, { translate: false })
          return result.msg.errCode
        } else {
          Sentry.addBreadcrumb(`Activate legacy user sending OTP success`)
          return result.msg
        }
      } catch (apiError) {
        self.handleError(apiError, 'activateLegacyUserOtpFailed', 'activateLegacyUserOtp')
        return apiError.errCode
      }
    }
  }),

  initLegacyUser: flow(function* (creds: ActivateLegacy) {
    try {
      const result = yield Api.postLegacyUserActivateInit(creds)
      if (result.msg.status === API_OK) {
        return result.msg
      } else {
        if (result.msg?.errCode === 45444) {
          return result.msg.errCode
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            status: SNACKBAR_STATUS.ERROR,
            error: result.msg.errMessage,
          }, { translate: false })
          Sentry.log(`${'initLegacy'}: ${JSON.stringify({
            code: result.msg?.errCode,
            message: result.msg?.errMessage,
          })}`)
          return result.msg.errCode
        }
      }
    } catch (err) {
      self.handleError(err, 'initLegacyUserFailed', 'initLegacyUser')
    }
  }),
  updateActivateLegacyUser: flow(function* (creds, userInfo, otp: string, extras?) {
    try {
      const payload: ActivateUpdate = {
        'userKey': creds.userKey,
        'pass': creds.pass,
        'key_type': creds.key_type,
        'mfa_code': otp,
        'nonce': userInfo.nonce,
        'transaction_key': userInfo.transaction_key,
        'user_id': userInfo.user_id,
        'mfa_channels': {
          'phno': {
            'number': userInfo.phno.number,
            'country_code': userInfo.phno.country_code,
          },
          'email': userInfo.email,
        },
      }
      if (extras) payload.extras = extras
      const result = yield Api.postLegacyUserActivateUpdate(payload)
      if (result.msg.status === API_OK) {
        return self.makeFirebaseSession(result.msg.data)
      } else {
        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: result.msg.errMessage,
        }, { translate: false })
        return result.msg.errCode
      }
    } catch (err) {
      self.handleError(err, 'updateLegacyUserFailed', 'updateLegacyUser')
    }
  }),

})

const userPassword = (self) => ({
  updatePassword: flow(function* (creds: UpdatePass) {
    try {
      const result = yield Api.postUpdatePassword(creds)
      if (result.msg.status === API_OK) {
        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'authApi.resetPasswordSuccess',
        })
        return true
      } else {
        switch (result.msg?.errCode) {
          case ERROR_CODES.INVALID_CREDENTIALS: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.changePasswordInvalidCurrentPassword',
            })
            Sentry.log(`${'updatePassword'}: ${JSON.stringify({
              code: result.msg?.code,
              message: 'Invalid current password',
            })}`)
            return result.msg.errCode
          }
          default: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: result.msg.errMessage,
            })
            return result.msg.errCode
          }
        }
      }
    } catch (apiError) {
      self.handleError(apiError, 'updatePasswordFailed', 'updatePassword')
    }
  }),

  forgetPassword: flow(function* (creds: ForgetPassword) {
    try {
      Sentry.addBreadcrumb(`Sending forgot password request`)
      const result = yield Api.putForgetPassword(creds)
      if (result.msg.status === API_OK) {
        Sentry.addBreadcrumb(`Forgot password request success`)
        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'authApi.resetPasswordSuccess',
        })
        return true
      } else {
        Sentry.log(`${'forgetPassword'}: ${JSON.stringify({
          code: result.msg?.errCode,
          message: result.msg?.errMessage,
        })}`)
        switch (result.msg?.errCode) {
          case ERROR_CODES.OTP_LIMIT_EXCEED: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.otpVerificationExceeded',
            })
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_EXPIRED: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.otpExpired',
            })
            return result.msg.errCode
          }
          case ERROR_CODES.INVALID_CREDENTIALS: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.changePasswordInvalidCurrentPassword',
            })
            return result.msg.errCode
          }
          default: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: result.msg.errMessage,
            }, { translate: false })
            return result.msg.errCode
          }
        }
      }
    } catch (apiError) {
      self.handleError(apiError, 'forgetPasswordFailed', 'forgetPassword')
    }
  }),

  changePassword: flow(function* (creds: ChangePassword) {
    try {
      const result = yield Api.putChangePassword(creds)
      if (result.msg.status === API_OK) {
        self.rootStore.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.SUCCESS,
          error: 'accountApi.changePasswordSuccess',
        })
        return true
      } else {
        Sentry.log(`${'changePassword'}: ${JSON.stringify({
          code: result.msg?.errCode,
          message: result.msg?.errMessage,
        })}`)
        switch (result.msg?.errCode) {
          case 422036: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.changePasswordInvalidCurrentPassword',
            })
            return result.msg.errCode
          }
          case 422037: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.samePassword',
            })
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_INCORRECT: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.forgotPasswordWrongOtp',
            })
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_LIMIT_EXCEED: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.otpVerificationExceeded',
            })
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_EXPIRED: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.otpExpired',
            })
            return result.msg.errCode
          }
          case ERROR_CODES.INVALID_TOKEN: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'authApi.authTokenExpired',
            })
            return result.msg.errCode
          }
          case ERROR_CODES.INVALID_PASSWORD: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.invalidNewPassword',
            })
            return result.msg.errCode
          }
          default: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.changePasswordFailed',
            })
            return result.msg.errCode
          }
        }
      }
    } catch (apiError) {
      self.handleError(apiError, 'changePasswordFailed', 'changePassword')
    }
  }),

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
  .actions(authUtil)
  .actions(authSignupInCreds)
  .actions(userPassword)
  .actions(activateLegacyUser)
  .actions(authSignUpInOTP)

export interface AuthStore extends Instance<typeof AuthStoreModel> {}
