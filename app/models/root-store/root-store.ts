import { flow, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

import { HomeCashGamesGroupsListModel } from '../home-cash-games/home-cash-games-list'
import { HomeCashGamesTablesListModel } from '../home-cash-games/home-cash-games-tables-list'
import { HomeTourneysListModel } from '../home-tourneys/home-tourneys-list-list'
import { HomeTourneysDetailsModel } from '../home-tourneys/home-tourneys-details'

import { PokerModalsModel } from '../poker-modals/poker-modals'
import { PokerTableMainModel } from '../poker-tables/poker-table-main'
import { AuthStoreModel } from './auth-store'
import { PlayerStatsModel } from './player-stats'
import { AppState, AppStateStatus } from 'react-native'

const rootStoreProps = {
  AuthDetails: types.optional(AuthStoreModel, {}),
  PokerModals: types.optional(PokerModalsModel, {}),
  PokerTables: types.optional(PokerTableMainModel, {}),
  PlayerStats: types.optional(PlayerStatsModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeTourneysList: types.optional(HomeTourneysListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneysDetailsModel, {}),
}

const rootStoreViews = self => ({
  get canStartApp() {
    return self.AuthDetails.isSessionVerified && (
      !self.AuthDetails.isLoggedIn || (!!self.PokerTables.autoOpenTables)
    )
  },
  get isPlayingTable() {
    return self.PokerTables.autoOpenTables && self.PokerTables.autoOpenTables.length > 0
  },
  get lobbyConnector() {
    return self.AuthDetails.lobbyConnector
  },
})

const authAppStateActions = self => {
  let appState = AppState.currentState

  const appStateListener = flow(function*(nextAppState: AppStateStatus) {

    // NOTE: Following conditions for minimize/maximize has been checked
    // to work consistently across iOS/Android. Do not change.

    if (appState !== 'active' && nextAppState === 'active') {
      yield self.AuthDetails.check()
      yield self.PokerTables.checkTableConnections()
    }

    // Whenever user minimizes the app, we need to discard
    // current session validity state. In other words, as soon
    // as they minimizes the app, we set a flag indicating that
    // session should be rechecked.
    //
    if (appState === 'active' && nextAppState !== 'active') {
      yield self.AuthDetails.reset()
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
    attachAppStateListener,
    detachAppStateListener,
  }
}

export const RootStoreModel = types
  .model('RootStore')
  .extend(withEnvironment)
  .props(rootStoreProps)
  .views(rootStoreViews)
  .actions(authAppStateActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
