import { flow, Instance, types } from 'mobx-state-tree'
import includes from 'lodash/includes'

import {
  addLoginEvent,
  Device,
  FlowType,
  getAppInstanceId,
  getCommonParams,
  getGameLoginLocationCheckParams,
  getGameLoginParams,
  getSignInParams,
  parseBool,
  parseJwt,
  SignInMethods,
  Storage,
  TRACK_EVENTS,
  trackEventCleverTap,
} from '@utils'
import { ACTIVE_AVATAR, SNACKBAR_STATUS, SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import {
  Api,
  API_OK,
  ApiService,
  ChatBot,
  ERROR_CODES,
  ErrorHandler,
  Firestore,
  Logger,
  SfsConnector,
  updateFirebaseConfig,
} from '@services'
import { translate } from '@translate'
import { config } from '@config'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../extensions/with-root-store'
import {
  getFirebaseCustomClaimsUserId,
  getFirebaseInstance,
  getFirebaseUser,
  initFirebase,
  signOutFirebase,
} from '../../services/firebase-oauth/react-hooks/firebase-config'
import { DEFAULT_MFA, SERVER_MFA_SUPPORT, SUPPORTED_API_CODE_MAX, SUPPORTED_API_CODE_MIN } from '../../services/firebase-oauth/config'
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
import { getAvatarIcon } from '@assets'

const authProps = {
  avatarId: types.optional(types.maybeNull(types.number), 1),
  activeAvatar: types.optional(types.maybeNull(types.string), ACTIVE_AVATAR.INTERNAL),
  avatarExternalImage: types.optional(types.maybeNull(types.string), ''),
  userNickname: types.optional(types.string, ''),
  /** tutorialShow is added - To show Welcome screen to new user specific to tutorial */
  tutorialShow: false
}

const authInstance = () => ({
  sessionId: null,
  userId: null,
  isVerified: false,
  isLoggedIn: false,
  isGameLoggedIn: false,
  autoLogout: false,
  userBalance: 0,
  userLevel: 'Bronze',
  totalPlayersOGE: 0,
  totalPlayersNGE: 0,
  userPromoBalance: 0,
  isLocationAllowed: true,
  isDeviceParamsAllowed: true,
  referralCode: '',
  autoOpenTrueCallerModal: true,
  ogeLoginError: {
    isError: false,
    errorMessage: ""
  },
})

const authViews = (self: any) => ({
  get avatarImage() {
    return getAvatarIcon(self.avatarId, self.rootStore)
  },

  get user() {
    return getFirebaseInstance()?.auth()?.currentUser
  },

  get totalPlayers() {
    return self.totalPlayersOGE + self.totalPlayersNGE
  },
  get checkGameSession() {
    return !self.isGameLoggedIn && self.rootStore.BiometricsStore.isBiometricVerified
  },
})

interface LobbyConnectionParams {
  gameAuthToken: string
  gameUserId: number
  userSessionData: ObjectType
  autoLogin?: boolean
}

// An example of switching auth methods
const authSessionActions = (self: any) => ({
  init: flow(function* () {
    yield initFirebase()
    Firestore.init(self.rootStore) // Initialize FirestoreService
  }),

  login: flow(function* () {
    const completed = yield self.check(true, false)
    if (!completed?.success) {
      // Failed to connect to game
      // Sign out from firebase
      yield signOutFirebase()
      return false
    }
    return true
  }),

  checkFirebaseSession: flow(function* (force = false, autoLogin = true) {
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
        ApiService.getInstance().setAuthToken(firebaseIdToken)
        updateFirebaseConfig()
        if (autoLogin) addLoginEvent(SignInMethods.AutoLogin)
        self.userId = Number(user.uid)
        self.isLoggedIn = true
        self.isGameLoggedIn = false
        self.autoLogout = false
        self.isVerified = true

        return { success: true }
      } catch (error) {
        ErrorHandler.log(`checkFirebaseSession failed :${error}`)
        if (error?.code === 'auth/user-token-expired') {
          // Token expired/invalidated from backend, showing custom message
          self.rootStore.ToasterStore.showSnackbar(
            {
              status: SnackbarStatus.ERROR,
              error: 'authApi.authTokenExpired',
            },
            { priority: ToasterPriority.HIGH },
          )
        } else if (error?.code === 'auth/network-request-failed') {
          return { success: false, networkError: true }
        } else if (!Device.isRelease && error.message) {
          self.rootStore.ToasterStore.showSnackbar(
            {
              status: SnackbarStatus.ERROR,
              error: error.message,
            },
            { translate: false, duration: SnackbarDuration.LONG, priority: ToasterPriority.HIGH },
          )
        } else {
          self.rootStore.ToasterStore.showSnackbar(
            {
              status: SnackbarStatus.ERROR,
              error: 'authApi.getGameTokenFailed',
            },
            { priority: ToasterPriority.HIGH },
          )
        }
        yield self.reset(true, false)
        yield signOutFirebase()
        return { success: false }
      }
    }
    return { success: false }
  }),

  updateTotalPlayersOGE: (value:number) => {
    if (self.totalPlayersOGE !== value) {
      self.totalPlayersOGE = value
    }
  },

  setOGELoginError: (value: boolean, message: string) => {
    self.ogeLoginError = {
      isError: value,
      errorMessage: message
    }
  },

  checkSessionAndLocation: flow(function* () {
    const checkSession = yield self.checkPokerSession(true, true)
    if (checkSession?.networkError) {
      self.setOGELoginError(true, checkSession?.errorMessage || translate(`emptyStateMessages.noInternetAvailable2`))
    } else if (!checkSession?.success) {
      self.setOGELoginError(true, checkSession?.errorMessage || translate(`emptyStateMessages.somethingWentWrong`))
    } else if (checkSession?.success) {
      self.setOGELoginError(false, '.')
      !Device.isDebug && Device.isFull && self.checkUserLocation()
    } else {
      self.setOGELoginError(true, checkSession?.errorMessage || translate(`emptyStateMessages.somethingWentWrong`))
    }
  }),

  getTotalPlayersNGE: flow(function* () {
    const gameData = yield Firestore.getGlobalGameData()
    if (gameData) {
      self.totalPlayersNGE = gameData.total_players || 0
    }
  }),

  checkUserLocation: flow(function* () {
    const params = yield getGameLoginLocationCheckParams(self.sessionId)
    ErrorHandler.addBreadcrumb(`AuthStore::checkUserLocation - Sending request for location check`)
    const locationResult = yield Api.gameLoginLocationCheck(params)
    ErrorHandler.addBreadcrumb(`AuthStore::checkUserLocation, data: ${JSON.stringify(locationResult)}`)
    if (locationResult?.kind === 'ok') {
      const isLocationAllowed = locationResult?.msg?.isLocationAllowed
      const isDeviceParamsAllowed = locationResult?.msg?.isDeviceParamsAllowed
      self.isLocationAllowed = isLocationAllowed
      self.isDeviceParamsAllowed = isDeviceParamsAllowed
    } else {
      ErrorHandler.log(`AuthStore::checkUserLocation - Location check request failed`)
    }
  }),

  joinMainLobby: flow(function* () {
    const sfsConnector = self.env.getSfsLobbyConnector()
    self.rootStore.setSfsMainLobbyConnector(sfsConnector)
    try {
      yield sfsConnector.makeConnectionToServer(self.userNickname, yield self.getFirebaseIdToken())
      if (sfsConnector.listeners('lobby-auto-logout').length === 0) {
        sfsConnector.on('lobby-auto-logout', self.eject)
      }
      return sfsConnector
    } catch (error) {
      ErrorHandler.log(`AuthStore::joinMainLobby - error: ${error}`)
    }
  }),

  connectMainLobbyOGE: flow(function* (params: LobbyConnectionParams) {
    const { gameAuthToken, gameUserId, autoLogin, userSessionData = false } = params

    if (gameAuthToken) {
      const lobbyConnector = self.env.getLobbyConnector({ SESSION_ID: gameAuthToken, USER_ID: Number(gameUserId), URL: `${config.OLD_LOBBY}` })
      self.rootStore.setLobbyConnector(lobbyConnector)

      lobbyConnector.removeAllListeners('error')
      lobbyConnector.on('error', async (data: any) => {
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - Error in connecting Main lobby, gameUserId: ${gameUserId}, data: ${JSON.stringify(data)}`)
        if (data?.type === 'TransportError') {
          lobbyConnector.connect()
        } else {
          await self.clearUserSession()
          lobbyConnector && lobbyConnector.disconnect()
          if (autoLogin && includes(data, 'Invalid Session')) {
            // Auto login on 'Invalid Session' error and 'Transport Error'
            self.reset()
            return await self.checkPokerSession(false, true)
          } else {
            self.reset(true, false)
            ErrorHandler.log(`AuthStore::connectMainLobbyOGE - Main Lobby connection failed`)
            return { success: false, message: translate('authApi.lobbyConnectionError') }
          }
        }
      })

      lobbyConnector.detachEventHandler()
      lobbyConnector.attachEventHandler((_type: any, event: string, data: any) => {
        if (event === 'lobby-auto-logout') {
          self.eject()
        } else if (event === 'update-total-players-count') {
          try {
            self.updateTotalPlayersOGE(data?.totalPlayers || 0)
          } catch (error) {
            Logger.log(error)
          }
        }
      })
      try {
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - Trying to connect Main lobby for user, gameUserId: ${gameUserId}`)
        yield lobbyConnector.connect()
        self.rootStore.PokerTables.reconnectTables()
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - Main Lobby connected Successfully for user, gameUserId: ${gameUserId}`)
      } catch (error) {
        ErrorHandler.log(`AuthStore::connectMainLobbyOGE - Main Lobby connection failed, error: ${error}`)
        lobbyConnector?.disconnect()
        return { success: false, message: translate('authApi.lobbyConnectionFailed') }
      }

      try {
        const userInfo = yield lobbyConnector.getUserInfo(Device.appType, gameAuthToken, 2, 1, gameAuthToken, 1)
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - Got user info from response, gameUserId: ${gameUserId}, data :${JSON.stringify(userInfo)}`)
        if (userInfo.success) {
          self.userBalance = userInfo.userBalance
          self.totalPlayersOGE = userInfo.totalPlayers
          // self.rootStore.PokerTables.setSettingsData(userInfo)
          ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - Got user info from Main lobby`)
        } else {
          ErrorHandler.log(`AuthStore::connectMainLobbyOGE - Get user info failed`)
          return { success: false, message: translate('authApi.getUserInfoFailed') }
        }
      } catch (error) {
        ErrorHandler.log(`AuthStore::connectMainLobbyOGE - Get user info failed, gameUserId: ${gameUserId}, error: ${error}`)
        return { success: false, message: translate('authApi.getUserInfoFailed') }
      }

      self.userId = Number(gameUserId)
      self.sessionId = gameAuthToken
      self.autoLogout = false
      self.isVerified = true

      yield self.saveUserSession(userSessionData)
      return { success: true }
    }

    return { success: false }
  }),

  connectMainOFCLobbyOGE: flow(function* (params: LobbyConnectionParams) {
    const { gameAuthToken, gameUserId, userSessionData } = params

    if (gameAuthToken) {
      const ofcLobbyConnector = self.env.getLobbyConnectorOFC({ SESSION_ID: gameAuthToken, USER_ID: Number(gameUserId), URL: `${config.OFC_LOBBY}` })

      self.rootStore.setLobbyOfcConnector(ofcLobbyConnector)

      ofcLobbyConnector.removeAllListeners('error')
      ofcLobbyConnector.on('error', async (data: any) => {
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainOFCLobbyOGE - Error in connecting OFC lobby, gameUserId: ${gameUserId}, data: ${JSON.stringify(data)}`)
        if (data?.type === 'TransportError') {
          ofcLobbyConnector.connect()
        } else {
          await self.clearUserSessionOFC()
          ofcLobbyConnector?.disconnect()
          ErrorHandler.log(`AuthStore::connectMainOFCLobbyOGE - OFC Lobby connection failed`)
        }
      })

      ofcLobbyConnector.detachEventHandler()
      ofcLobbyConnector.attachEventHandler((_type: any, event: string, data: any) => {
        if (event === 'lobby-auto-logout') {
          self.eject()
        } else if (event === 'update-total-players-count') {
          try {
            self.updateTotalPlayersOGE(data?.totalPlayers || 0)
          } catch (error) {
            Logger.log(error)
          }
        }
      })
      try {
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainOFCLobbyOGE - Trying to connect OFC lobby for user, gameUserId: ${gameUserId}`)
        yield ofcLobbyConnector.connect()
        self.rootStore.PokerTables.reconnectTables()
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainOFCLobbyOGE - OFC Lobby connected Successfully for user, gameUserId: ${gameUserId}`)
      } catch (error) {
        ErrorHandler.log(`AuthStore::connectMainOFCLobbyOGE - OFC Lobby connection failed, error: ${error}`)
        ofcLobbyConnector?.disconnect()
        return { success: false, message: translate('authApi.lobbyConnectionFailed') }
      }

      try {
        const userInfo = yield ofcLobbyConnector.getUserInfo(Device.appType, gameAuthToken, 2, 1, gameAuthToken, 1)
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainOFCLobbyOGE - Got user info from response, gameUserId: ${gameUserId}, data :${JSON.stringify(userInfo)}`)
        if (userInfo.success) {
          ErrorHandler.addBreadcrumb(`AuthStore::connectMainOFCLobbyOGE - Got user info from OFC lobby`)
        } else {
          ErrorHandler.log(`AuthStore::connectMainOFCLobbyOGE - Get user info failed`)
          return { success: false, message: translate('authApi.getUserInfoFailed') }
        }
      } catch (error) {
        ErrorHandler.log(`AuthStore::connectMainOFCLobbyOGE - Get user info failed, gameUserId: ${gameUserId}, error: ${error}`)
        return { success: false, message: translate('authApi.getUserInfoFailed') }
      }

      yield self.saveUserSessionOFC(userSessionData)
      return { success: true }
    }

    return { success: false }
  }),

  checkPokerSessionOFC: flow(function* () {
    if (!self.env.lobbyConnectorOFC || !self.env.lobbyConnectorOFC.isConnected) {
      const user = yield getFirebaseUser()
      const gameUserId = yield getFirebaseCustomClaimsUserId(user)
      if (gameUserId) {
        ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSessionOFC - Got gameUserId from firebase, gameUserId: ${gameUserId}`)

        const userSessionData = yield self.getUserSessionOFC()
        let gameAuthTokenOFC = userSessionData?.['game_auth_token_ofc']

        if (!gameAuthTokenOFC) {
          const gameLoginParams = yield getGameLoginParams()
          const gameTokenResponseOFC = yield Api.gameLogin({ ...gameLoginParams, is_ofc: true })

          if (gameTokenResponseOFC?.kind === 'ok' && gameTokenResponseOFC?.msg?.['game_auth_token']) {
            ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSessionOFC - Got OFC game token for user, gameUserId: ${gameUserId}`)
            if (userSessionData) userSessionData['game_auth_token_ofc'] = gameTokenResponseOFC.msg?.['game_auth_token']
            gameAuthTokenOFC = gameTokenResponseOFC.msg?.['game_auth_token']
          } else {
            ErrorHandler.log(`AuthStore::checkPokerSessionOFC - OFC Game token not present for user, gameUserId: ${gameUserId}, response: ${JSON.stringify(gameTokenResponseOFC)}`)
            return { success: false, message: translate('authApi.getGameTokenNotPresent') }
          }
        }
        self.connectMainOFCLobbyOGE({ gameAuthToken: gameAuthTokenOFC, gameUserId, userSessionData })
      }
    }
    return { success: true }

  }),

  checkPokerSession: flow(function* (force = false, autoLogin = true) {
    ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSession - force: ${force}, autoLogin: ${autoLogin}`)
    const user = yield getFirebaseUser()
    if (!self.isVerified || force) {
      self.isVerified = false

      const gameUserId = yield getFirebaseCustomClaimsUserId(user)
      if (gameUserId) {
        ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSession - Got gameUserId from firebase, gameUserId: ${gameUserId}`)
        if (
          !self.env.lobbyConnector ||
          !self.env.lobbyConnector.isConnected ||
          !self.env.sfsConnector.sfs?.isConnected ||
          !self.env.sfsConnector.isConnected
        ) {
          // Firebase user is presents and user signed in using custom token
          self.rootStore.PokerTables.disconnectTables()

          try {
            // Might throw error [auth/user-token-expired], in case of backend invalidate the auth token
            const firebaseIdToken = yield user.getIdToken(force)
            ApiService.getInstance().setAuthToken(firebaseIdToken) // Initialize ApiService
            updateFirebaseConfig()
            let userSessionData = null
            let gameLoginParams = null
            let gameAuthToken = ''
            if (!force) {
              // Get game auth token from async storage
              userSessionData = yield self.getUserSession()
              gameAuthToken = userSessionData?.['game_auth_token']
            }

            if (!gameAuthToken) {
              gameLoginParams = yield getGameLoginParams()
              const gameTokenResponse = yield Api.gameLogin(gameLoginParams)

              if (gameTokenResponse?.kind === 'ok' && gameTokenResponse?.msg?.['game_auth_token']) {
                ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSession - Got game token for user, gameUserId: ${gameUserId}`)
                userSessionData = gameTokenResponse.msg
                gameAuthToken = userSessionData['game_auth_token']
                self.userNickname = userSessionData?.['user_details']?.['username']
                self.isGameLoggedIn = true

                const { autoMuck, showHandStrength, autoTopUpData, buyInPreference } = gameTokenResponse.msg
                const settingsData = {
                  autoMuck: parseBool(autoMuck),
                  showHandStrength: parseBool(showHandStrength),
                  isDefaultBuyInAllowed: parseBool(buyInPreference?.isDefaultBuyInAllowed),
                  defaultBuyInPct: parseInt(buyInPreference?.buyInPercentage),
                  isAutoTopUpAllowed: parseBool(autoTopUpData?.isAutoTopUpAllowed),
                  autoTopUpStakeThreshold: parseInt(autoTopUpData?.autoTopUpStakeThreshold),
                  autoTopUpValue: parseInt(autoTopUpData?.autoTopUpValue)
                }

                self.rootStore.PokerTables.setSettingsData(settingsData)
              } else {
                ErrorHandler.log(`AuthStore::checkPokerSession - Game token not present for user, gameUserId: ${gameUserId}, response: ${JSON.stringify(gameTokenResponse)}`)
                self.isGameLoggedIn = false
                yield self.clearUserSession()
                return { success: false, message: translate('authApi.getGameTokenNotPresent') }
              }
            } else {
              self.isGameLoggedIn = true
            }

            // check session validity for OFC
            self.checkPokerSessionOFC()
            // connect to Main lobby
            yield self.connectMainLobbyOGE({ gameAuthToken, gameUserId, autoLogin, userSessionData })

          } catch (error) {
            let errorMessage: string
            let networkError = false
            ErrorHandler.log(`AuthStore::checkPokerSession - Get game token failed for user, gameUserId: ${gameUserId}, error: ${error}`)
            if (error?.code === ERROR_CODES.CUSTOM_API_TIMEOUT_ERROR) {
              errorMessage = translate('authApi.networkError')
              networkError = true
            } else if (error?.code === 'auth/user-token-expired') {
              // Token expired/invalidated from backend, showing custom message
              errorMessage = translate('authApi.authTokenExpired')
            } else if (!Device.isRelease && error.message) {
              errorMessage = error.message
            } else {
              errorMessage = translate('authApi.getGameTokenFailed')
            }
            return { success: false, errorMessage, networkError }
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
    return yield self.checkFirebaseSession(force, autoLogin)
  }),

  getUserBalance: flow(function* () {
    const listener = (_type: any, _event: any, data: { realTotalBalance: any; realPromoBalance: any }) => self.setUserBalance(data.realTotalBalance, data.realPromoBalance)
    const unsubscribe = self.env.lobbyConnector.attachEventHandler(listener, 'lobby-refresh-balance')
    yield self.env.lobbyConnector.getUserBalance(1)
    return unsubscribe
  }),

  setReferralCode: flow(function* (code: string) {
    self.referralCode = code
  }),

  clearUserSchoolSessionData: flow(function* () {
    self.rootStore.PokerSchoolStore.clearUserSchoolData()
  }),

  clearUserSessionData: () => {
    try {
      self.rootStore.AppStateStore.setOutageDismissedScreens([])
      self.rootStore.AppStateStore.setNudgeModalData([])
      self.rootStore.AppStateStore.setCompletedTxnNudgeModalData([])
      self.rootStore.PaymentStore.clearPaymentData()
      self.rootStore.CashierStore.clearCashierData()
      self.rootStore.UserStore.clearUserData()
      self.rootStore.FTDBonusStore.clearFtdData()
      self.rootStore.WalletTransactionStore.clearTransactionsData()
      self.rootStore.OfcRewardsStore.clearRewardData()
      self.rootStore.PaymentStore.clearPaymentData()
      self.rootStore.OtpStore.clearOtpData()
      self.rootStore.BiometricsStore.toggleBiometrics(false, false)
      self.rootStore.PokerTables.exitAllTables(false)
      self.rootStore.HomeCashGamesGroupsStore.clearSelectedCashGameFilters()
      self.rootStore.HomeTourneysListStore.clearSelectedTourneyFilter()
      self.rootStore.HomeSitAndGoListStore.clearSelectedSngFilters()
      self.rootStore.BadBeatCounterStore.resetBadBeatCounterData(true)
      self.rootStore.MissionsStore.clearMissionsData()
      self.rootStore.AppInboxStore.resetStore()
      self.rootStore.PokerTables.clearPlayerNotes()
    } catch (error) {
      Logger.log(error)
    }
  },

  logout: flow(function* () {
    ChatBot.logout()

    self.clearUserSessionData()
    yield Firestore.resetUserData()

    yield self.rootStore.appResetSession()
    yield self.reset(true, false)

    if (Device.isSchool) {
      yield self.clearUserSchoolSessionData()
    }
    ApiService.getInstance().setAuthToken('')
    yield Api.gameLogout()
    // Logout from firebase
    yield signOutFirebase()
    self.env?.lobbyConnector?.logout()
    self.env?.lobbyConnectorOFC?.logout()
    self.env?.ngeMainLobbyConnector?.logout()
    Object.values(self.env?.sfsConnector).forEach((connector: SfsConnector) => {
      connector.logout()
    })

    self.env?.lobbyConnector?.disconnect()
    self.env?.lobbyConnectorOFC?.disconnect()
    self.env?.ngeMainLobbyConnector?.disconnect()
    Object.values(self.env?.sfsConnector).forEach((connector: SfsConnector) => {
      connector.disconnect()
    })

    delete self.env.lobbyConnector
    delete self.env.lobbyConnectorOFC
    delete self.env?.ngeMainLobbyConnector
    Object.keys(self.env?.sfsConnector).forEach((port) => {
      delete self.env.sfsConnector[port]
    })

    return true
  }),

  eject: flow(function* () {
    self.clearUserSessionData()

    yield self.rootStore.appResetSession()
    yield self.reset(true, true)
    yield signOutFirebase()
    self.env?.lobbyConnector?.disconnect()
    self.env?.lobbyConnectorOFC?.disconnect()
    Object.values(self.env?.sfsConnector).forEach((connector: SfsConnector) => {
      connector?.disconnect()
    })
    self.env?.ngeMainLobbyConnector?.disconnect()

    delete self.env?.lobbyConnector
    delete self.env?.lobbyConnectorOFC
    Object.keys(self.env?.sfsConnector).forEach((port) => {
      delete self.env?.sfsConnector[port]
    })
    delete self.env?.ngeMainLobbyConnector

    return true
  }),

  // Reset session validity e.g. when app is minimized
  reset: flow(function* (force = false, autoLogout = false) {
    self.isVerified = false
    self.referralCode = ''
    if (force) {
      self.sessionId = null
      self.userId = null
      self.isLoggedIn = false
      self.isGameLoggedIn = false
      self.autoLogout = autoLogout
      self.isVerified = true
      self.avatarId = 1
      self.activeAvatar = ACTIVE_AVATAR.INTERNAL
      self.avatarExternalImage = ''
      self.userNickname = ''
      self.isLocationAllowed = true
      self.isDeviceParamsAllowed = true
    }
  }),

  getFirebaseIdToken: flow(function* () {
    const user = yield getFirebaseUser()
    try {
      // Might throw error [auth/user-token-expired], in case of backend invalidate the auth token
      return yield user.getIdToken()
    } catch (error) {
      ErrorHandler.log(`AuthStore::getFirebaseIdToken - Get game token failed for user, error: ${error}`)
      if (error?.code === 'auth/user-token-expired') {
        // Token expired/invalidated from backend, showing custom message
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SnackbarStatus.ERROR,
            error: 'authApi.authTokenExpired',
          },
          { priority: ToasterPriority.HIGH },
        )
        yield self.clearUserSession()
        yield self.reset(true, false)
        yield signOutFirebase()
      }
    }
  }),

  updateFirebaseDeviceToken: (data: any) => {
    Api.updateFirebaseDeviceToken({
      device_token: data.deviceToken,
      firebase_token: data.firebaseToken,
    })
  },
})

const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'
const SECURE_STORAGE_USER_MOBILE = 'USER_MOBILE'
const SECURE_STORAGE_USER_SESSION_DATA = 'USER_SESSION_DATA'
const SECURE_STORAGE_USER_SESSION_DATA_OFC = 'USER_SESSION_DATA_OFC'

const authUserDataActions = (self: any) => ({
  saveCredentials: async (username: string, password: string) => {
    const userCredentials = {
      username,
      password: Device.isDebug ? password : '',
    }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, Device.isRelease)) || []
    const credentialListToSave = [
      userCredentials,
      ...credentialListFromStorage.filter((item: any) => item.username.toLowerCase() !== username.toLowerCase()),
    ]
    await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, Device.isRelease)
  },

  saveMobile: async (mobile: string) => {
    const userMobile = {
      mobile,
    }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_MOBILE, Device.isRelease)) || []
    const credentialListToSave = [
      userMobile,
      ...credentialListFromStorage.filter((item: any) => item.mobile.toLowerCase() !== mobile.toLowerCase()),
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
    const userCredentials = credentialList && credentialList.find((item: any) => item.username.toLowerCase() === username.toLowerCase())
    return userCredentials ? userCredentials.password : ''
  },

  saveUserSession: async (userSessionData: any) => {
    await Storage.save(SECURE_STORAGE_USER_SESSION_DATA, JSON.stringify(userSessionData), Device.isRelease)
  },

  saveUserSessionOFC: async (userSessionData: any) => {
    await Storage.save(SECURE_STORAGE_USER_SESSION_DATA_OFC, JSON.stringify(userSessionData), Device.isRelease)
  },

  getUserSession: async () => {
    const userSession = await Storage.load(SECURE_STORAGE_USER_SESSION_DATA, Device.isRelease)
    return userSession ? JSON.parse(userSession) : null
  },

  getUserSessionOFC: async () => {
    const userSession = await Storage.load(SECURE_STORAGE_USER_SESSION_DATA_OFC, Device.isRelease)
    return userSession ? JSON.parse(userSession) : null
  },

  clearUserSession: async () => {
    await Storage.remove(SECURE_STORAGE_USER_SESSION_DATA, Device.isRelease)
  },

  clearUserSessionOFC: async () => {
    await Storage.remove(SECURE_STORAGE_USER_SESSION_DATA_OFC, Device.isRelease)
  },

  setAvatarIcon: (avatarId: number) => {
    self.avatarId = avatarId
  },

  setActiveAvatar: (activeAvatar: ACTIVE_AVATAR) => {
    self.activeAvatar = activeAvatar
  },

  setAvatarExternalImage: (avatarExternalImage: string) => {
    self.avatarExternalImage = avatarExternalImage
  },

  setUserBalance: (balance: number, promoBalance: number) => {
    self.userBalance = balance
    self.userPromoBalance = promoBalance
  },

  setTutorialShow: (tutorialShow: boolean) => {
    self.tutorialShow = tutorialShow
  },

  saveUsername: (username: string) => {
    self.userNickname = username
  },

  setAutoOpenTrueCallerModal: (value: boolean) => {
    if (self.autoOpenTrueCallerModal !== value) {
      self.autoOpenTrueCallerModal = value
    }
  },
})

const authUtil = (self: any) => ({
  makeFirebaseSession: flow(function* (customToken: string) {
    ErrorHandler.addBreadcrumb(`AuthStore::makeFirebaseSession - Trying to create firebase session`)
    const session = yield getFirebaseInstance().auth().signInWithCustomToken(customToken)
    ErrorHandler.addBreadcrumb(`AuthStore::makeFirebaseSession - Firebase session created, data: ${JSON.stringify(session?.user)}`)
    return !!session?.user
  }),

  validateResponse: (resp: any) => {
    // check for the api version
    if (!(resp.api_code <= SUPPORTED_API_CODE_MAX && resp.api_code >= SUPPORTED_API_CODE_MIN)) {
      self.rootStore.ToasterStore.showSnackbar(
        {
          status: SNACKBAR_STATUS.ERROR,
          error: `API VERSION not supported ${resp.api_code}, should be <=${SUPPORTED_API_CODE_MAX} and >=${SUPPORTED_API_CODE_MIN}`,
        },
        { translate: false },
      )
      return false
    }
    // check for the API status
    return resp?.status === API_OK ? resp : { error: resp }
  },

  handleError: (apiError: { code: any; errCode: any; errMessage: any }, defaultError: any, sentryLogText = '') => {
    const code = apiError?.code ?? apiError?.errCode
    const dynamicValues = {}
    dynamicValues['API_MESSAGE_OTP'] = apiError?.errMessage || ''
    self.rootStore.onApiError({
      error: {
        code: code ?? ERROR_CODES.SDK_API_UNKNOWN_SERVER_ERROR,
        message: apiError?.errMessage || '',
      },
      dynamicValues,
      defaultError,
      sentryLogText: sentryLogText || defaultError,
      snackbarOptions: {
        priority: ToasterPriority.HIGH,
      },
    })
  },

  sendOTP: flow(function* (request: SendOtp, isProtected = true, dontHandleError) {
    ErrorHandler.addBreadcrumb(`AuthStore::sendOTP - Sending OTP to user`)
    const commonParams = yield getCommonParams()
    const result = yield Api.postUserSendOTP({ body: { ...request, ...commonParams }, isProtected })
    const response = self.validateResponse(result.msg)
    ErrorHandler.addBreadcrumb(`AuthStore::sendOTP - Got OTP response, data: ${JSON.stringify(response)}`)
    if (dontHandleError) {
      return response
    } else {
      if (!response?.error) {
        return response
      } else {
        ErrorHandler.log(`AuthStore::sendOTP - failed`)
        self.handleError(response?.error, 'sendOTP')
        return false
      }
    }
  }),
})

const authSignupInCreds = (self: any) => ({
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
      if ((creds.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') || (creds.firebase_token && SERVER_MFA_SUPPORT === 'custom')) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.apiNotImplemented' })
        return false
      }
      ErrorHandler.addBreadcrumb(`AuthStore::signInCreds - Trying to sign-in using creds`)
      const result = yield Api.postUserSignInCreds(creds)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        ErrorHandler.addBreadcrumb(`AuthStore::signInCreds - Sign-in using creds success`)
        return self.makeFirebaseSession(response.data)
      } else {
        const apiError = response.error
        ErrorHandler.log(`AuthStore::signInCreds - error: ${apiError?.errCode}`)
        switch (apiError?.errCode) {
          case 100: {
            // get the data from response
            const data: signInMfaRequiredType = apiError.data
            // check server support for Custom MFA
            // check the default set
            if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
              if (!data) {
                self.rootStore.onApiError({
                  error: {
                    code: ERROR_CODES.SDK_API_UNKNOWN_SERVER_ERROR,
                  },
                  defaultError: 'signInCredsUserInfo',
                  sentryLogText: 'signInCredsUserInfo',
                  snackbarOptions: {
                    priority: ToasterPriority.HIGH,
                  },
                })
              }
              const mfaChannels: MfaChannels = { phno: data.phno, for_app: Device.appGroupType }
              // send new observable back to the front en
              const response = yield self.sendOTP({ 'mfa_channels': mfaChannels })
              const emailSent = response?.data?.is_email_sent || false
              return <SignUpFlowTypes>({ 'mfa_flow': 'CUSTOM_MFA', userInfo: data, emailSent })
            } else
              // server doesn't support custom MFA , or the default is not set to custom
              // we are returning with MFA Flow
              return <SignUpFlowTypes>({ 'mfa_flow': 'FIREBASE_MFA', userInfo: data })
          }
          case ERROR_CODES.SDK_API_VERSION_NOT_SUPPORTED:
          case ERROR_CODES.PASSWORD_EXPIRED:
          case ERROR_CODES.PHONE_NUMBER_NOT_VERIFIED: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText,
              },
              { translate: false, priority: ToasterPriority.HIGH },
            )
            return apiError
          }
          default: {
            self.handleError(apiError, 'signInCreds')
            return apiError
          }
        }
      }
    } catch (err) {
      self.handleError(err, 'signInCreds')
      return err
    }
  }),
})

const authSignUpInOTP = (self: any) => ({
  signInOtp: flow(function* (signInOtp: SignInOtp) {
    try {
      // check the server support for MFA
      // do a preliminary check on the front END
      if ((signInOtp.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') || (signInOtp.firebase_token && SERVER_MFA_SUPPORT === 'custom')) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.apiNotImplemented' })
        return false
      }
      ErrorHandler.addBreadcrumb(`AuthStore::authSignUpInOTP - Trying to sign-in using OTP`)
      const result = yield Api.postUserSignInOTP(signInOtp)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        ErrorHandler.addBreadcrumb(`AuthStore::authSignUpInOTP - Sign-in OTP success`)
        return self.makeFirebaseSession(response.data)
      } else {
        const apiError = response.error
        ErrorHandler.log(`AuthStore::authSignUpInOTP - error: ${apiError?.errCode}`)
        switch (apiError?.errCode) {
          case ERROR_CODES.OTP_LIMIT_EXCEED: // Otp verification exceeded
          case ERROR_CODES.OTP_EXPIRED: // Otp expired
          case 101: {
            // Invalid OTP entered
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText,
              },
              { translate: false, priority: ToasterPriority.HIGH },
            )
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
        const mfaChannels: MfaChannels = { phno: { number: phno, country_code: countryCode }, for_app: Device.appGroupType }
        ErrorHandler.addBreadcrumb(`AuthStore::signInSendOtp - Sending OTP for sign-in, mfaChannels: ${JSON.stringify(mfaChannels)}`)
        const apiStatus = yield self.sendOTP({ 'mfa_channels': mfaChannels }, isProtected, true)
        const emailSent = apiStatus?.data?.is_email_sent || false
        if (!apiStatus?.error) {
          ErrorHandler.addBreadcrumb(`AuthStore::signInSendOtp - Sending OTP for sign-in success`)
          trackEventCleverTap(TRACK_EVENTS.OTP_SENT, self)
          return ({ 'mfa_flow': 'CUSTOM_MFA', emailSent })
        } else {
          const error = apiStatus.error
          ErrorHandler.log(`AuthStore::signInSendOtp - error: ${error?.errCode}`)
          switch (error?.errCode) {
            case ERROR_CODES.USER_NOT_FOUND: {
              return { 'mfa_flow': 'CUSTOM_MFA', flowType: FlowType.SignUpOTP, emailSent }
            }
            case ERROR_CODES.SDK_API_VERSION_NOT_SUPPORTED:
            case ERROR_CODES.PHONE_NUMBER_NOT_VERIFIED: {
              const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: error.errCode })
              self.rootStore.ToasterStore.showSnackbar(
                {
                  status: SNACKBAR_STATUS.ERROR,
                  error: errorText,
                },
                { translate: false, priority: ToasterPriority.HIGH },
              )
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
        return {
          mfa_flow: 'FIREBASE_MFA',
        }
      }
    } catch (error) {
      self.handleError(error, 'signInSendOtp')
      return error
    }
  }),
  signUpOtp: flow(function* (signUpOtp: SignUpOtp) {
    if (signUpOtp.username) {
      delete signUpOtp.username
    }
    try {
      // check the server support for MFA
      // do a preliminary check on the front END
      if ((signUpOtp.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') || (signUpOtp.firebase_token && SERVER_MFA_SUPPORT === 'custom')) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.apiNotImplemented' })
        return false
      }
      ErrorHandler.addBreadcrumb(`AuthStore::signUpOtp - Trying to signup using OTP`)
      const result = yield Api.postUserSignupOTP(signUpOtp)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        ErrorHandler.addBreadcrumb(`AuthStore::signUpOtp - Signup using OTP success`)
        self.rootStore.AppStateStore.setAppSessionCount(0)
        self.rootStore.AuthStore.setTutorialShow(true)
        return self.makeFirebaseSession(response.data)
      } else {
        const apiError = response.error
        ErrorHandler.log(`AuthStore::signUpOtp - error: ${apiError?.errCode}`)
        switch (apiError?.errCode) {
          case 100: {
            // check server support for Custom MFA
            // check the default set
            if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
              const mfaChannels: MfaChannels = {
                phno: signUpOtp.phno,
                for_app: Device.appGroupType,
              }
              // send new observable back to the front en
              yield self.sendOTP({ mfa_channels: mfaChannels }, false)
              return { mfa_flow: 'CUSTOM_MFA', flowType: FlowType.SignUpOTP }
            }
            // server doesn't support custom MFA , or the default is not set to custom
            // we are returning with Firebase MFA Flow
            else return <SignUpFlowTypes>{ mfa_flow: 'FIREBASE_MFA', userInfo: { phno: signUpOtp.phno } }
          }
          case 122: {
            if (apiError.data && apiError.data.length !== 0) {
              const error = {}
              apiError.data.forEach((field: string) => {
                if (field === 'username') {
                  error['username'] = 'This username is already taken. Try a different one'
                } else if (field === 'phno') {
                  error['phno'] = 'Mobile no. already registered. Please try to log in'
                } else {
                  self.handleError(apiError, 'signUpOtpFailed', 'signUpOtp')
                }
              })
              return { ...apiError, validationErrors: error }
            }
            return apiError
          }
          case ERROR_CODES.ALREADY_GOT_REFER_BENEFITS:
          case ERROR_CODES.REFER_FROM_SAME_DEVICE: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText,
              },
              { translate: false, priority: ToasterPriority.HIGH },
            )
            const extras = signUpOtp.extras || {}
            extras['bypass_refer_check'] = true
            return self.signUpOtp({ ...signUpOtp, extras: { ...extras } })
          }
          default: {
            self.handleError(apiError, 'signUpOtpFailed', 'signUpOtp')
            return apiError
          }
        }
      }
    } catch (error) {
      ErrorHandler.log(`AuthStore::signUpOtp - error: ${error}`)
      self.handleError(error, 'signUpOtpFailed', 'signUpOtp')
      return error
    }
  }),
  signInTrueCaller: flow(function* (userData: Record<any, any>) {
    try {
      ErrorHandler.addBreadcrumb(`AuthStore::signInTrueCaller - Trying to sign-in using Truecaller`)
      const payload = {
        code: userData.authorizationCode,
        code_verifier: userData.codeVerifier,
        extras: yield getSignInParams()
      }

      if (self.referralCode) payload.extras.sign_up_code = self.referralCode
      const appInstanceId = getAppInstanceId()
      const result = yield Api.postUserSignInTrueCaller({ ...payload, appInstanceId })
      const response = self.validateResponse(result.msg)

      if (response?.data && !response?.error) {
        const decodedData = parseJwt(response.data)
        self.rootStore.AuthStore.setTutorialShow(decodedData?.claims?.cst_auth_type !== 'login')
        yield self.makeFirebaseSession(response.data)
        const success = yield self.login()

        return {
          success,
          authType: decodedData?.claims?.cst_auth_type,
        }
      } else {
        const apiError = response.error
        ErrorHandler.log(`AuthStore::signUpOtp - error: ${apiError?.errCode}`)
        self.handleError(apiError, 'signInTruecallerFailed', 'signInTruecaller')
        switch (apiError?.errCode) {
          case 422131: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText,
              },
              { translate: false, priority: ToasterPriority.HIGH },
            )
            return { error: apiError?.message }
          }
          case 122: {
            const error = { error: apiError?.message }
            if (apiError.data && apiError.data.length !== 0) {
              apiError.data.forEach((field: string) => {
                if (field === 'username') {
                  error.error = 'This username is already taken. Try a different one'
                } else if (field === 'phno') {
                  error.error = 'Mobile no. already registered. Please try to log in'
                } else {
                  self.handleError(apiError, 'signInTruecallerFailed', 'signInTruecaller')
                }
              })
            }
            return error
          }
          case ERROR_CODES.ALREADY_GOT_REFER_BENEFITS:
          case ERROR_CODES.REFER_FROM_SAME_DEVICE: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText,
              },
              { translate: false, priority: ToasterPriority.HIGH },
            )
            const extras = userData.extras || {}
            extras['bypass_refer_check'] = true
            return self.signInTrueCaller({ ...userData, ...extras })
          }
          case 401009: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText,
              },
              { translate: false, priority: ToasterPriority.HIGH },
            )
            return { error: apiError?.message }
          }
          default: {
            self.handleError(apiError, 'signInTruecallerFailed', 'signInTruecaller')
            return { error: apiError?.message }
          }
        }
      }
    } catch (error) {
      ErrorHandler.log(`AuthStore::signInTrueCaller - error: ${error}`)
      self.handleError(error, 'signInTruecallerFailed', 'signInTruecaller')
      return { error: error?.message }
    }
  }),
})

const activateLegacyUser = (self: any) => ({
  sendOtpLegacyUser: flow(function* (creds: ActivateSendOtp) {
    if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
      try {
        ErrorHandler.addBreadcrumb(`AuthStore::activateLegacyUser - Activate legacy user sending OTP`)
        const result = yield Api.postLegacyUserActivateSendOTP(creds)
        if (result.msg.status !== API_OK) {
          ErrorHandler.log(`AuthStore::activateLegacyUser - error: ${result.msg.errCode}`)
          self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: result.msg.errMessage }, { translate: false })
          return result.msg.errCode
        } else {
          ErrorHandler.addBreadcrumb(`AuthStore::activateLegacyUser - Activate legacy user sending OTP success`)
          return result.msg
        }
      } catch (error) {
        ErrorHandler.log(`AuthStore::activateLegacyUser - error: ${error}`)
        self.handleError(error, 'activateLegacyUserOtpFailed', 'activateLegacyUserOtp')
        return error.errCode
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
          self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: result.msg.errMessage }, { translate: false })
          ErrorHandler.log(`AuthStore::initLegacyUser - error: ${result.msg?.errCode}`)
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
        userKey: creds.userKey,
        pass: creds.pass,
        key_type: creds.key_type,
        mfa_code: otp,
        nonce: userInfo.nonce,
        transaction_key: userInfo.transaction_key,
        user_id: userInfo.user_id,
        mfa_channels: {
          phno: {
            number: userInfo.phno.number,
            country_code: userInfo.phno.country_code,
          },
          email: userInfo.email,
        },
      }
      if (extras) payload.extras = extras
      const result = yield Api.postLegacyUserActivateUpdate(payload)
      if (result.msg.status === API_OK) {
        return self.makeFirebaseSession(result.msg.data)
      } else {
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SNACKBAR_STATUS.ERROR,
            error: result.msg.errMessage,
          },
          { translate: false },
        )
        return result.msg.errCode
      }
    } catch (err) {
      self.handleError(err, 'updateLegacyUserFailed', 'updateLegacyUser')
    }
  }),
})

const userPassword = (self: any) => ({
  updatePassword: flow(function* (creds: UpdatePass) {
    try {
      const result = yield Api.postUpdatePassword(creds)
      if (result.msg.status === API_OK) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: 'authApi.resetPasswordSuccess' })
        return true
      } else {
        ErrorHandler.log(`AuthStore::userPassword - error: ${result.msg?.errCode}`)
        switch (result.msg?.errCode) {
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
            })
            return result.msg.errCode
          }
        }
      }
    } catch (error) {
      ErrorHandler.log(`AuthStore::userPassword - error: ${error}`)
      self.handleError(error, 'updatePasswordFailed', 'updatePassword')
    }
  }),

  forgetPassword: flow(function* (creds: ForgetPassword) {
    try {
      ErrorHandler.addBreadcrumb(`AuthStore::forgetPassword - Sending forgot password request`)
      const result = yield Api.putForgetPassword(creds)
      if (result.msg.status === API_OK) {
        ErrorHandler.addBreadcrumb(`AuthStore::forgetPassword - Forgot password request success`)
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: 'authApi.resetPasswordSuccess' })
        return true
      } else {
        ErrorHandler.log(`AuthStore::forgetPassword - error: ${result.msg?.errCode}`)
        switch (result.msg?.errCode) {
          case ERROR_CODES.OTP_LIMIT_EXCEED: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.otpVerificationExceeded',
              },
              { priority: ToasterPriority.HIGH },
            )
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_EXPIRED: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.otpExpired',
              },
              { priority: ToasterPriority.HIGH },
            )
            return result.msg.errCode
          }
          case ERROR_CODES.INVALID_CREDENTIALS: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.changePasswordInvalidCurrentPassword',
              },
              { priority: ToasterPriority.HIGH },
            )
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_INCORRECT: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.forgotPasswordWrongOtp',
              },
              { priority: ToasterPriority.HIGH },
            )
            return result.msg.errCode
          }
          case ERROR_CODES.REGISTERED_VIA_PHONE_NUMBER: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.registeredViaPhone',
            }, { priority: ToasterPriority.HIGH })
            return result.msg.errCode
          }
          default: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: result.msg.errMessage,
              },
              { translate: false, priority: ToasterPriority.HIGH },
            )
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
      const commonParams = yield getCommonParams()

      const result = yield Api.putChangePassword({ ...creds, ...commonParams })
      if (result.msg.status === API_OK) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: 'accountApi.changePasswordSuccess' })
        return true
      } else {
        ErrorHandler.log(`AuthStore::changePassword - error: ${result.msg?.errCode}`)
        switch (result.msg?.errCode) {
          case ERROR_CODES.CURRENT_PASSWORD_INCORRECT: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.changePasswordInvalidCurrentPassword',
            })
            return result.msg.errCode
          }
          case ERROR_CODES.SAME_PASSWORD: {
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
