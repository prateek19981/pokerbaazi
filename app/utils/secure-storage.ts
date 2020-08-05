import * as SecureStore from 'expo-secure-store'

/**
 * Loads a string from storage.
 *
 * @param key The key to set.
 * @param value The actual value.
 * @param options
 */
export async function setItemAsync(
  key: string,
  value: string,
  options?: SecureStore.SecureStoreOptions,
): Promise<void> {
  try {
    return await SecureStore.setItemAsync(key, value, options)
  } catch {
    return null
  }
}

export async function getItemAsync(
  key: string,
  options?: SecureStore.SecureStoreOptions,
): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key, options)
  } catch {
    return null
  }
}

export async function deleteItemAsync(
  key: string,
  options?: SecureStore.SecureStoreOptions,
): Promise<void> {
  try {
    return await SecureStore.deleteItemAsync(key, options)
  } catch {
    return null
  }
}

export const USER_SESSION_ID = 'USER_SESSION_ID'
export const AUTH_TOKEN = 'AUTH_TOKEN'
export const USER_ID = 'USER_ID'
