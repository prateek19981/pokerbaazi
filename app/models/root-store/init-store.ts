import { onSnapshot } from 'mobx-state-tree'
import { RootStore, RootStoreModel } from './root-store'
import { Environment } from '../environment'
import { Storage } from '@utils'
import config from '@config'

/**
 * The key we'll be saving our state as within async storage.
 */
const ROOT_STATE_STORAGE_KEY = 'root'

/**
 * Setup the environment that all the models will be sharing.
 *
 * The environment includes other functions that will be picked from some
 * of the models that get created later. This is how we loosly couple things
 * like events between models.
 */
export async function createEnvironment() {
  const env = new Environment()
  await env.setup()
  return env
}

let rootStore: RootStore

// const setupInitialData = data => {
//   return {
//     ...data,
//     AuthDetails: {
//       ...data.AuthDetails,
//       isSessionVerified: false,
//       isLoggedIn: false,
//     },
//     PokerTables: {
//       ...data.PokerTables,
//       activeTable: null,
//       openTables: [],
//     },
//     PokerModals: {},
//   }
// }

export async function initStore() {
  if (!rootStore) {
    let dataFromStorage

    const env = await createEnvironment()

    try {
      dataFromStorage = (await Storage.load(ROOT_STATE_STORAGE_KEY, false)) as RootStore

      // Reset data in MST, assuming we're logged out
      dataFromStorage.AuthDetails.isSessionVerified = false
      dataFromStorage.AuthDetails.isLoggedIn = false
      dataFromStorage.PokerTables.autoOpenTables = null
      dataFromStorage.PokerTables.activeTable = null
      dataFromStorage.PokerTables.openTables = []

      rootStore = RootStoreModel.create(dataFromStorage, env)

      // rootStore = RootStoreModel.create(dataFromStorage, env)
      // const postProcessedData = setupInitialData(dataFromStorage)

    } catch (e) {
      rootStore = RootStoreModel.create({}, env)
      config.IS_DEV && console.tron.error(e.message, null)
    }

    if (config.IS_DEV) {
      env.reactotron.setRootStore(rootStore, dataFromStorage)
    }

    onSnapshot(rootStore, snapshot => Storage.save(ROOT_STATE_STORAGE_KEY, snapshot, false))
  }
  return rootStore
}
