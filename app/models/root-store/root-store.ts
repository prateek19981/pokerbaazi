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
    appState: false,
    activeGameTableInfo: types.optional(ActiveTableInfoModel, { tableId: '', tableIndex: 0 }),
    isTableLoading: true,
    openTables: types.optional(types.array(types.number), [1]),
    tableIds: types.optional(types.array(types.string), []),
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
