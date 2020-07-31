import { Instance, SnapshotOut, types } from 'mobx-state-tree'
import { GameTableListModel } from '..'

/**
 * A RootStore model.
 */
export const RootStoreModel = types.model('RootStore', {}).props({
  GameTableListStore: types.optional(
    types.late(() => GameTableListModel),
    {
      tables: [],
      isLogin: false,
      alreadyOpenTables: [],
    },
  ),
})

/**
 * The RootStore instance.
 */
export interface RootStore extends Instance<typeof RootStoreModel> {
}

/**
 * The data of a RootStore.
 */
export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {
}
