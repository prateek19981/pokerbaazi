import { onSnapshot } from 'mobx-state-tree'
import { RootStore, RootStoreModel } from './root-store'
import { Environment } from '../environment'
import { Device, Storage } from '@utils'
import { initialBetOptions, initialListSwitchItems } from '../poker-tables/poker-table-main'
import _ from 'lodash'
import { Sentry } from '@services'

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
      if (dataFromStorage) {
        const currentSettings = dataFromStorage.PokerTables.pokerTableSettings.currentSettings
        if (!currentSettings.betOptions) {
          currentSettings.betOptions = _.cloneDeep(initialBetOptions)
        }
        if (currentSettings.settingOptions.length !== initialListSwitchItems.length) {
          currentSettings.settingOptions = _.cloneDeep(initialListSwitchItems)
        }
      }
      rootStore = RootStoreModel.create(dataFromStorage, env)
    } catch (e) {
      Sentry.log(`Initial root store error: ${e}`)
      rootStore = RootStoreModel.create({}, env)
    }
    onSnapshot(rootStore, (snapshot: any) => {
      const save = Device.isDebug ? snapshot : {
        PokerTables: {
          pokerTableSettings: snapshot.PokerTables.pokerTableSettings,
          emojiUsed: snapshot.PokerTables.emojiUsed
        },
        AppBannersStore: snapshot.AppBannersStore,
        AppConfigStore: snapshot.AppConfigStore,
        AudioPlayerStore: snapshot.AudioPlayerStore
      }
      Storage.save(ROOT_STATE_STORAGE_KEY, save, false)
    })
  }
  return rootStore
}
