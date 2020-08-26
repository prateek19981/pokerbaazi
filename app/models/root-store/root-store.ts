import { flow, getEnv, IModelType, Instance, SnapshotOrInstance, SnapshotOut, types } from 'mobx-state-tree'
import { Environment } from '../environment'
import { UserInformationModel } from '../user-info'
import { CashGamesModel } from '../cash-games'
import { TourneysModel } from '../tourneys'
import { GameTableModel } from '../game-table'
import { LobbyConnector, LoginConnector } from '@services'
import { Storage } from '@utils'
import config from '@config'
import { rootStoreActions } from './root-store.actions'
import { rootStoreViews } from './root-store.views'

/**
 * A RootStore model.
 */
export const RootStoreModel = types
  .model('RootStore')
  .props({
    isSessionVerified: types.boolean,
    authToken: types.maybe(types.string),
    sessionId: types.maybe(types.string),
    isLoggedIn: types.boolean,
    autoLogout: types.boolean,
    userId: types.maybe(types.number),
    loginError: types.string,
    UserInfoStore: types.optional(UserInformationModel, {}),
    CashGameStore: types.optional(CashGamesModel, {}),
    TourneyStore: types.optional(TourneysModel, {}),
    GameTables: types.map(GameTableModel),
  })
  .views(rootStoreViews)
  .actions(rootStoreActions)

/**
 * The RootStore instance.
 */
export interface RootStore extends Instance<typeof RootStoreModel> {
  // lobbyConnector: IModelType<any, LobbyConnector>
  createGameTableConnection
}

/**
 * The data of a RootStore.
 */
export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}

/**
 * The data and snapshots of a RootStore.
 */
export interface RootStoreSnapshotOrInstance extends SnapshotOrInstance<typeof RootStoreModel> {}
