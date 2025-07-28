import { flow, Instance, types } from 'mobx-state-tree'

import {
  addLoginEvent,
  BannedType,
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
  trackEventCleverTap
} from '@utils'
import { ACTIVE_AVATAR, SNACKBAR_STATUS, SnackbarDuration, SnackbarStatus, ToasterPriority } from '@constants'
import {
  Api,
  API_OK,
  ApiService,
  ChatBot,
  ConnectorService,
  ERROR_CODES,
  ErrorHandler,
  Firestore,
  GameLoginApiRequest,
  Logger,
  SessionData,
  SfsConnector
} from '@services'
import { translate } from '@translate'
import { config } from '@config'
import { Environment } from '../environment'

import { withRootStore } from '../extensions/with-root-store'
import {
  getFirebaseCustomClaimsUserId,
  getFirebaseInstance,
  getFirebaseUser,
  initFirebase,
  signOutFirebase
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
import { NativeModules } from 'react-native'
import { checkLocationAndGetLatLong } from '@utils'

const OGE_LOBBY_RETRY_CONFIG = {
  maxRetries: 5,
  retryCount: 0
}

const OGE_OFC_LOBBY_RETRY_CONFIG = {
  maxRetries: 5,
  retryCount: 0
}

const authProps = {
  avatarId: types.optional(types.maybeNull(types.number), 1),
  activeAvatar: types.optional(types.enumeration<ACTIVE_AVATAR>(Object.values(ACTIVE_AVATAR)), ACTIVE_AVATAR.INTERNAL),
  avatarExternalImage: types.optional(types.maybeNull(types.string), ''),
  userNickname: types.optional(types.string, ''),
  /** tutorialShow is added - To show Welcome screen to new user specific to tutorial */
  tutorialShow: false
}

const authInstance = () => ({
  sessionId: null,
  userId: 0,
  isLoggedIn: false,
  isGameLoggedInOGE: false,
  isGameLoggedInOGEOFC: false,
  autoLogout: false,
  userBalance: 0,
  userLevel: 'Bronze',
  userPromoBalance: 0,
  isLocationAllowed: true,
  isDeviceParamsAllowed: true,
  hasLatLongUpdatedToServer: false,
  locationPermissionBlocked: false,
  isCheckingFraud: false,
  isLocationRequired: false,
  state: '',
  stateId: 0,
  bannedType: BannedType.NON_BANNED,
  referralCode: '',
  autoOpenTrueCallerModal: true,
  ogeLoginError: {
    isError: false,
    errorMessage: ''
  },
  ogeOFCLoginError: {
    isError: false,
    errorMessage: ''
  }
})

const authViews = (self: any) => ({
  get avatarImage() {
    return getAvatarIcon(self.avatarId)
  },

  get user() {
    return getFirebaseInstance()?.auth()?.currentUser
  },

  get checkGameSessionOGE() {
    return !self.isGameLoggedInOGE && self.rootStore.BiometricsStore.isBiometricVerified
  },
  get checkGameSessionOGEOFC() {
    return !self.isGameLoggedInOGEOFC && self.rootStore.BiometricsStore.isBiometricVerified
  },
  get userTypeInfo(): UserType {
    return {
      userId: self.userId,
      username: self.userNickname,
      userNickname: self.userNickname,
      isLoggedIn: self.isLoggedIn
    } as UserType
  }
})

// An example of switching auth methods
const authSessionActions = (self: any) => ({
  init: flow(function *() {
    yield initFirebase()
    Firestore.init() // Initialize FirestoreService
  }),

  login: flow(function *() {
    const completed = yield self.checkFirebaseSession(false)
    if (!completed?.success) {
      // Failed to connect to game
      // Sign out from firebase
      yield signOutFirebase()
      return false
    }
    return true
  }),

  checkFirebaseSession: flow(function *(autoLogin = true) {
    const user = yield getFirebaseUser()

    if (!user) {
      self.reset(true, false)
      yield signOutFirebase()
      return { success: false }
    }

    try {
      // Might throw error [auth/user-token-expired], in case of backend invalidate the auth token
      const firebaseIdToken = yield user.getIdToken(true)
      yield ApiService.getInstance().setAuthToken(firebaseIdToken, 'checkFirebaseSession')
      if (autoLogin) addLoginEvent(SignInMethods.AutoLogin)
      self.userId = Number(user.uid)
      self.isLoggedIn = true
      self.isGameLoggedInOGE = false
      self.isGameLoggedInOGEOFC = false
      self.autoLogout = false

      return { success: true, firebaseIdToken }
    } catch (error: any) {
      Logger.log(`checkFirebaseSession failed :${error}`)
      if (error?.code === 'auth/user-token-expired') {
        // Token expired/invalidated from backend, showing custom message
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SnackbarStatus.ERROR,
            error: 'authApi.authTokenExpired'
          },
          { priority: ToasterPriority.HIGH }
        )
      } else if (error?.code === 'auth/network-request-failed') {
        return { success: false, networkError: true }
      } else if (!Device.isRelease && error.message) {
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SnackbarStatus.ERROR,
            error: error.message
          },
          { translate: false, duration: SnackbarDuration.LONG, priority: ToasterPriority.HIGH }
        )
      } else {
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SnackbarStatus.ERROR,
            error: 'authApi.getGameTokenFailed'
          },
          { priority: ToasterPriority.HIGH }
        )
      }
      self.reset(true, false)
      yield signOutFirebase()
      return { success: false }
    }
  }),

  setOGELoginError: (value: boolean, message?: string) => {
    self.ogeLoginError = {
      isError: value,
      errorMessage: message ?? self.ogeLoginError.errorMessage
    }
  },

  setOGEOFCLoginError: (value: boolean, message?: string) => {
    self.ogeOFCLoginError = {
      isError: value,
      errorMessage: message ?? self.ogeOFCLoginError.errorMessage
    }
  },

  joinMainLobby: flow(function *() {
    const { address, zone, useSSL } = self.rootStore.AppStateStore.ngeEnvironmentCash
    const sfsConnector = Environment.getSfsLobbyConnector(address, zone, useSSL)
    self.rootStore.setSfsMainLobbyConnector(sfsConnector)
    try {
      Logger.log(`AuthStore::joinMainLobby - address: ${address}`)
      yield sfsConnector.makeConnectionToServer(self.userNickname, yield self.getFirebaseIdToken())
      if (sfsConnector.listeners('lobby-auto-logout').length === 0) {
        Logger.log(`AuthStore::joinMainLobby - lobby-auto-logout: ${address}`)
        sfsConnector.on('lobby-auto-logout', self.eject)
      }
      return sfsConnector
    } catch (error) {
      Logger.log(`AuthStore::joinMainLobby - error: ${error}`)
    }
  }),

  joinTourneyCommunicationServer: flow(function *(address: string,  zone?: string, useSSL?: boolean) {
    const sfsTourConnector = Environment.getSfsConnector(address, zone, useSSL)
    try {
      Logger.log(`AuthStore::joinTourneyCommunicationServer - address: ${address}`)
      self.rootStore.setSfsTourCommLobbyConnector(address, sfsTourConnector)
      yield sfsTourConnector.makeConnectionToServer(self.userNickname, yield self.getFirebaseIdToken())
      if (sfsTourConnector.listeners('lobby-auto-logout').length === 0) {
        Logger.log(`AuthStore::joinTourneyCommunicationServer - lobby-auto-logout: ${address}`)
        sfsTourConnector.on('lobby-auto-logout', self.eject)
      }
      return sfsTourConnector
    } catch (error) {
      Logger.error(`AuthStore::joinTourneyCommunicationServer - error: ${error}`, error)
    }
  }),

  joinAllTourneyCommunicationServers: (registeredNGEServerUrls: string[] = []): void => {
    const { serverUrls, zone, useSSL } = self.rootStore.AppStateStore.ngeEnvironmentTourney
    Logger.log(`AuthStore::joinAllTourneyCommunicationServers  - registeredNGEServerUrls: ${registeredNGEServerUrls} - serverUrls: ${serverUrls}`)
    ConnectorService.updateConfig({ SFS_TOURNEY_LOBBY_ADDRESSES: serverUrls })
    if (registeredNGEServerUrls?.length) {
      registeredNGEServerUrls.forEach((address: string) => {
        if (serverUrls?.includes(address)) {
          self.joinTourneyCommunicationServer(address, zone, useSSL)
        }
      })
    }
  },

  getLocationCheckPayloads: flow(function *(userLocationRequired) {
    const payload: {
      login_ref_no?: string
      lat?: number
      long?: number
    } = {}
    payload.login_ref_no = self.sessionId
    if (userLocationRequired) {
      const permissionData = yield checkLocationAndGetLatLong()
      if (permissionData?.permissionBlocked){
        self.locationPermissionBlocked = true
        self.isLocationRequired = true
        return { locationPermissionBlocked: true }
      }
      else {
        payload.lat = permissionData?.latitude
        payload.long = permissionData?.longitude
      }
    }
    return payload
  }),

  setUserBannedType: (bannedType: BannedType) => {
    self.bannedType = bannedType
    self.locationPermissionBlocked = false

    if (bannedType === BannedType.HARD) {
      self.logout()
      return
    }
    self.rootStore?.UserStore.setUserParitalBannedData({
      userPartialBanned: bannedType === BannedType.PARTIAL
    })

    self.hasLatLongUpdatedToServer = true
  },

  setLatLongOnTheServer: flow(function *(latitude: number, longitude: number, sessionId?: string) {
    const finalSessionId = sessionId ?? self.sessionId
    const gameLocParams = yield getGameLoginLocationCheckParams(finalSessionId)

    const params = {
      ...gameLocParams,
      latitude: latitude,
      longitude: longitude
    }
    ErrorHandler.addBreadcrumb(`AuthStore::setLatLongOnTheServer, Sending request permissionBlocked=${self.permissionBlocked}, params: ${JSON.stringify(params)}`)

    const latLongAPIRes = yield Api.gameLoginLocationLatLongCheck(params)

    ErrorHandler.addBreadcrumb(`AuthStore::setLatLongOnTheServer, data: ${JSON.stringify(latLongAPIRes)}`)

    if (latitude === 0 || longitude === 0){
      const error = new Error('AuthStore::setLatLongOnTheServer, with zero lat/long ,data: ' + JSON.stringify(latLongAPIRes))
      ErrorHandler.error(error, 'setLatLongOnTheServer with zero lat/long')
    }

    if (latLongAPIRes?.kind === 'ok') {
      const {
        isDeviceParamsAllowed = false,
        state = '',
        stateId = 0,
        bannedType = ''
      } = latLongAPIRes?.msg || {}

      if (latLongAPIRes?.isBanned || bannedType === BannedType.HARD) {
        self.logout()
        self.rootStore?.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'blockedMessages.logoutToast'
        }, { translate: true, priority: ToasterPriority.HIGH })
        return
      }

      self.bannedType = bannedType
      self.isDeviceParamsAllowed = isDeviceParamsAllowed
      self.locationPermissionBlocked = false
      self.isLocationRequired = false

      self.rootStore?.UserStore.setUserParitalBannedData({
        userPartialBanned: bannedType === BannedType.PARTIAL,
        userPartialBannedState: state,
        userPartialBannedStateId: stateId
      })

      self.hasLatLongUpdatedToServer = true
    } else {
      Logger.log('AuthStore::gameLoginLocationLatLongCheck - Location check request failed')
    }
  }),

  checkFraudUser: flow(function *( sessionId: string) {

    const finalSessionId = sessionId ?? self.sessionId

    if (!finalSessionId || self.isCheckingFraud) return

    try {
      // Shield implementation
      self.isCheckingFraud = true
      const gameLocParams = yield getGameLoginLocationCheckParams(finalSessionId)
      ErrorHandler.addBreadcrumb('AuthStore::checkFraudUser - Sending request for location check')
      const locationResult = yield Api.gameLoginLocationCheck(gameLocParams)
      ErrorHandler.addBreadcrumb(`AuthStore::checkFraudUser, data: ${JSON.stringify(locationResult)}`)

      if (locationResult?.kind !== 'ok') {
        Logger.log('AuthStore::checkFraudUser - Location check request failed')
        return
      }

      const {
        isDeviceParamsAllowed = true,
        isLocationRequired = false,
        state = '',
        stateId = 0,
        bannedType = '',
        errorCode = ''
      } = locationResult?.msg || {}

      if (errorCode === 'PAC0422120'){
        console.log('errorCodeerrorCodeerrorCodeerrorCodeerrorCode', errorCode)
        const error = new Error('AuthStore::checkFraudUser, data: ' + JSON.stringify(locationResult))
        ErrorHandler.error(error, 'checkFraudUser:: PAC0422120')
      }
      self.isLocationRequired = isLocationRequired
      if ((!isDeviceParamsAllowed || bannedType === BannedType.HARD) && !isLocationRequired){
        self.bannedType = bannedType
        self.isDeviceParamsAllowed = isDeviceParamsAllowed
        return
      }
      if (isLocationRequired) {
        const permissionData = yield checkLocationAndGetLatLong()

        ErrorHandler.addBreadcrumb(`AuthStore::checkLocationAndGetLatLong, data: ${JSON.stringify(permissionData)}`)

        if (permissionData?.permissionBlocked) {
          self.locationPermissionBlocked = true
          self.isDeviceParamsAllowed = isDeviceParamsAllowed
          self.bannedType = bannedType
          // We only set the state and stateId if the user is partially banned
          if (bannedType === BannedType.PARTIAL) {
            self.rootStore?.UserStore.setUserParitalBannedData({
              userPartialBanned: true,
              userPartialBannedState: state,
              userPartialBannedStateId: stateId
            })
          }
          return
        }

        yield self.setLatLongOnTheServer(permissionData?.latitude, permissionData?.longitude, finalSessionId)

        return
      }

    } catch (err) {
      Logger.log('ERROR in checking fraud user', err)
    } finally {
      self.isCheckingFraud = false
    }
  }),

  authenticateOGE: flow(function *(isOFC = false, checkLocation = true) {
    const isConnectionInProgress = isOFC ? self.rootStore.isLobbyOfcConnectionInProgress : self.rootStore.isLobbyConnectionInProgress
    if (isConnectionInProgress) {
      return
    }

    const setLobbyConnectionInProgress = isOFC ? self.rootStore.setLobbyOfcConnectionInProgress : self.rootStore.setLobbyConnectionInProgress
    const checkPokerSession = isOFC ? self.checkPokerSessionOGEOFC : self.checkPokerSessionOGE

    setLobbyConnectionInProgress(true)
    const checkSession = yield checkPokerSession()
    setLobbyConnectionInProgress(false)

    const setLoginError = isOFC ? self.setOGEOFCLoginError : self.setOGELoginError

    setLoginError(false)

    if (checkSession?.networkError) {
      setLoginError(true, checkSession?.errorMessage || translate('emptyStateMessages.noInternetAvailable2'))
    } else if (!checkSession?.success) {
      setLoginError(true, checkSession?.errorMessage || translate('emptyStateMessages.somethingWentWrong'))
    } else if (checkSession?.success) {
      setLoginError(false, '.')
      Logger.log('Calling Fraud Detection api', Device.isDebug, Device.isFull, isOFC, checkLocation)
      // !Device.isDebug && Device.isFull && !isOFC && checkLocation && self.checkFraudUser()
    } else {
      setLoginError(true, checkSession?.errorMessage || translate('emptyStateMessages.somethingWentWrong'))
    }
  }),

  retryLobbyConnection: (isOFC: boolean) => {
    const retryConfig = isOFC ? OGE_OFC_LOBBY_RETRY_CONFIG : OGE_LOBBY_RETRY_CONFIG
    if (retryConfig.retryCount < retryConfig.maxRetries) {
      retryConfig.retryCount++
      self.authenticateOGE(isOFC, false)
    }
  },

  connectMainLobbyOGE: flow(function *(sessionData: SessionData, isOFC: boolean = false) {
    const { USERNAME, SESSION_ID, USER_ID, URL } = sessionData

    if (!SESSION_ID) {
      return { success: false }
    }

    const LOG_TAG = isOFC ? 'OFC_MAIN_LOBBY' : 'MAIN_LOBBY'

    const lobbyConnector = isOFC
      ? Environment.getLobbyConnectorOFC({ SESSION_ID, USER_ID, URL, USERNAME })
      : Environment.getLobbyConnector({ SESSION_ID, USER_ID, URL, USERNAME })

    if (isOFC) {
      self.rootStore.setLobbyOfcConnector(lobbyConnector)
    } else {
      self.rootStore.setLobbyConnector(lobbyConnector)
    }

    const lobbyErrorListener = (errorType: string, data: any): void => {
      ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - '${errorType}' Error in connecting ${LOG_TAG}, USER_ID: ${USER_ID}, data: ${JSON.stringify(data)}`)
      if (data?.type === 'TransportError') {
        lobbyConnector.connect()
      } else {
        lobbyConnector && lobbyConnector.disconnect()
        if (lobbyConnector?.isInvalidSession(data)) {
          self.retryLobbyConnection(isOFC)
        } else {
          if (isOFC) {
            self.setOGEOFCLoginError(true, translate('authApi.lobbyConnectionError'))
          } else {
            self.setOGELoginError(true, translate('authApi.lobbyConnectionError'))
          }
        }
      }
    }

    if (lobbyConnector) {
      lobbyConnector.removeAllListeners('error')
      lobbyConnector.removeAllListeners('connect_error')
      lobbyConnector.on('error', (data: any) => lobbyErrorListener('error', data))
      lobbyConnector.on('connect_error', (data: any) => lobbyErrorListener('connect_error', data))
      lobbyConnector.detachEventHandler()
      lobbyConnector.attachEventHandler((_type: any, event: string, data: any) => {
        if (event === 'lobby-auto-logout') {
          self.eject()
        } else if (event === 'update-total-players-count') {
          try {
            self.rootStore.AppStateStore.setTotalPlayersOGE(data?.totalPlayers)
          } catch (error) {
            Logger.log(error)
          }
        }
      })

      try {
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - Trying to connect ${LOG_TAG} for user, USER_ID: ${USER_ID}`)
        yield lobbyConnector.connect()
        if (isOFC) {
          self.rootStore.PokerTables.reconnectTablesOFC()
        } else {
          self.rootStore.PokerTables.reconnectTables()
        }
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - ${LOG_TAG} connected Successfully for user, USER_ID: ${USER_ID}`)
      } catch (error) {
        Logger.error(`AuthStore::connectMainLobbyOGE - ${LOG_TAG} connection failed, error: ${error}`, error)
        lobbyConnector?.disconnect()
        return { success: false, message: translate('authApi.lobbyConnectionFailed') }
      }

      try {
        const userInfo = yield lobbyConnector.getUserInfo(Device.appType, SESSION_ID, 2, 1, SESSION_ID, 1)
        ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - Got user info from ${LOG_TAG} response, SESSION_ID: ${SESSION_ID}, data :${JSON.stringify(userInfo)}`)
        if (userInfo.success) {
          const retryConfig = isOFC ? OGE_OFC_LOBBY_RETRY_CONFIG : OGE_LOBBY_RETRY_CONFIG
          retryConfig.retryCount = 0
          if (!isOFC) {
            self.userBalance = userInfo.userBalance
            self.userId = Number(USER_ID)
            self.sessionId = SESSION_ID
            self.autoLogout = false
            self.rootStore.AppStateStore.setTotalPlayersOGE(userInfo?.totalPlayers)
          }
          ErrorHandler.addBreadcrumb(`AuthStore::connectMainLobbyOGE - Got user info from ${LOG_TAG}`)
          return { success: true }
        } else {
          Logger.log(`AuthStore::connectMainLobbyOGE - Get user info failed for ${LOG_TAG}`)
          return { success: false, message: translate('authApi.getUserInfoFailed') }
        }
      } catch (error) {
        Logger.error(`AuthStore::connectMainLobbyOGE - Get user info failed for ${LOG_TAG}, USER_ID: ${USER_ID}, error: ${error}`, error)
        return { success: false, message: translate('authApi.getUserInfoFailed') }
      }
    } else {
      Logger.error(`AuthStore::connectMainLobbyOGE - lobbyConnector not present for ${LOG_TAG}, lobbyConnector: ${lobbyConnector}, USER_ID: ${USER_ID}`, 'AuthStore::connectMainLobbyOGE - lobbyConnector not present')
    }
  }),

  checkPokerSessionOGEOFC: flow(function *() {
    ErrorHandler.addBreadcrumb('AuthStore::checkPokerSessionOGEOFC')

    if (!Environment.lobbyConnectorOFC || !Environment.lobbyConnectorOFC.isConnected) {
      const user = yield getFirebaseUser()
      const gameUserId = yield getFirebaseCustomClaimsUserId(user)
      if (gameUserId) {
        self.rootStore.PokerTables.disconnectTablesOFC()
        ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSessionOGEOFC - Got gameUserId from firebase, gameUserId: ${gameUserId}`)

        try {
          const gameLoginParams: GameLoginApiRequest = yield getGameLoginParams()
          const gameTokenResponseOFC = yield Api.gameLogin({ ...gameLoginParams, is_ofc: true })

          if (gameTokenResponseOFC?.kind === 'ok' && gameTokenResponseOFC?.msg?.game_auth_token) {
            ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSessionOGEOFC - Got OFC token for user, gameUserId: ${gameUserId}`)
            const gameAuthTokenOFC = gameTokenResponseOFC.msg.game_auth_token
            self.userNickname = gameTokenResponseOFC.msg.user_details?.username
            self.isGameLoggedInOGEOFC = true
            const sessionData: SessionData = { SESSION_ID: gameAuthTokenOFC, USER_ID: Number(gameUserId), USERNAME: self.userNickname, URL: config.OFC_LOBBY }
            return yield self.connectMainLobbyOGE(sessionData, true)
          } else {
            Logger.log(`AuthStore::checkPokerSessionOGEOFC - Game token not present for user, gameUserId: ${gameUserId}, response: ${JSON.stringify(gameTokenResponseOFC)}`)
            self.isGameLoggedInOGEOFC = false
            return { success: false, message: translate('authApi.getGameTokenNotPresent') }
          }
        } catch (error) {
          Logger.error(`AuthStore::checkPokerSessionOGEOFC - Get game token failed for user, gameUserId: ${gameUserId}, error: ${error}`, error)
          const errorMessage = translate('authApi.getGameTokenFailed')
          return { success: false, errorMessage, networkError: false }
        }
      } else {
        self.reset(true, false)
        if (user) {
          yield signOutFirebase()
        }
        return { success: false }
      }
    }
    return { success: true }
  }),

  checkPokerSessionOGE: flow(function *() {
    ErrorHandler.addBreadcrumb('AuthStore::checkPokerSessionOGE')

    if (!Environment.lobbyConnector || !Environment.lobbyConnector.isConnected) {
      const user = yield getFirebaseUser()
      const gameUserId = yield getFirebaseCustomClaimsUserId(user)
      if (gameUserId) {
        self.rootStore.PokerTables.disconnectTables()
        ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSessionOGE - Got gameUserId from firebase, gameUserId: ${gameUserId}`)

        try {
          const gameLoginParams = yield getGameLoginParams()
          const gameTokenResponse = yield Api.gameLogin(gameLoginParams)

          if (gameTokenResponse?.kind === 'ok' && gameTokenResponse?.msg?.game_auth_token) {
            ErrorHandler.addBreadcrumb(`AuthStore::checkPokerSessionOGE - Got game token for user, gameUserId: ${gameUserId}`)
            const gameAuthToken = gameTokenResponse.msg.game_auth_token
            self.userNickname = gameTokenResponse.msg.user_details?.username
            self.isGameLoggedInOGE = true

            const { autoMuck, showHandStrength } = gameTokenResponse.msg
            const settingsData = {
              autoMuck: parseBool(autoMuck),
              showHandStrength: parseBool(showHandStrength)
            }
            self.checkFraudUser(gameAuthToken)

            self.rootStore.PokerTables.setSettingsData(settingsData)

            // connect to Main lobby
            const sessionData: SessionData = { SESSION_ID: gameAuthToken, USER_ID: Number(gameUserId), USERNAME: self.userNickname, URL: config.OLD_LOBBY }
            return yield self.connectMainLobbyOGE(sessionData, false)
          } else {
            Logger.log(`AuthStore::checkPokerSessionOGE - Game token not present for user, gameUserId: ${gameUserId}, response: ${JSON.stringify(gameTokenResponse)}`)
            self.isGameLoggedInOGE = false
            return { success: false, message: translate('authApi.getGameTokenNotPresent') }
          }

        } catch (error) {
          Logger.error(`AuthStore::checkPokerSessionOGE - Get game token failed for user, gameUserId: ${gameUserId}, error: ${error}`, error)
          const errorMessage = translate('authApi.getGameTokenFailed')
          return { success: false, errorMessage, networkError: false }
        }
      } else {
        self.reset(true, false)
        if (user) {
          yield signOutFirebase()
        }
        return { success: false }
      }
    }
    return { success: true }
  }),

  getUserBalance: flow(function *() {
    const listener = (_type: any, _event: any, data: { realTotalBalance: any; realPromoBalance: any }) => self.setUserBalance(data.realTotalBalance, data.realPromoBalance)
    const unsubscribe = Environment.lobbyConnector?.attachEventHandler(listener, 'lobby-refresh-balance')
    yield Environment.lobbyConnector?.getUserBalance(1)
    return unsubscribe
  }),

  setReferralCode: (code: string): void => {
    self.referralCode = code
  },

  clearUserSchoolSessionData: (): void => {
    self.rootStore.PokerSchoolStore.clearUserSchoolData()
  },

  clearUserSessionData: (): void => {
    try {
      self.rootStore.AppStateStore.clearAppStateData([])
      self.rootStore.PaymentStore.clearPaymentData()
      self.rootStore.CashierStore.clearCashierData()
      self.rootStore.UserStore.clearUserData()
      self.rootStore.FTDBonusStore.clearFtdData()
      self.rootStore.WalletTransactionStore.clearTransactionsData()
      self.rootStore.OfcRewardsStore.clearRewardData()
      self.rootStore.PaymentStore.clearPaymentData()
      self.rootStore.AICStore.resetAICStoreData()
      self.rootStore.PSLStore.clearPSLStore()
      self.rootStore.UserTicketsV2Store.reset()
      self.rootStore.OtpStore.clearOtpData()
      self.rootStore.BiometricsStore.toggleBiometrics(false, false)
      self.rootStore.PokerTables.exitAllTables(false)
      self.rootStore.PokerTables.resetUserSettings()
      self.rootStore.HomeCashGamesGroupsStore.clearSelectedCashGameFilters()
      self.rootStore.HomeTourneysListStore.clearSelectedTourneyFilter()
      self.rootStore.HomeSitAndGoListStore.clearSelectedSngFilters()
      self.rootStore.BadBeatCounterStore.resetBadBeatCounterData()
      self.rootStore.MissionsStore.clearMissionsData()
      self.rootStore.AppInboxStore.resetStore()
      self.rootStore.RaiseABugStore.resetStore()
      self.rootStore.ReferralStore.clearStore()
      self.rootStore.PokerTables.clearPlayerNotes()
      self.rootStore.HomeTourneyDetailsV2.removeAllTourneys()
      self.rootStore.NPSStore.resetNPSData()
    } catch (error) {
      console.log('Error', error)
      Logger.log(error)
    }
  },

  logout: flow(function *() {
    ChatBot.logout()
    self.clearUserSessionData()

    self.rootStore.appResetSession()
    self.reset(true, false)

    if (Device.isSchool) {
      self.clearUserSchoolSessionData()
    }
    ApiService.getInstance().setAuthToken('', 'logout')
    yield Api.gameLogout()
    // Logout from firebase
    yield signOutFirebase()
    Environment.lobbyConnector?.logout()
    Environment.lobbyConnectorOFC?.logout()
    Environment.ngeMainLobbyConnector?.logout()
    // TODO: Logout TourCommLobbyConnector
    Object.values<SfsConnector>(Environment.sfsConnectors).forEach((connector: SfsConnector) => {
      connector.logout()
    })

    Environment.lobbyConnector?.disconnect()
    Environment.lobbyConnectorOFC?.disconnect()
    Environment.ngeMainLobbyConnector?.disconnect()
    // TODO: Disconnect TourCommLobbyConnector
    self.rootStore.ngeTourCommLobbyConnectors = {}
    Object.values<SfsConnector>(Environment.sfsConnectors).forEach((connector: SfsConnector) => {
      connector.disconnect()
    })

    Environment.lobbyConnector = null
    Environment.lobbyConnectorOFC = null
    Environment.ngeMainLobbyConnector = null
    // TODO: Delete TourCommLobbyConnector
    Environment.sfsConnectors = {}
    return true
  }),

  eject: flow(function *() {
    self.clearUserSessionData()

    self.rootStore.appResetSession()
    self.reset(true, true)
    yield signOutFirebase()
    ApiService.getInstance().setAuthToken('', 'eject')
    Environment.lobbyConnector?.disconnect()
    Environment.lobbyConnectorOFC?.disconnect()
    Object.values<SfsConnector>(Environment.sfsConnectors).forEach((connector: SfsConnector) => {
      connector?.disconnect()
    })
    Environment.ngeMainLobbyConnector?.disconnect()

    delete Environment.lobbyConnector
    delete Environment.lobbyConnectorOFC
    Object.keys(Environment.sfsConnectors).forEach((port) => {
      delete Environment.sfsConnectors[port]
    })
    delete Environment.ngeMainLobbyConnector

    return true
  }),

  // Reset session validity e.g. when app is minimized
  reset: (force = false, autoLogout = false): void => {
    self.referralCode = ''
    if (force) {
      self.sessionId = null
      self.userId = 0
      self.isLoggedIn = false
      self.isGameLoggedInOGE = false
      self.isGameLoggedInOGEOFC = false
      self.autoLogout = autoLogout
      self.avatarId = 1
      self.activeAvatar = ACTIVE_AVATAR.INTERNAL
      self.avatarExternalImage = ''
      self.userNickname = ''
      self.isLocationAllowed = true
      self.isDeviceParamsAllowed = true
      self.tutorialShow = false
    }
  },

  getFirebaseIdToken: flow(function *() {
    const user = yield getFirebaseUser()
    try {
      // Might throw error [auth/user-token-expired], in case of backend invalidate the auth token
      return yield user.getIdToken()
    } catch (error: any) {
      Logger.error(`AuthStore::getFirebaseIdToken - Get game token failed for user, error: ${error}`, error)
      if (error?.code === 'auth/user-token-expired') {
        // Token expired/invalidated from backend, showing custom message
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SnackbarStatus.ERROR,
            error: 'authApi.authTokenExpired'
          },
          { priority: ToasterPriority.HIGH }
        )
        self.reset(true, false)
        yield signOutFirebase()
      }
    }
  }),

  updateFirebaseDeviceToken: (data: any) => {
    Api.updateFirebaseDeviceToken({
      device_token: data.deviceToken,
      firebase_token: data.firebaseToken
    })
  }
})

const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'
const SECURE_STORAGE_USER_MOBILE = 'USER_MOBILE'

const authUserDataActions = (self: any) => ({
  saveCredentials: async (username: string, password: string) => {
    const userCredentials = {
      username,
      password: Device.isDebug ? password : ''
    }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, Device.isRelease)) || []
    const credentialListToSave = [
      userCredentials,
      ...credentialListFromStorage.filter((item: any) => item.username.toLowerCase() !== username.toLowerCase())
    ]
    await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, Device.isRelease)
  },

  saveMobile: async (mobile: string) => {
    const userMobile = {
      mobile
    }
    const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_MOBILE, Device.isRelease)) || []
    const credentialListToSave = [
      userMobile,
      ...credentialListFromStorage.filter((item: any) => item.mobile.toLowerCase() !== mobile.toLowerCase())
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
  }
})

const authUtil = (self: any) => ({
  makeFirebaseSession: flow(function *(customToken: string) {
    ErrorHandler.addBreadcrumb('AuthStore::makeFirebaseSession - Trying to create firebase session')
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
          error: `API VERSION not supported ${resp.api_code}, should be <=${SUPPORTED_API_CODE_MAX} and >=${SUPPORTED_API_CODE_MIN}`
        },
        { translate: false }
      )
      return false
    }
    // check for the API status
    return resp?.status === API_OK ? resp : { error: resp }
  },

  handleError: (apiError: { code: any; errCode: any; errMessage: any }, defaultError: any, sentryLogText = '') => {
    const code = apiError?.code ?? apiError?.errCode
    const dynamicValues: ObjectType = {}
    dynamicValues.API_MESSAGE_OTP = apiError?.errMessage || ''
    self.rootStore.onApiError({
      error: {
        code: code ?? ERROR_CODES.SDK_API_UNKNOWN_SERVER_ERROR,
        message: apiError?.errMessage || ''
      },
      dynamicValues,
      defaultError,
      sentryLogText: sentryLogText || defaultError,
      snackbarOptions: {
        priority: ToasterPriority.HIGH
      }
    })
  },

  sendOTP: flow(function *(request: SendOtp, isProtected = true, dontHandleError = false) {
    ErrorHandler.addBreadcrumb('AuthStore::sendOTP - Sending OTP to user')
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
        Logger.log('AuthStore::sendOTP - failed')
        self.handleError(response?.error, 'sendOTP')
        return false
      }
    }
  })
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
  signInCreds: flow(function *(creds: any) {
    try {
      if ((creds.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') || (creds.firebase_token && SERVER_MFA_SUPPORT === 'custom')) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.apiNotImplemented' })
        return false
      }
      ErrorHandler.addBreadcrumb('AuthStore::signInCreds - Trying to sign-in using creds')
      const result = yield Api.postUserSignInCreds(creds)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        ErrorHandler.addBreadcrumb('AuthStore::signInCreds - Sign-in using creds success')
        return self.makeFirebaseSession(response.data)
      } else {
        const apiError = response.error
        Logger.log(`AuthStore::signInCreds - error: ${apiError?.errCode}`)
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
                    code: ERROR_CODES.SDK_API_UNKNOWN_SERVER_ERROR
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
              const response = yield self.sendOTP({ 'mfa_channels': mfaChannels })
              const emailSent = response?.data?.is_email_sent || false
              return <SignUpFlowTypes>({ 'mfa_flow': 'CUSTOM_MFA', 'userInfo': data, emailSent })
            } else
              // server doesn't support custom MFA , or the default is not set to custom
              // we are returning with MFA Flow
              return <SignUpFlowTypes>({ 'mfa_flow': 'FIREBASE_MFA', 'userInfo': data })
          }
          case ERROR_CODES.SDK_API_VERSION_NOT_SUPPORTED:
          case ERROR_CODES.PASSWORD_EXPIRED:
          case ERROR_CODES.PHONE_NUMBER_NOT_VERIFIED: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText
              },
              { translate: false, priority: ToasterPriority.HIGH }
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
  })
})

const authSignUpInOTP = (self: any) => ({
  signInOtp: flow(function *(signInOtp: SignInOtp) {
    try {
      // check the server support for MFA
      // do a preliminary check on the front END
      if ((signInOtp.custom_mfa && SERVER_MFA_SUPPORT === 'firebase') || (signInOtp.firebase_token && SERVER_MFA_SUPPORT === 'custom')) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.apiNotImplemented' })
        return false
      }
      ErrorHandler.addBreadcrumb('AuthStore::authSignUpInOTP - Trying to sign-in using OTP')
      const result = yield Api.postUserSignInOTP(signInOtp)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        ErrorHandler.addBreadcrumb('AuthStore::authSignUpInOTP - Sign-in OTP success')
        return self.makeFirebaseSession(response.data)
      } else {
        const apiError = response.error
        Logger.log(`AuthStore::authSignUpInOTP - error: ${apiError?.errCode}`)
        switch (apiError?.errCode) {
          case ERROR_CODES.OTP_LIMIT_EXCEED: // Otp verification exceeded
          case ERROR_CODES.OTP_EXPIRED: // Otp expired
          case 101: {
            // Invalid OTP entered
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText
              },
              { translate: false, priority: ToasterPriority.HIGH }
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
  signInSendOtp: flow(function *(phno: number, countryCode: string, isProtected = true) {
    try {
      // check server support for Custom MFA
      // check the default set
      if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
        const mfaChannels: MfaChannels = { phno: { number: phno, country_code: countryCode }, for_app: Device.appGroupType }
        ErrorHandler.addBreadcrumb(`AuthStore::signInSendOtp - Sending OTP for sign-in, mfaChannels: ${JSON.stringify(mfaChannels)}`)
        const apiStatus = yield self.sendOTP({ 'mfa_channels': mfaChannels }, isProtected, true)
        const emailSent = apiStatus?.data?.is_email_sent || false
        if (!apiStatus?.error) {
          ErrorHandler.addBreadcrumb('AuthStore::signInSendOtp - Sending OTP for sign-in success')
          trackEventCleverTap(TRACK_EVENTS.OTP_SENT, self)
          return ({ 'mfa_flow': 'CUSTOM_MFA', emailSent })
        } else {
          const error = apiStatus.error
          Logger.log(`AuthStore::signInSendOtp - error: ${error?.errCode}`)
          switch (error?.errCode) {
            case ERROR_CODES.USER_NOT_FOUND: {
              return { 'mfa_flow': 'CUSTOM_MFA', 'flowType': FlowType.SignUpOTP, emailSent }
            }
            case ERROR_CODES.SDK_API_VERSION_NOT_SUPPORTED:
            case ERROR_CODES.PHONE_NUMBER_NOT_VERIFIED: {
              const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: error.errCode })
              self.rootStore.ToasterStore.showSnackbar(
                {
                  status: SNACKBAR_STATUS.ERROR,
                  error: errorText
                },
                { translate: false, priority: ToasterPriority.HIGH }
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
          mfa_flow: 'FIREBASE_MFA'
        }
      }
    } catch (error) {
      self.handleError(error, 'signInSendOtp')
      return error
    }
  }),
  signUpOtp: flow(function *(signUpOtp: SignUpOtp) {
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
      ErrorHandler.addBreadcrumb('AuthStore::signUpOtp - Trying to signup using OTP')
      const result = yield Api.postUserSignupOTP(signUpOtp)
      const response = self.validateResponse(result.msg)
      if (response?.data && !response?.error) {
        ErrorHandler.addBreadcrumb('AuthStore::signUpOtp - Signup using OTP success')
        self.rootStore.AppStateStore.setAppSessionCount(0)
        self.rootStore.AuthStore.setTutorialShow(true)
        return self.makeFirebaseSession(response.data)
      } else {
        const apiError = response.error
        Logger.log(`AuthStore::signUpOtp - error: ${apiError?.errCode}`)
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
              yield self.sendOTP({ mfa_channels: mfaChannels }, false)
              return { mfa_flow: 'CUSTOM_MFA', flowType: FlowType.SignUpOTP }
            }
            // server doesn't support custom MFA , or the default is not set to custom
            // we are returning with Firebase MFA Flow
            else return <SignUpFlowTypes>{ mfa_flow: 'FIREBASE_MFA', userInfo: { phno: signUpOtp.phno } }
          }
          case 122: {
            if (apiError.data && apiError.data.length !== 0) {
              const error: ObjectType = {}
              apiError.data.forEach((field: string) => {
                if (field === 'username') {
                  error.username = 'This username is already taken. Try a different one'
                } else if (field === 'phno') {
                  error.phno = 'Mobile no. already registered. Please try to log in'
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
                error: errorText
              },
              { translate: false, priority: ToasterPriority.HIGH }
            )
            const extras: ObjectType = signUpOtp.extras || {}
            extras.bypass_refer_check = true
            return self.signUpOtp({ ...signUpOtp, extras: { ...extras } })
          }
          default: {
            self.handleError(apiError, 'signUpOtpFailed', 'signUpOtp')
            return apiError
          }
        }
      }
    } catch (error) {
      Logger.error(`AuthStore::signUpOtp - error: ${error}`, error)
      self.handleError(error, 'signUpOtpFailed', 'signUpOtp')
      return error
    }
  }),
  signInTrueCaller: flow(function *(userData: Record<any, any>) {
    try {
      ErrorHandler.addBreadcrumb('AuthStore::signInTrueCaller - Trying to sign-in using Truecaller')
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
          authType: decodedData?.claims?.cst_auth_type
        }
      } else {
        const apiError = response.error
        Logger.log(`AuthStore::signUpOtp - error: ${apiError?.errCode}`)
        self.handleError(apiError, 'signInTruecallerFailed', 'signInTruecaller')
        switch (apiError?.errCode) {
          case 422131: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText
              },
              { translate: false, priority: ToasterPriority.HIGH }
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
                error: errorText
              },
              { translate: false, priority: ToasterPriority.HIGH }
            )
            const extras = userData.extras || {}
            extras.bypass_refer_check = true
            return self.signInTrueCaller({ ...userData, ...extras })
          }
          case 401009: {
            const errorText = self.rootStore.AppStaticConfigStore.getErrorText({ code: apiError.errCode })
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: errorText
              },
              { translate: false, priority: ToasterPriority.HIGH }
            )
            return { error: apiError?.message }
          }
          default: {
            self.handleError(apiError, 'signInTruecallerFailed', 'signInTruecaller')
            return { error: apiError?.message }
          }
        }
      }
    } catch (error: any) {
      Logger.error(`AuthStore::signInTrueCaller - error: ${error}`, error)
      self.handleError(error, 'signInTruecallerFailed', 'signInTruecaller')
      return { error: error?.message }
    }
  })
})

const activateLegacyUser = (self: any) => ({
  sendOtpLegacyUser: flow(function *(creds: ActivateSendOtp) {
    if ((SERVER_MFA_SUPPORT === 'custom' || SERVER_MFA_SUPPORT === 'both') && DEFAULT_MFA === 'custom') {
      try {
        ErrorHandler.addBreadcrumb('AuthStore::activateLegacyUser - Activate legacy user sending OTP')
        const result = yield Api.postLegacyUserActivateSendOTP(creds)
        if (result.msg.status !== API_OK) {
          Logger.log(`AuthStore::activateLegacyUser - error: ${result.msg.errCode}`)
          self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: result.msg.errMessage }, { translate: false })
          return result.msg.errCode
        } else {
          ErrorHandler.addBreadcrumb('AuthStore::activateLegacyUser - Activate legacy user sending OTP success')
          return result.msg
        }
      } catch (error: any) {
        Logger.error(`AuthStore::activateLegacyUser - error: ${error}`, error)
        self.handleError(error, 'activateLegacyUserOtpFailed', 'activateLegacyUserOtp')
        return error.errCode
      }
    }
  }),

  initLegacyUser: flow(function *(creds: ActivateLegacy) {
    try {
      const result = yield Api.postLegacyUserActivateInit(creds)
      if (result.msg.status === API_OK) {
        return result.msg
      } else {
        if (result.msg?.errCode === 45444) {
          return result.msg.errCode
        } else {
          self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: result.msg.errMessage }, { translate: false })
          Logger.log(`AuthStore::initLegacyUser - error: ${result.msg?.errCode}`)
          return result.msg.errCode
        }
      }
    } catch (err) {
      self.handleError(err, 'initLegacyUserFailed', 'initLegacyUser')
    }
  }),
  updateActivateLegacyUser: flow(function *(creds, userInfo, otp: string, extras?) {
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
            country_code: userInfo.phno.country_code
          },
          email: userInfo.email
        }
      }
      if (extras) payload.extras = extras
      const result = yield Api.postLegacyUserActivateUpdate(payload)
      if (result.msg.status === API_OK) {
        return self.makeFirebaseSession(result.msg.data)
      } else {
        self.rootStore.ToasterStore.showSnackbar(
          {
            status: SNACKBAR_STATUS.ERROR,
            error: result.msg.errMessage
          },
          { translate: false }
        )
        return result.msg.errCode
      }
    } catch (err) {
      self.handleError(err, 'updateLegacyUserFailed', 'updateLegacyUser')
    }
  })
})

const userPassword = (self: any) => ({
  updatePassword: flow(function *(creds: UpdatePass) {
    try {
      const result = yield Api.postUpdatePassword(creds)
      if (result.msg.status === API_OK) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: 'authApi.resetPasswordSuccess' })
        return true
      } else {
        Logger.log(`AuthStore::userPassword - error: ${result.msg?.errCode}`)
        switch (result.msg?.errCode) {
          case ERROR_CODES.INVALID_CREDENTIALS: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.changePasswordInvalidCurrentPassword'
            })
            return result.msg.errCode
          }
          default: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: result.msg.errMessage
            })
            return result.msg.errCode
          }
        }
      }
    } catch (error) {
      Logger.error(`AuthStore::userPassword - error: ${error}`, error)
      self.handleError(error, 'updatePasswordFailed', 'updatePassword')
    }
  }),

  forgetPassword: flow(function *(creds: ForgetPassword) {
    try {
      ErrorHandler.addBreadcrumb('AuthStore::forgetPassword - Sending forgot password request')
      const result = yield Api.putForgetPassword(creds)
      if (result.msg.status === API_OK) {
        ErrorHandler.addBreadcrumb('AuthStore::forgetPassword - Forgot password request success')
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: 'authApi.resetPasswordSuccess' })
        return true
      } else {
        Logger.log(`AuthStore::forgetPassword - error: ${result.msg?.errCode}`)
        switch (result.msg?.errCode) {
          case ERROR_CODES.OTP_LIMIT_EXCEED: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.otpVerificationExceeded'
              },
              { priority: ToasterPriority.HIGH }
            )
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_EXPIRED: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.otpExpired'
              },
              { priority: ToasterPriority.HIGH }
            )
            return result.msg.errCode
          }
          case ERROR_CODES.INVALID_CREDENTIALS: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.changePasswordInvalidCurrentPassword'
              },
              { priority: ToasterPriority.HIGH }
            )
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_INCORRECT: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: 'accountApi.forgotPasswordWrongOtp'
              },
              { priority: ToasterPriority.HIGH }
            )
            return result.msg.errCode
          }
          case ERROR_CODES.REGISTERED_VIA_PHONE_NUMBER: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.registeredViaPhone'
            }, { priority: ToasterPriority.HIGH })
            return result.msg.errCode
          }
          default: {
            self.rootStore.ToasterStore.showSnackbar(
              {
                status: SNACKBAR_STATUS.ERROR,
                error: result.msg.errMessage
              },
              { translate: false, priority: ToasterPriority.HIGH }
            )
            return result.msg.errCode
          }
        }
      }
    } catch (apiError) {
      self.handleError(apiError, 'forgetPasswordFailed', 'forgetPassword')
    }
  }),

  changePassword: flow(function *(creds: ChangePassword) {
    try {
      const commonParams = yield getCommonParams()

      const result = yield Api.putChangePassword({ ...creds, ...commonParams })
      if (result.msg.status === API_OK) {
        self.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: 'accountApi.changePasswordSuccess' })
        return true
      } else {
        Logger.log(`AuthStore::changePassword - error: ${result.msg?.errCode}`)
        switch (result.msg?.errCode) {
          case ERROR_CODES.CURRENT_PASSWORD_INCORRECT: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.changePasswordInvalidCurrentPassword'
            })
            return result.msg.errCode
          }
          case ERROR_CODES.SAME_PASSWORD: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.samePassword'
            })
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_INCORRECT: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.forgotPasswordWrongOtp'
            })
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_LIMIT_EXCEED: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.otpVerificationExceeded'
            })
            return result.msg.errCode
          }
          case ERROR_CODES.OTP_EXPIRED: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.otpExpired'
            })
            return result.msg.errCode
          }
          case ERROR_CODES.INVALID_TOKEN: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'authApi.authTokenExpired'
            })
            return result.msg.errCode
          }
          case ERROR_CODES.INVALID_PASSWORD: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.invalidNewPassword'
            })
            return result.msg.errCode
          }
          default: {
            self.rootStore.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'accountApi.changePasswordFailed'
            })
            return result.msg.errCode
          }
        }
      }
    } catch (apiError) {
      self.handleError(apiError, 'changePasswordFailed', 'changePassword')
    }
  })
})

export const AuthStoreModel = types
  .model('Auth')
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

export type AuthStore = Instance<typeof AuthStoreModel>
