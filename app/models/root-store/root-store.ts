import { flow, Instance, SnapshotOut, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

import { HomeCashGamesGroupsListModel } from '../home-cash-games/home-cash-games-list'
import { HomeCashGamesTablesListModel } from '../home-cash-games/home-cash-games-tables-list'
import { HomeTourneyListModel } from '../home-tourney/home-tourney-list-list'
import { HomeTourneyDetailsModel } from '../home-tourney/home-tourney-details'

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
  HomeTourneysList: types.optional(HomeTourneyListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneyDetailsModel, {}),
  NavigationState: types.frozen({ state: null }),
}

const rootStoreVolatileProps = (self) => ({
  isAppMinimized: false,
})

const rootStoreViews = (self) => ({
  get isPlayingTable() {
    return self.PokerTables.autoOpenTables && self.PokerTables.autoOpenTables.length > 0
  },
  get lobbyConnector() {
    return self.env.lobbyConnector
  },
})

const rootAppStateActions = (self) => {
  return {
    setAppMinimized: flow(function*(value: boolean) {
      if (self.isAppMinimized !== value)
        self.isAppMinimized = value
    }),
  }
}

const rootNavStateActions = (self) => {
  let routeName = null
  return {
    onNavStateChange: (navState) => {
      const previousRouteName = routeName
      const currentRouteName = getActiveRouteName(navState)
      if (previousRouteName !== currentRouteName) {
        config.IS_DEV && console.tron.log(currentRouteName)
      }
      routeName = currentRouteName
      self.NavigationState = { state: navState }
    },
    initialNavState: () => {
      return self.NavigationState.state
    },
    resetNavState: flow(function*() {
      self.NavigationState = { state: null }
    }),
  }
}

export const RootStoreModel = types
  .model('RootStore')
  .extend(withEnvironment)
  .props(rootStoreProps)
  .volatile(rootStoreVolatileProps)
  .views(rootStoreViews)
  .actions(rootAppStateActions)
  .actions(rootNavStateActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
