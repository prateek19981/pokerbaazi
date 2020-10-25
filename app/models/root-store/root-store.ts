import { flow, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

import { HomeCashGamesGroupsListModel } from '../home-cash-games/home-cash-games-list'
import { HomeCashGamesTablesListModel } from '../home-cash-games/home-cash-games-tables-list'
import { HomeTourneysListModel } from '../home-tourneys/home-tourneys-list-list'
import { HomeTourneysDetailsModel } from '../home-tourneys/home-tourneys-details'

import { PokerModalsModel } from '../poker-modals/poker-modals'
import { PokerTableMainModel } from '../poker-tables/poker-table-main'
import { AuthStoreModel } from './auth-store'
import { AppState, AppStateStatus } from 'react-native'

const rootStoreProps = {
  AuthDetails: types.optional(AuthStoreModel, {}),
  PokerModals: types.optional(PokerModalsModel, {}),
  PokerTables: types.optional(PokerTableMainModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeTourneysList: types.optional(HomeTourneysListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneysDetailsModel, {}),
}

const rootStoreActions = self => {
  let appState = AppState.currentState

  const appStateListener = flow(function*(nextAppState: AppStateStatus) {

    // NOTE: Following code has been check to work consistently across iOS/Android.

    if (appState !== 'active' && nextAppState === 'active') {
      yield self.AuthDetails.check()
      yield self.PokerTables.checkTableConnections()
    }

    if (appState === 'active' && nextAppState !== 'active') {
      self.AuthDetails.setAppLoaded(false)
    }

    appState = nextAppState
  })

  const attachAppStateListener = flow(function*() {
    AppState.addEventListener('change', async state => {
      await self.appStateListener(state)
    })
  })

  const detachAppStateListener = flow(function*() {
    AppState.removeEventListener('change', async state => {
      await self.appStateListener(state)
    })
  })

  return {
    appStateListener,
    // checkLobbyConnection,
    // checkTableConnections,
    attachAppStateListener,
    detachAppStateListener,
  }
}

const rootStoreViews = self => ({
  get isAppLoaded() {
    return self.AuthDetails && self.AuthDetails.isAppLoaded
  },
  get canStartApp() {
    return self.AuthDetails && self.AuthDetails.isSessionVerified && (
      !self.AuthDetails.isLoggedIn || (self.PokerTables && !!self.PokerTables.getPlayTables)
    )
  },
  get isPlayingTable() {
    return self.PokerTables && self.PokerTables.getPlayTables && self.PokerTables.getPlayTables.length > 0
  },
  get lobbyConnector() {
    return self.AuthDetails && self.AuthDetails.lobbyConnector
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
