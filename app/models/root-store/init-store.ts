import { onSnapshot } from 'mobx-state-tree'
import { RootStore, RootStoreModel } from './root-store'
import { Environment } from '../environment'
import { Device, Storage } from '@utils'
import { Sentry } from '@services'

/**
 * The key we'll be saving our state as within async storage.
 */
const ROOT_STATE_STORAGE_KEY = 'root'

/**
 * Setup the environment that all the models will be sharing.
 *
 * The environment includes other functions that will be picked from some
 * of the models that get created later. This is how we loosely couple things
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
        HomeTourneysListStore: snapshot.HomeTourneysListStore,
        HomeCashGamesGroupsStore: snapshot.HomeCashGamesGroupsStore,
        HomeSitAndGoListStore: snapshot.HomeSitAndGoListStore,
        CashierStore: snapshot.CashierStore,
        ReferralStore: { showHowItWorksSection: snapshot.ReferralStore.showHowItWorksSection },
        AppStaticConfigStore: snapshot.AppStaticConfigStore,
      }
      Storage.save(ROOT_STATE_STORAGE_KEY, save, false)
    })
  }
  return rootStore
}
