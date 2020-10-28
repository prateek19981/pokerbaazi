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
// import { NavigationStoreModel } from './navigation-store'
import { AppState, AppStateStatus } from 'react-native'
import { getActiveRouteName } from '@utils'

const rootStoreProps = {
  AuthDetails: types.optional(AuthStoreModel, {}),
  PokerModals: types.optional(PokerModalsModel, {}),
  PokerTables: types.optional(PokerTableMainModel, {}),
  PlayerStats: types.optional(PlayerStatsModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeTourneysList: types.optional(HomeTourneysListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneysDetailsModel, {}),
  NavigationState: types.frozen({ state: undefined })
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

const rootNavStateActions = self => {

  const onNavStateChange = (navState) => {

    // TODO: Keep tron stuff - SY
    //
    // const previousRouteName = routeNameRef.current
    // const currentRouteName = getActiveRouteName(state)
    // if (previousRouteName !== currentRouteName) {
    //   config.IS_DEV && console.tron.log(currentRouteName)
    // }
    // routeNameRef.current = currentRouteName
    // storage.save(persistenceKey, state, false)

    self.NavigationState = { state: navState }
  }

  const initialNavState = () => {
    return self.NavigationState.state
  }

  return {
    onNavStateChange,
    initialNavState
  }

}

const rootAppStateActions = self => {
  let appState = AppState.currentState

  const appStateListener = flow(function*(nextAppState: AppStateStatus) {

    // NOTE: Following conditions for minimize/maximize has been checked
    // to work consistently across iOS/Android. Do not change.

    // - Session is invalid
    // - erase all state in AsyncStorage (except username/password)
    // - not even check table socket connections
    // - terminate any running game table socket connections
    //
    // - Session is valid (we have tables in MobX):
    // - Check game table socket connections
    // - We may or may not have sockets connected
    // - Tables are not connected -> try to reconnect tables
    // - Connected successfully
    // - Could not connect -> same as if session is invalid
    // - Tables were connected ->
    //   - Connected successfully
    // - initRequest/Response (Promise.all) + no animation
    // - No need to re-render game tables
    //
    // * [SM] [PB-1467] Handle session and app open (Minimise/Maximise/App Opens) correctly
    // + Back to lobby -> tab not working
    // - Open without state
    // - Open with state
    // - Open after close
    //
    // - Minimize/maximize
    // - Disconnect/reconnect
    // - Live reload in DEV mode
    // - Force reload in DEV mode
    //
    // - Application states
    // - Navigation state (persists in AsyncStorage)
    // - May contain open tables
    // - User session info (sessionId + userId + isLoggedIn)
    // - User session validity flag (whether session needs to re-validate - check)
    // - Persisted username/password for easier login
    // - Auto-open tables state (retrieve eith on successfull login or successfull session check)

    // If disconnect/reconnect happens -> same scenario as with min/max the app
    // If user force-closes the app, we forcefully invalidate his session

    // Everytime user opens the app, we show login

    if (appState !== 'active' && nextAppState === 'active') {

      // TODO: We're not clearing game table states after app is maximized.
      // TODO: How do we use NavigationState persistence?

      // FIXME: If session is not valid, we should redirect to login.
      // If session re-validation fails, we should erase following states:
      // - Navigation state in AsyncStorage, including open tables
      // - User session info (sessionId + userId + isLoggedIn)
      // - User session validity flag = true
      yield self.AuthDetails.check()

      // FIXME: We're checking table connections even when session is invalid.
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
  .actions(rootNavStateActions)
  .actions(rootAppStateActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
