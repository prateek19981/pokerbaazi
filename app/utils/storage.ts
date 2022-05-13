import RealAsyncStorage from '@react-native-async-storage/async-storage'
import * as Keychain from 'react-native-keychain'

import { Logger } from '@baazi-games/rn-services-logger'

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
      await RealAsyncStorage.setItem(key, value)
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
      return await RealAsyncStorage.getItem(key)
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
    if (securely) {
      await Keychain.setGenericPassword(key, JSON.stringify(value), { service: key })
    } else {
      await RealAsyncStorage.setItem(key, JSON.stringify(value))
    }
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
      dataFromStorage = await RealAsyncStorage.getItem(key)
    }
    return JSON.parse(dataFromStorage)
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
      await RealAsyncStorage.removeItem(key)
    }
  } catch {}
}

/**
 * Loads all the keys from storage.
 *
 */
const getAllKeys = async (): Promise<any | null> => {
  try {
    return await RealAsyncStorage.getAllKeys()
  } catch {}
}

/**
 * Remove multiple keys from storage.
 *
 * @param keys The key to kill.
 */
const multiRemove = async (keys: []): Promise<void> => {
  try {
    await RealAsyncStorage.multiRemove(keys)
  } catch {}
}

/**
 * Load RealAsyncStorage from here.
 *
 */
const getAsyncStorage = async (): Promise<any | null> => {
  return RealAsyncStorage
}

/**
 * Burn it all to the ground.
 */
const clear = async (): Promise<void> => {
  try {
    await RealAsyncStorage.clear()
  } catch {}
}

export const Storage = {
  loadString,
  saveString,
  load,
  save,
  remove,
  getAllKeys,
  multiRemove,
  getAsyncStorage,
  clear,
}
