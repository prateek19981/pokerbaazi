import { flow, getEnv, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

import { HomeCashGamesGroupsListModel } from '../home-cash-games/home-cash-games-list'
import { HomeCashGamesTablesListModel } from '../home-cash-games/home-cash-games-tables-list'
import { HomeTourneysListModel } from '../home-tourneys/home-tourneys-list-list'
import { HomeTourneysDetailsModel } from '../home-tourneys/home-tourneys-details'

import { PokerModalsModel } from '../poker-modals/poker-modals'
import { PokerTableTabsModel } from '../poker-table-tabs/poker-table-tabs'

import config from '@config'

import { Storage } from '@utils'

const SECURE_STORAGE_USER_DATA = 'USER_DATA'
const ASYNC_STORAGE_TABLE_SETTINGS = 'TABLE_SETTINGS'

interface InterfaceUserData {
  userId: string
  sessionId: string
  username: string
  password: string
  userName: string
  avatarNumber: number
  loyaltyLevelText: string
  realTotalBalance: number
}

const PlayersCountModel = types.model('PlayersCount').props({
  'cash-games': 0,
  'tournaments': 0,
  'open-face': 0,
  'freerolls': 0,
  'sit-and-go': 0,
})

const getUserById = (loadedUserData, userId) => loadedUserData && loadedUserData.find(item => item.userId === userId)

const updateUserSessionAsync = async (key: string, userId: string, newSessionId: string) => {
  const userData = await Storage.load(key, true)
  return userData && userData.map(item => (item.userId === userId ? { ...item, sessionId: newSessionId } : item))
}

const saveUserDataAsync = async (
  key: string,
  userId: string,
  sessionId: string,
  username: string,
  password: string,
  userName: string,
  avatarNumber: number,
  loyaltyLevelText: string,
  realTotalBalance: number,
) => {
  const userData = { userId, sessionId, username, password, userName, avatarNumber, loyaltyLevelText, realTotalBalance }
  const updatedData = (await updateUserSessionAsync(key, userId, sessionId)) || []
  updatedData && updatedData.push(userData)
  await Storage.save(key, updatedData, true)
}

const removeLastUserDataAsync = async (key: string) => {
  const loadedUserData = await Storage.load(key, true)

  if (loadedUserData && loadedUserData.length >= 2) loadedUserData.splice(0, 1)

  await Storage.save(key, loadedUserData, true)
}

const getUserPasswordByUsername = async (username: string) => {
  const loadedUserData = await Storage.load(SECURE_STORAGE_USER_DATA, true)
  const user = loadedUserData && loadedUserData.find(item => item.username === username)

  return user ? user.password : ''
}

const getLastUserDataAsync = async (): Promise<InterfaceUserData> => {
  const DEFAULT_DATA = {
    userId: null,
    sessionId: null,
    password: null,
    username: null,
    userName: null,
    avatarNumber: null,
    loyaltyLevelText: null,
    realTotalBalance: null,
  }
  const loadedUserData = await Storage.load(SECURE_STORAGE_USER_DATA, true)

  return loadedUserData ? loadedUserData[loadedUserData.length - 1] : DEFAULT_DATA
}

const rootStoreUserDataActions = (self) => ({
  getUserById,
  updateUserSessionAsync,
  saveUserDataAsync,
  removeLastUserDataAsync,
  getUserPasswordByUsername,
  getLastUserDataAsync,
})

const saveTableSettingsAsync = async (tableSettings: any) => {
  const updatedData = await Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
  const isTableSettingsSame = JSON.stringify(updatedData) === JSON.stringify(tableSettings)
  if (!isTableSettingsSame) {
    updatedData && (tableSettings = Object.assign(updatedData, tableSettings))
    await Storage.save(ASYNC_STORAGE_TABLE_SETTINGS, tableSettings, false)
  }
}

const loadTableSettingsAsync = async () => {
  const loadedTableSettingsData = await Storage.load(ASYNC_STORAGE_TABLE_SETTINGS, false)
  return loadedTableSettingsData || null
}

const rootStoreTableSettingsActions = (self) => ({
  saveTableSettingsAsync,
  loadTableSettingsAsync,
})

const ActiveTableInfoModel = types.model('ActiveTableInfo', {
  tableId: types.string,
  tableIndex: types.number,
})

const rootStoreProps = {
  isSessionVerified: false,
  authToken: '',
  sessionId: '',
  isLoggedIn: false,
  autoLogout: false,
  userId: -1,
  loginError: '',
  isAppLoaded: true,
  isInternetConnected: true,
  userNickname: '',
  userBalance: types.optional(types.maybeNull(types.number), 0),
  avatarId: 0,
  userLevel: 'Bronze',
  playersCount: types.optional(PlayersCountModel, {}),

  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeTourneysList: types.optional(HomeTourneysListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneysDetailsModel, {}),

  GamePokerModal: types.optional(PokerModalsModel, {}),
  PokerTableTabs: types.optional(PokerTableTabsModel, {}),
}

const rootStoreViews = (self) => ({

  get isAppReady() {
    return self.isInternetConnected && self.isAppLoaded && self.PokerTableTabs.areAllTablesReady
  },

  get redirectRoute() {
    if (self.isLoggedIn) return 'LobbyNavigator'
    if (self.autoLogout) return 'GuestAutoLogout'
    return config.IS_RELEASE ? 'GuestLoginUsername' : 'AppDebug'
  },

  get avatarImage() {
    return 'avatar-' + (self.avatarId % 8)
  },

})

const rootStoreActions = (self) => {

  const setUserData = (value) => {
    self.userNickname = value.userName
    self.avatarId = Number(value.avatarNumber)
    self.userLevel = value.loyaltyLevelText
    self.userBalance = Number(value.realTotalBalance)
  }

  const setData = (data: any) => {
    Object.keys(data).forEach(key => (self[key] = data[key]))
  }

  const setLoginError = error => (self.loginError = error)
  const setInternetConnection = isConnected => {
    if (isConnected !== self.isInternetConnected) {
      self.isInternetConnected = isConnected
    }
  }
  const login = flow(function* (username, password) {
    try {
      const result = yield self.env.api.login(username, password)

      if (result.kind === 'ok' && result.data) {
        const { authToken, userId } = result.data
        yield self.env.loginConnector.getSocket(authToken)

        const loginSocketResponse = yield self.env.loginConnector.authenticate(username, password)

        if (loginSocketResponse.sessionId) {
          self.setUserData(loginSocketResponse)
          yield saveUserDataAsync(
            SECURE_STORAGE_USER_DATA,
            userId.toString(),
            loginSocketResponse.sessionId.toString(),
            username.toString(),
            password.toString(),
            loginSocketResponse.userName.toString(),
            loginSocketResponse.avatarNumber,
            loginSocketResponse.loyaltyLevelText.toString(),
            loginSocketResponse.realTotalBalance,
          )

          const lobbyConnector = getEnv(self).getLobbyConnector({
            SESSION_ID: loginSocketResponse.sessionId,
            USERNAME: '',
            USER_ID: userId,
          })
          yield lobbyConnector.getSocket()
          lobbyConnector.listenerCount('logout') === 0 && lobbyConnector.once('logout', () => self.setAutoLogout())

          self.setData({
            sessionId: loginSocketResponse.sessionId,
            authToken,
            userId,
            loginError: '',
            isLoggedIn: true,
            autoLogout: false,
          })
        }
      } else self.setLoginError('Login failed! Please try later.')
    } catch (err) {
      console.error('Login error: ', err)
    }
  })

  const checkSession = flow(function* () {
    const userData = yield getLastUserDataAsync()
    const sessionId = userData.sessionId
    const userId = userData.userId

    if (sessionId && userId) {
      self.setAppLoaded(false)
      const lobbyConnector = getEnv(self).getLobbyConnector({
        SESSION_ID: sessionId,
        USERNAME: '',
        USER_ID: userId,
      })

      const listener = () => {
        self.setUserData(userData)
        self.setData({
          sessionId,
          userId: +userId,
          loginError: '',
          isLoggedIn: true,
          autoLogout: false,
          isSessionVerified: true,
        })
        self.setAppLoaded(true)
      }

      const errorListener = async () => {
        await removeLastUserDataAsync(SECURE_STORAGE_USER_DATA)
        self.setAppLoaded(true)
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

        lobbyConnector.listenerCount('logout') === 0 && lobbyConnector.once('logout', () => self.setAutoLogout())

        if (socket.connected) listener()
        else yield errorListener()
      } catch (err) {
        yield errorListener()
      }
    } else {
      self.isSessionVerified = true
    }
  })

  const logout = flow(function* () {
    self.setData({
      sessionId: '',
      authToken: '',
      userId: -1,
      loginError: '',
      isLoggedIn: false,
      autoLogout: false,
      isSessionVerified: true,
    })

    try {
      const result = yield self.env.api.logout('')
      yield self.env.lobbyConnector.logout()
      if (result.kind === 'ok') {
        yield removeLastUserDataAsync(SECURE_STORAGE_USER_DATA)
        // TODO: Should call this on the OpenGameTable model. Commeting out to fix app.
        // self.resetGameTables()
        getEnv(self).removeLobbyConnector()
      } else {
        self.setLoginError('error')
      }
    } catch (err) {
      console.error('Error at logout: ', err)
    }
  })

  const setAutoLogout = flow(function* () {
    self.setData({
      sessionId: '',
      authToken: '',
      userId: -1,
      loginError: '',
      isLoggedIn: false,
      autoLogout: true,
    })

    yield removeLastUserDataAsync(SECURE_STORAGE_USER_DATA)
    self.resetGameTables()
    getEnv(self).removeLobbyConnector()
  })

  const setAppLoaded = value => {
    self.isAppLoaded = value
  }

  const setActiveTableIndexes = array => {
    self.activeTableIndexes = array
  }

  const setInactiveTableIndexes = array => {
    self.inactiveTableIndexes = array
  }

  return {
    setUserData,
    login,
    checkSession,
    logout,
    setAutoLogout,
    setData,
    setLoginError,
    setAppLoaded,
    setInternetConnection,
  }
}

export const RootStoreModel = types
  .model('RootStore')
  .extend(withEnvironment)
  .props(rootStoreProps)
  .views(rootStoreViews)
  .actions(rootStoreActions)
  .actions(rootStoreUserDataActions)
  .actions(rootStoreTableSettingsActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
