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

import { getActiveRouteName } from '@utils'
import config from '@config'

const rootStoreProps = {
  AuthDetails: types.optional(AuthStoreModel, {}),
  PokerModals: types.optional(PokerModalsModel, {}),
  PokerTables: types.optional(PokerTableMainModel, {}),
  PlayerStats: types.optional(PlayerStatsModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeTourneysList: types.optional(HomeTourneysListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneysDetailsModel, {}),
  NavigationState: types.frozen({ state: null })
}

const rootStoreViews = self => ({
  get canStartApp() {
    return self.AuthDetails.isSessionVerified
  },
  get isPlayingTable() {
    return self.PokerTables.autoOpenTables && self.PokerTables.autoOpenTables.length > 0
  },
  get lobbyConnector() {
    return self.AuthDetails.lobbyConnector
  },
})

const rootNavStateActions = self => {
  let routeName = null

  const onNavStateChange = (navState) => {
    const previousRouteName = routeName
    const currentRouteName = getActiveRouteName(navState)
    if (previousRouteName !== currentRouteName) {
      config.IS_DEV && console.tron.log(currentRouteName)
    }
    routeName = currentRouteName
    self.NavigationState = { state: navState }
  }

  const initialNavState = () => {
    return self.NavigationState.state
  }

  const resetNavState = flow(function*() {
    self.NavigationState = { state: null }
  })

  return {
    onNavStateChange,
    initialNavState,
    resetNavState,
  }

}

export const RootStoreModel = types
  .model('RootStore')
  .extend(withEnvironment)
  .props(rootStoreProps)
  .views(rootStoreViews)
  .actions(rootNavStateActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
