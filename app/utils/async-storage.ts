import RealAsyncStorage from '@react-native-community/async-storage'
import * as RealSecureStore from 'expo-secure-store'

// export const SECURE_STORAGE_USER_SESSION_ID = 'USER_SESSION_ID'
// export const SECURE_STORAGE_USER_ID = 'USER_ID'
// export const SECURE_STORAGE_USER_DATA = 'USER_DATA'

interface InterfaceUserData {
  userId: string,
  userSession: string,
  userName: string,
  userPassword: string,
}

/**
 * Loads a string from storage.
 *
 * @param key The key to fetch.
 */
const loadString = async (key: string, securely: boolean, options?: RealSecureStore.SecureStoreOptions): Promise<string | null> => {
  try {
    if (securely) { return await RealSecureStore.getItemAsync(key, options) }
    return await RealAsyncStorage.getItem(key)
  } catch {
    // not sure why this would fail... even reading the RN docs I'm unclear
    return null
  }
}

/**
 * Saves a string to storage.
 *
 * @param key The key to fetch.
 * @param value The value to store.
 */
const saveString = async (key: string, value: string, securely: boolean, options?: RealSecureStore.SecureStoreOptions): Promise<boolean> => {
  try {
    if (securely) {
      await RealSecureStore.setItemAsync(key, value)
    } else {
      await RealAsyncStorage.setItem(key, value)
    }
    return true
  } catch {
    return false
  }
}

/**
 * Loads something from storage and runs it thru JSON.parse.
 *
 * @param key The key to fetch.
 */
const load = async (key: string, securely: boolean, options?: RealSecureStore.SecureStoreOptions): Promise<any | null> => {
  try {
    let almostThere = null
    if (securely) {
      almostThere = await RealSecureStore.getItemAsync(key, options)
    } else {
      almostThere = await RealAsyncStorage.getItem(key)
    }
    return JSON.parse(almostThere)
  } catch {
    // console.error('error from load method of Async Storage in storage.ts')
    return null
  }
}

/**
 * Saves an object to storage.
 *
 * @param key The key to fetch.
 * @param value The value to store.
 */
const save = async (key: string, value: any, securely: boolean, options?: RealSecureStore.SecureStoreOptions): Promise<boolean> => {
  try {
    if (securely) {
      await RealSecureStore.setItemAsync(key, JSON.stringify(value))
    } else {
      await RealAsyncStorage.setItem(key, JSON.stringify(value))
    }
    return true
  } catch {
    return false
  }
}

/**
 * Removes something from storage.
 *
 * @param key The key to kill.
 */
const remove = async (key: string, securely: boolean, options?: RealSecureStore.SecureStoreOptions): Promise<void> => {
  try {
    if (securely) {
      await RealSecureStore.deleteItemAsync(key)
    } else {
      await RealAsyncStorage.removeItem(key)
    }
  } catch {
  }
}

/**
 * Burn it all to the ground.
 */
const clear = async (): Promise<void> => {
  try {
    await RealAsyncStorage.clear()
  } catch {
  }
}

export const AsyncStorage = {
  loadString,
  saveString,
  load,
  save,
  remove,
  clear,
}
