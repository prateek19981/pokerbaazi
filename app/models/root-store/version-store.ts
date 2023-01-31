import { types } from 'mobx-state-tree'

// STORE_VERSION will be used to manage the migration on the stores.
// Whenever any existing props of any store is changed,
// We need to increment STORE_VERSION
export const STORE_VERSION = 1

export const VersionModel = types
  .model('VersionStore')
  .props({
    storeVersion: STORE_VERSION
  })
