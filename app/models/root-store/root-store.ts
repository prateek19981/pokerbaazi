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
import { AppState, AppStateStatus } from 'react-native'
import { useRef } from 'react'

const rootStoreProps = {
  AuthDetails: types.optional(AuthStoreModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeTourneysList: types.optional(HomeTourneysListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneysDetailsModel, {}),

  PokerModals: types.optional(PokerModalsModel, {}),
  PokerTableMain: types.optional(PokerTableMainModel, {}),
}

const rootStoreActions = self => {
  let appState = AppState.currentState

  const checkTableConnections = flow(function*() {
    self.PokerTableMain.OpenTables.forEach(async table => {
      const tableConnector = table.tableConnector
      const tableSocketState = tableConnector.getSocketConnectionState()
      if (!tableSocketState) {
        table.setConnected(false)
        table.setTableInitialized(false)
        table.setDomReady(false)
        const tableSocket = await table.tableConnector.getSocket()

        if (tableSocket.connected) {
          table.setConnected(true)
          table.responseHandler()
          await table.init()
          table.setTableInitialized(true)
          table.setDomReady(true)
        }
      }
    })
  })

  const lobbyConnections = flow(function*() {
    const lobbyConnector = self.env.lobbyConnector
    const lobbySocketState = lobbyConnector.getSocketConnectionState()

    if (!lobbySocketState) {
      self.AuthDetails.setAppLoaded(false)
      const lobbySocket = lobbyConnector.getSocket()

      if (lobbySocket.connected) {
        self.AuthDetails.setAppLoaded(true)
        yield self.checkTableConnections()
      }
    } else {
      self.AuthDetails.setAppLoaded(true)
      yield self.checkTableConnections()
    }
  })

  const appStateListener = flow(function*(nextAppState: AppStateStatus) {
    if (appState.match(/inactive|background/) && nextAppState === 'active') {
      yield self.lobbyConnections()
    } else if (nextAppState.match(/inactive|background/)) {
      self.AuthDetails.setAppLoaded(false)
    }

    appState = nextAppState
  })

  const addAppStateListener = flow(function*() {
    AppState.addEventListener('change', async state => {
      await self.appStateListener(state)
    })
  })

  const removeAppStateListener = flow(function*() {
    AppState.removeEventListener('change', async state => {
      await self.appStateListener(state)
    })
  })

  return {
    appStateListener,
    lobbyConnections,
    checkTableConnections,
    addAppStateListener,
    removeAppStateListener,
  }
}

const rootStoreViews = self => ({
  get isAppReady() {
    return self.AuthDetails.isAppLoaded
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
