import { onSnapshot } from 'mobx-state-tree'
import { RootStore, RootStoreModel } from './root-store'
import { Environment } from '../environment'
import { Device, Storage } from '@utils'
import { initialBetOptions } from '../poker-tables/poker-table-main'
import _ from 'lodash'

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

    try {
      dataFromStorage = (await Storage.load(ROOT_STATE_STORAGE_KEY, false)) as RootStore
      if (dataFromStorage && !dataFromStorage.PokerTables.pokerTableSettings.currentSettings.betOptions) {
        dataFromStorage.PokerTables.pokerTableSettings.currentSettings.betOptions = _.cloneDeep(initialBetOptions)
      }
      rootStore = RootStoreModel.create(dataFromStorage, env)
    } catch (e) {
      rootStore = RootStoreModel.create({}, env)
    }
    onSnapshot(rootStore, (snapshot: any) => {
      const save = Device.isDebug ? snapshot : {
        PokerTables: {
          pokerTableSettings: snapshot.PokerTables.pokerTableSettings,
        },
        AppBannersStore: {
          lastUpdatedBannerTimestamp: snapshot.AppBannersStore.lastUpdatedBannerTimestamp,
          lastShownBannerTimestamp: snapshot.AppBannersStore.lastShownBannerTimestamp,
          timesBannerShown: snapshot.AppBannersStore.timesBannerShown
        }
      }
      Storage.save(ROOT_STATE_STORAGE_KEY, save, false)
    })
  }
  return rootStore
}
