import { onSnapshot } from 'mobx-state-tree'
import { RootStore, RootStoreModel } from './root-store'
import { Environment } from '../environment'
import { Device, Storage } from '@utils'
import { config } from '@config'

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

export async function initStore() {
  if (!rootStore) {
    let dataFromStorage
    const env = await createEnvironment()
    if (config.MODE === 'dev') {
      try {
        dataFromStorage = (await Storage.load(ROOT_STATE_STORAGE_KEY, false)) as RootStore
        rootStore = RootStoreModel.create(dataFromStorage, env)
      } catch (e) {
        rootStore = RootStoreModel.create({}, env)
        Device.isExpo && console.tron.error(e.message, null)
      }
      if (Device.isExpo) {
        env.reactotron.setRootStore(rootStore, dataFromStorage)
      }
      onSnapshot(rootStore, snapshot => {
        Storage.save(ROOT_STATE_STORAGE_KEY, snapshot, false)
      })
    } else {
      rootStore = RootStoreModel.create({}, env)
    }
  }
  return rootStore
}
