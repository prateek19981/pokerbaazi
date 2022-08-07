import RealAsyncStorage from '@react-native-async-storage/async-storage'
import * as Keychain from 'react-native-keychain'
import { MMKV } from 'react-native-mmkv'

import { Logger } from '@baazi-games/rn-services-logger'
import { Sentry } from '@services'

const MMKVStorage = new MMKV()

// TODO: Remove `hasMigratedFromAsyncStorage` after a while (when everyone has migrated)
const hasMigratedFromAsyncStorage = MMKVStorage.getBoolean('hasMigratedFromAsyncStorage')

// TODO: Remove `hasMigratedFromAsyncStorage` after a while (when everyone has migrated)
const migrateFromAsyncStorage = async () => {
  if (!hasMigratedFromAsyncStorage) {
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
          RealAsyncStorage.removeItem(key)
        }
      }
      MMKVStorage.set('hasMigratedFromAsyncStorage', true)
    } catch (error) {
      Sentry.log('MigrateFromAsyncStorage Error : ' + error)
    }
  }
}
/**
 * Load Storage from here.
 */
const getStorage = () => {
  return MMKVStorage
}

/**
 * Saves a string to storage.
 *
 * @param key The key to fetch.
 * @param value The value to store.
 */
const saveString = async (key: string, value: string, securely :boolean): Promise<boolean> => {
  try {
    if (securely) {
      await Keychain.setGenericPassword(key, value, { service: key })
    } else {
      MMKVStorage.set(key, value)
    }
    return true
  } catch {
    return false
  }
}

/**
 * Loads a string from storage.
 *
 * @param key The key to fetch.
 */
const loadString = async (key: string, securely :boolean): Promise<string | null> => {
  try {
    if (securely) {
      const credentials = await Keychain.getGenericPassword({ service: key })
      return credentials ? credentials.password : null
    } else {
      return MMKVStorage.getString(key)
    }
  } catch {
    // not sure why this would fail... even reading the RN docs I'm unclear
    return null
  }
}

/**
 * Saves an object to storage.
 *
 * @param key The key to fetch.
 * @param value The value to store.
 */
const save = async (key: string, value: any, securely :boolean): Promise<boolean> => {
  try {
    await saveString(key, JSON.stringify(value), securely)
    return true
  } catch (err) {
    Logger.error('Error from save method of Storage: ', err)
    return false
  }
}

/**
 * Loads something from storage and runs it through JSON.parse.
 *
 * @param key The key to fetch.
 */
const load = async (key: string, securely :boolean): Promise<any | null> => {
  try {
    let dataFromStorage: string
    if (securely) {
      const credentials = await Keychain.getGenericPassword({ service: key })
      dataFromStorage = credentials ? credentials.password : null
    } else {
      dataFromStorage = await loadString(key, securely)
    }
    return dataFromStorage ? JSON.parse(dataFromStorage) : null
  } catch (err) {
    Logger.error('Error from load method of Storage: ', err)
    return null
  }
}

/**
 * Removes something from storage.
 *
 * @param key The key to kill.
 */
const remove = async (key: string, securely :boolean): Promise<void> => {
  try {
    if (securely) {
      await Keychain.resetGenericPassword({ service: key })
    } else {
      MMKVStorage.delete(key)
    }
  } catch {}
}

/**
 * Loads all the keys from storage.
 *
 */
const getAllKeys = (): any | null => {
  try {
    return MMKVStorage.getAllKeys()
  } catch {

  }
}

/**
 * Burn it all to the ground.
 */
const clear = (): void => {
  try {
    MMKVStorage.clearAll()
  } catch {}
}

export const Storage = {
  getStorage,
  migrateFromAsyncStorage,
  loadString,
  saveString,
  load,
  save,
  remove,
  getAllKeys,
  clear,
}
