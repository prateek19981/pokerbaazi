import RealAsyncStorage from '@react-native-async-storage/async-storage'
import * as Keychain from 'react-native-keychain'
import { MMKV } from 'react-native-mmkv'

import { Logger } from '@baazi-games/rn-services-logger'
import { Sentry } from '@services'
import { Device } from '@baazi-games/rn-utils-device'

const MMKVStorage = new MMKV()

export const Storage = {

  MMKV_STORAGE_ENABLED: MMKVStorage.getBoolean('MMKV_STORAGE_ENABLED'),
  MMKVStorage,
  RealAsyncStorage,

  migrateFromAsyncStorageToMMKV: async () => {
    const mmkvStorageEnabled = MMKVStorage.getBoolean('MMKV_STORAGE_ENABLED')
    if (!mmkvStorageEnabled) {
      const keys = await RealAsyncStorage.getAllKeys()

      try {
        for (const key of keys) {
          const value = await RealAsyncStorage.getItem(key)
          if (value) {
            if (['true', 'false'].includes(value)) {
              MMKVStorage.set(key, value === 'true')
            } else {
              MMKVStorage.set(key, value)
            }
          }
        }
        MMKVStorage.set('MMKV_STORAGE_ENABLED', true)
        Storage.MMKV_STORAGE_ENABLED = true
      } catch (error) {
        Sentry.log('MigrateFromAsyncStorage Error : ' + error)
      }
    }
  },

  migrateFromMMKVToAsyncStorage: async () => {
    const asyncStorageEnabled = !(MMKVStorage.getBoolean('MMKV_STORAGE_ENABLED') ?? true)
    if (!asyncStorageEnabled) {

      const keys = MMKVStorage.getAllKeys()

      try {
        for (const key of keys) {
          const value = MMKVStorage.getString(key)
          if (value) {
            await RealAsyncStorage.setItem(key, value)
          }
        }
        MMKVStorage.set('MMKV_STORAGE_ENABLED', false)
        Storage.MMKV_STORAGE_ENABLED = false
      } catch (error) {
        Sentry.log('MigrateFromMMKVToAsyncStorage Error : ' + error)
      }
    }
  },

  /**
   * Saves a string to storage.
   *
   * @param key The key to fetch.
   * @param value The value to store.
   */
  saveString: async (key: string, value: string, securely: boolean = Device.isProd): Promise<boolean> => {
    try {
      if (securely) {
        await Keychain.setGenericPassword(key, value, { service: key })
      } else if (Storage.MMKV_STORAGE_ENABLED) {
        MMKVStorage.set(key, value)
      } else {
        await RealAsyncStorage.setItem(key, value)
      }
      return true
    } catch {
      return false
    }
  },

  /**
   * Loads a string from storage.
   *
   * @param key The key to fetch.
   */
  loadString: async (key: string, securely: boolean = Device.isProd): Promise<string | null> => {
    try {
      if (securely) {
        const credentials = await Keychain.getGenericPassword({ service: key })
        return credentials ? credentials.password : null
      } else if (Storage.MMKV_STORAGE_ENABLED) {
        return MMKVStorage.getString(key)
      } else {
        return await RealAsyncStorage.getItem(key)
      }
    } catch {
      // not sure why this would fail... even reading the RN docs I'm unclear
      return null
    }
  },

  /**
   * Saves an object to storage.
   *
   * @param key The key to fetch.
   * @param value The value to store.
   */
  save: async (key: string, value: any, securely: boolean = Device.isProd): Promise<boolean> => {
    try {
      await Storage.saveString(key, JSON.stringify(value), securely)
      return true
    } catch (err) {
      Logger.error('Error from save method of Storage: ', err)
      return false
    }
  },

  /**
   * Loads something from storage and runs it through JSON.parse.
   *
   * @param key The key to fetch.
   */
  load: async (key: string, securely: boolean = Device.isProd): Promise<any | null> => {
    try {
      let dataFromStorage: string
      if (securely) {
        const credentials = await Keychain.getGenericPassword({ service: key })
        dataFromStorage = credentials ? credentials.password : null
      } else {
        dataFromStorage = await Storage.loadString(key, securely)
      }
      return dataFromStorage ? JSON.parse(dataFromStorage) : null
    } catch (err) {
      Logger.error('Error from load method of Storage: ', err)
      return null
    }
  },

  /**
   * Removes something from storage.
   *
   * @param key The key to kill.
   */
  remove: async (key: string, securely: boolean = Device.isProd): Promise<void> => {
    try {
      if (securely) {
        await Keychain.resetGenericPassword({ service: key })
      } else if (Storage.MMKV_STORAGE_ENABLED) {
        MMKVStorage.delete(key)
      } else {
        await RealAsyncStorage.removeItem(key)
      }
    } catch {}
  },

  /**
   * Loads all the keys from storage.
   *
   */
  getAllKeys: async (): Promise<any | null> => {
    try {
      if (Storage.MMKV_STORAGE_ENABLED) {
        return MMKVStorage.getAllKeys()
      } else {
        return await RealAsyncStorage.getAllKeys()
      }
    } catch {}
  },

  /**
   * Burn it all to the ground.
   */
  clear: async (): Promise<void> => {
    try {
      if (Storage.MMKV_STORAGE_ENABLED) {
        MMKVStorage.clearAll()
      } else {
        return await RealAsyncStorage.multiRemove(await RealAsyncStorage.getAllKeys())
      }
    } catch {}
  },

  /**
   * Get active storage from here.
   */
  getStorage: () => Storage.MMKV_STORAGE_ENABLED ? MMKVStorage : RealAsyncStorage,

  /**
   * Enable/disable MMKV storage from here.
   */
  enableMMKVStorage: async (enable: boolean) => {
    if (enable) {
      await Storage.migrateFromAsyncStorageToMMKV()
    } else {
      await Storage.migrateFromMMKVToAsyncStorage()
    }
  },

  /**
   * Initialize the storage service from here.
   */
  initStorage: () => {
    Storage.enableMMKVStorage(Storage.MMKV_STORAGE_ENABLED)
  }

}
