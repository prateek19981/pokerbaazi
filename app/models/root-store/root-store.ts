import { flow, getEnv, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

import { HomeCashGamesGroupsListModel } from '../home-cash-games/home-cash-games-list'
import { HomeCashGamesTablesListModel } from '../home-cash-games/home-cash-games-tables-list'
import { HomeTourneysListModel } from '../home-tourneys/home-tourneys-list-list'
import { HomeTourneysDetailsModel } from '../home-tourneys/home-tourneys-details'

import { PokerModalsModel } from '../poker-modals/poker-modals'
import { PokerTableMainModel } from '../poker-table-main/poker-table-main'

import config from '@config'

import { Storage } from '@utils'
import { AuthStoreModel } from './auth-store'
import { setupRootStore } from './setup-root-store'
import { AppState } from 'react-native'
import { useRef } from 'react'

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

const rootStoreUserDataActions = self => ({
  updateUserSessionAsync,
  saveUserDataAsync,
  removeLastUserDataAsync,
  getUserPasswordByUsername,
  getLastUserDataAsync,
})

const rootStoreActions = self => {
  let appState = AppState.currentState

  const appStateListener = async nextAppState => {
    if (appState.match(/inactive|background/) && nextAppState === 'active') {
      self.AuthDetails.setAppLoaded(false)
      const lobbySocket = await self.env.lobbyConnector.getSocket()

      if (lobbySocket.connected) {
        self.AuthDetails.setAppLoaded(true)

        self.PokerTableMain.OpenTables.map(async table => {
          table.setConnected(false)
          const tableSocket = await table.tableConnector.getSocket()

          if (tableSocket.connected) {
            table.setConnected(true)
          } else {
            console.warn('Unable to connect socket for game table')
          }
        })
      } else {
        console.warn('No connection')
      }
    } else if (nextAppState.match(/inactive|background/)) {
      self.AuthDetails.setAppLoaded(false)
    }

    appState = nextAppState
  }

  const addAppStateListener = () => {
    AppState.addEventListener('change', async state => {
      await self.appStateListener(state)
    })
  }

  const removeAppStateListener = () => {
    AppState.removeEventListener('change', async state => {
      await self.appStateListener(state)
    })
  }

  return {
    appStateListener,
    addAppStateListener,
    removeAppStateListener,
  }
}

const ActiveTableInfoModel = types.model('ActiveTableInfo', {
  tableId: types.string,
  tableIndex: types.number,
})

const rootStoreProps = {
  AuthDetails: types.optional(AuthStoreModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeTourneysList: types.optional(HomeTourneysListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneysDetailsModel, {}),

  PokerModals: types.optional(PokerModalsModel, {}),
  PokerTableMain: types.optional(PokerTableMainModel, {}),
}

const rootStoreViews = self => ({
  get isAppReady() {
    return self.isInternetConnected && self.isAppLoaded && self.PokerTableMain.areAllTablesReady
  },

  get redirectRoute() {
    if (self.isLoggedIn) return 'LobbyNavigator'
    if (self.autoLogout) return 'GuestAutoLogout'
    return config.IS_RELEASE ? 'GuestLoginUsername' : 'AppDebug'
  },
})

export const RootStoreModel = types
  .model('RootStore')
  .extend(withEnvironment)
  .props(rootStoreProps)
  .views(rootStoreViews)
  .actions(rootStoreActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
