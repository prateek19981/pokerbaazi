import { onSnapshot } from 'mobx-state-tree'
import { IValidationError } from 'mobx-state-tree/dist/core/type/type-checker'

import { Storage, Device } from '@utils'
import { ErrorHandler, Logger } from '@services'

import { Environment } from '../environment'
import { RootStore, RootStoreModel } from './root-store'
import { migrateStore } from './store-migrations'
import { STORE_VERSION } from './version-store'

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

export const StoreRef: { store?: RootStore } = { store: undefined }

const storesToBackup = [
  'VersionStore',
  'PokerTables',
  'AuthStore',
  'AppBannersStore',
  'AppConfigStore',
  'HomeTourneysListStore',
  'HomeCashGamesGroupsStore',
  'HomeCashGamesTables',
  'HomeSitAndGoListStore',
  'CashierStore',
  'ReferralStore',
  'AppStaticConfigStore',
  'AppAssetsConfigStore',
  'AudioPlayerStore',
  'UserStore',
  'BiometricsStore',
  'AppStateStore',
  'PaymentStore',
  'BadBeatCounterStore',
  'WithDrawStore',
  'MissionsStore',
  'HomeOpenFaceGroupsStore',
  'HomeOpenFaceTables',
  'AppInboxStore',
  'OfcRewardsStore',
  'PokerShuffledStore',
  'PersonalisedTargetStoreV2',
  'TrophyCabinetStore'
]

if (!Device.isRelease) {
  storesToBackup.push('DebuggerStore')
}

export const initStore = async(): Promise<RootStore> => {
  if (!StoreRef.store) {
    try {
      let dataFromStorage: object = {}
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
          validationErrors.forEach((validationError: IValidationError): void => {
            ErrorHandler.addBreadcrumb(`RootStore ${validationError.context.map((context) => context.path).join('/')} - ${validationError.message}`)
          })
          StoreRef.store = RootStoreModel.create({}, Environment)
          Logger.log('Root store validation failed')
        } else {
          if (storeMigrationResult.storesMigrated?.length) {
            for (const store of storeMigrationResult.storesMigrated) {
              await Storage.save(`${ROOT_STATE_STORAGE_KEY}.${store}`, dataFromStorage[store], false)
            }
          }
          // await Storage.save(`${ROOT_STATE_STORAGE_KEY}.VersionStore`, { storeVersion: 0 }, false)
          StoreRef.store = RootStoreModel.create(dataFromStorage, Environment)
        }
      } else {
        await Storage.save(`${ROOT_STATE_STORAGE_KEY}.VersionStore`, { storeVersion: STORE_VERSION }, false)
        StoreRef.store = RootStoreModel.create({}, Environment)
      }
    } catch (e) {
      Logger.error(`Initial root store error: ${e}`, e)
      await Storage.save(`${ROOT_STATE_STORAGE_KEY}.VersionStore`, { storeVersion: STORE_VERSION }, false)
      StoreRef.store = RootStoreModel.create({}, Environment)
    }

    storesToBackup.forEach((store) => {
      onSnapshot(StoreRef.store?.[store], (snapshot: ObjectType) => {
        let save = snapshot
        if (store === 'PokerTables') {
          save = {
            pokerTableSettings: snapshot.pokerTableSettings,
            emojiUsed: snapshot.emojiUsed,
            throwableUsed: snapshot.throwableUsed,
            recentlyPlayedCashGames: snapshot.recentlyPlayedCashGames,
            rabbitTapEmoji: snapshot.rabbitTapEmoji,
            preflopExtraTimerInfoCount: snapshot.preflopExtraTimerInfoCount,
            preflopExtraTimerSheetCount: snapshot.preflopExtraTimerSheetCount,
            splashThePotInfoSheetCount: snapshot.splashThePotInfoSheetCount
          }
        }
        Storage.save(`${ROOT_STATE_STORAGE_KEY}.${store}`, save, false)
      })
    })
  }
  return StoreRef.store
}
