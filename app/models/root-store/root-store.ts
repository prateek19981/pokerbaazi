import { Instance, SnapshotOut, types } from 'mobx-state-tree'
import { UserInformationModel } from '../user-info'
import { CashGamesModel } from '../cash-games'
import { TourneysModel } from '../tourneys'
import { rootStoreActions } from './root-store.actions'
import { rootStoreViews } from './root-store.views'
import { OpenGameTableModel } from '../open-game-tables'

const ActiveTableInfoModel = types.model('ActiveTableInfo', {
  tableId: types.string,
  tableIndex: types.number,
})

/**
 * A RootStore model.
 */
export const RootStoreModel = types
  .model('RootStore')
  .props({
    isSessionVerified: false,
    authToken: '',
    sessionId: '',
    isLoggedIn: false,
    autoLogout: false,
    userId: -1,
    loginError: '',
    isAppLoaded: true,
    isInternetConnected: true,
    UserInfoStore: types.optional(UserInformationModel, {}),
    CashGameStore: types.optional(CashGamesModel, {}),
    TourneyStore: types.optional(TourneysModel, {}),
    OpenGameTables: types.optional(OpenGameTableModel, {}),
  })
  .views(rootStoreViews)
  .actions(rootStoreActions)

/**
 * The RootStore instance.
 */
export interface RootStore extends Instance<typeof RootStoreModel> {}

/**
 * The data of a RootStore.
 */
export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
