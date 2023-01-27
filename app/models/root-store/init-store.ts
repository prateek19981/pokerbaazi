import { onSnapshot } from 'mobx-state-tree'

import { Storage, Device } from '@utils'
import { Sentry } from '@services'

import { Environment } from '../environment'
import { RootStore, RootStoreModel } from './root-store'
import { migrateStore } from './store-migrations'

/**
 * The key we'll be saving our state as within async storage.
 */
const ROOT_STATE_STORAGE_KEY = 'root'

/**
 * Set up the environment that all the models will be sharing.
 *
 * The environment includes other functions that will be picked from some
 * models that get created later. This is how we loosely couple things
 * like events between models.
 */
export const createEnvironment = () => {
  return new Environment()
}

let rootStore: RootStore

const storesToBackup = [
  'VersionStore',
  'PokerTables',
  'AuthStore',
  'AppBannersStore',
  'AppConfigStore',
  'HomeTourneysListStore',
  'HomeCashGamesGroupsStore',
  'HomeSitAndGoListStore',
  'CashierStore',
  'ReferralStore',
  'AppStaticConfigStore',
  'AppAssetsConfigStore',
  'AudioPlayerStore',
  'UserStore',
  'BiometricsStore',
  'AppStateStore',
  'PokerShuffledStore'
]

if (!Device.isRelease) {
  storesToBackup.push('DebuggerStore')
}

export async function initStore() {
  if (!rootStore) {
    const env = createEnvironment()
    try {
      let dataFromStorage : any = {}
      for await (const store of storesToBackup) {
        const storeData = (await Storage.load(`${ROOT_STATE_STORAGE_KEY}.${store}`, false)) as RootStore
        if (storeData) {
          dataFromStorage[store] = storeData
        }
      }

      if (Object.keys(dataFromStorage).length) {
        const storeMigrationResult = migrateStore(dataFromStorage)
        dataFromStorage = storeMigrationResult.data

        const validationErrors = RootStoreModel.validate(dataFromStorage, [{ path: '', type: RootStoreModel }])

        if (validationErrors.length) {
          Sentry.log(`********* Root store validation failed ********* `)
          validationErrors.forEach(validationError => {
            Sentry.log('RootStore' + validationError.context.map(context => context.path).join('/'), validationError.message)
          })
          rootStore = RootStoreModel.create({}, env)
        } else {
          if (storeMigrationResult.storesMigrated?.length) {
            for (const store of storeMigrationResult.storesMigrated) {
              await Storage.save(`${ROOT_STATE_STORAGE_KEY}.${store}`, dataFromStorage[store], false)
            }
          }
          // await Storage.save(`${ROOT_STATE_STORAGE_KEY}.VersionStore`, { storeVersion: 0 }, false)
          rootStore = RootStoreModel.create(dataFromStorage, env)
        }
      } else {
        rootStore = RootStoreModel.create({}, env)
      }
    } catch (e) {
      Sentry.log(`Initial root store error: ${e}`)
      rootStore = RootStoreModel.create({}, env)
    }

    storesToBackup.forEach(store => {
      onSnapshot(rootStore[store], (snapshot: any) => {
        let save = snapshot
        if (store === 'PokerTables') {
          save = {
            pokerTableSettings: snapshot.pokerTableSettings,
            emojiUsed: snapshot.emojiUsed,
            recentlyPlayedCashGames: snapshot.recentlyPlayedCashGames
          }
        }
        Storage.save(`${ROOT_STATE_STORAGE_KEY}.${store}`, save, false)
      })
    })
  }
  return rootStore
}
