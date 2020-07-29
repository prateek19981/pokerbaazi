import { Instance, SnapshotOut, types } from 'mobx-state-tree'
// import { GameTableListModel } from '..'

/**
 * A RootStore model.
 */
export const RootStoreModel = types
  .model('RootStore', {
    // GameTableListStore: types.optional(GameTableListModel, {}),
  })
  .props({})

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
