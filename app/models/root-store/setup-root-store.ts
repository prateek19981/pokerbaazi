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

export async function setupRootStore(callback = null) {
  if (!rootStore) {
    let dataFromStorage

    // Prepare the environment that will be associated with the RootStore
    const env = await createEnvironment()

    try {

      dataFromStorage = (await Storage.load(ROOT_STATE_STORAGE_KEY, false)) as RootStore

      // console.log('dataFromStorage: ', dataFromStorage)

      if (dataFromStorage) {
        dataFromStorage.AuthDetails.isSessionVerified = false
        dataFromStorage.AuthDetails.isLoggedIn = false
        Array.from(dataFromStorage.GameTables.keys()).map(async ele => {
          const tableSocket = await dataFromStorage.GameTables.get(ele).tableConnector.getSocket()
          if (!tableSocket.connected) console.error('No connection for table: ', ele)
        })
      }

      // Load data from storage
      rootStore = RootStoreModel.create(dataFromStorage, env)

    } catch (e) {

      // If there's any problems loading, then let's at least fallback to
      // an empty state instead of crashing
      rootStore = RootStoreModel.create({}, env)

      // But please inform us what happened
      config.IS_DEV && console.tron.error(e.message, null)

    }

    if (config.IS_DEV) {
      //
      // env.reactotron.setRootStore(rootStore, dataFromStorage)
    }

    // Track changes & save to storage
    onSnapshot(rootStore, snapshot => Storage.save(ROOT_STATE_STORAGE_KEY, snapshot, false))

    if (callback) {
      callback(rootStore)
    }
  }

  return rootStore
}
