import RealAsyncStorage from '@react-native-async-storage/async-storage'
import * as RealSecureStorage from 'expo-secure-store'
import * as Keychain from 'react-native-keychain'

/**
 * Saves a string to storage.
 *
 * @param key The key to fetch.
 * @param value The value to store.
 */
const saveString = async (
  key: string,
  value: string,
  securely: boolean,
  options?: Keychain.Options,
): Promise<boolean> => {
  try {
    if (securely) {
      await Keychain.setGenericPassword(key, value, { service: key, ...options })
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
const loadString = async (
  key: string,
  securely: boolean,
  options?: RealSecureStorage.SecureStoreOptions,
): Promise<string | null> => {
  try {
    if (securely) {
      const checkValue = await RealSecureStorage.getItemAsync(key, options)
      if (checkValue) {
        const saved = await saveString(key, checkValue, true)
        if (saved) {
          await RealSecureStorage.deleteItemAsync(key)
        }
        return checkValue
      } else {
        const credentials = await Keychain.getGenericPassword({ service: key })
        return credentials ? credentials.password : null
      }
    }
    return await RealAsyncStorage.getItem(key)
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
const save = async (
  key: string,
  value: any,
  securely: boolean,
  options?: Keychain.Options,
): Promise<boolean> => {
  try {
    if (securely) {
      await Keychain.setGenericPassword(key, JSON.stringify(value), { service: key, ...options })
    } else {
      await RealAsyncStorage.setItem(key, JSON.stringify(value))
    }
    return true
  } catch (err) {
    console.error('Error from save method of Storage: ', err)
    return false
  }
}

/**
 * Loads something from storage and runs it thru JSON.parse.
 *
 * @param key The key to fetch.
 */
const load = async (
  key: string,
  securely: boolean,
  options?: RealSecureStorage.SecureStoreOptions,
): Promise<any | null> => {
  try {
    let almostThere = null
    if (securely) {
      const checkValue = await RealSecureStorage.getItemAsync(key, options)
      if (checkValue) {
        const saved = await save(key, checkValue, true)
        if (saved) {
          await RealSecureStorage.deleteItemAsync(key)
        }
        almostThere = checkValue
      } else {
        const credentials = await Keychain.getGenericPassword({ service: key })
        almostThere = credentials ? credentials.password : null
      }
    } else {
      almostThere = await RealAsyncStorage.getItem(key)
    }
    return JSON.parse(almostThere)
  } catch (err) {
    console.error('Error from load method of Storage: ', err)
    return null
  }
}

/**
 * Removes something from storage.
 *
 * @param key The key to kill.
 */
const remove = async (key: string, securely: boolean, options?: RealSecureStorage.SecureStoreOptions): Promise<void> => {
  try {
    if (securely) {
      await RealSecureStorage.deleteItemAsync(key)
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
    const keys = await RealAsyncStorage.getAllKeys()
    return keys
  } catch {}
}

/**
 * Remove multiple keys from storage.
 *
 * @param keys The key to kill.
 */
const multiRemove = async (keys: [], securely?: boolean, options?: RealSecureStorage.SecureStoreOptions): Promise<void> => {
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
