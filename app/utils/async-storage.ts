import RealAsyncStorage from '@react-native-community/async-storage'

/**
 * Loads a string from storage.
 *
 * @param key The key to fetch.
 */
const loadString = async (key: string): Promise<string | null> => {
  try {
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
const saveString = async (key: string, value: string): Promise<boolean> => {
  try {
    await RealAsyncStorage.setItem(key, value)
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
const load = async (key: string): Promise<any | null> => {
  try {
    const almostThere = await RealAsyncStorage.getItem(key)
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
const save = async (key: string, value: any): Promise<boolean> => {
  try {
    await RealAsyncStorage.setItem(key, JSON.stringify(value))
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
const remove = async (key: string): Promise<void> => {
  try {
    await RealAsyncStorage.removeItem(key)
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
