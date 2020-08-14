import * as SecureStore from 'expo-secure-store'
import { USER_DATA } from './constants'

interface InterfaceUserData {
  userId: string,
  userSession: string,
  userName: string,
  userPassword: string,
}

const getAllUserDataAsync = async (key: string, options?: SecureStore.SecureStoreOptions): Promise<Array<InterfaceUserData>> => {
  try {
    const storageData = await SecureStore.getItemAsync(key, options)
    const parsedAllUserData = JSON.parse(storageData)
    return parsedAllUserData || []
  } catch {
    return []
  }
}

const getUserById = (loadedUserData, userId) => {
  return loadedUserData && loadedUserData.find(item => item.userId === userId)
}

const getUserPasswordByUserName = async (userName) => {
  const loadedUserData = await getAllUserDataAsync(USER_DATA)
  const user = loadedUserData && loadedUserData.find(item => item.userName === userName)
  if (user) {
    return user.userPassword
  } else {
    return ''
  }
}

const updateUserSessionAsync = async (key: string, userId: string, newUserSession: string, options?: SecureStore.SecureStoreOptions) => {
  try {
    const storageData = await SecureStore.getItemAsync(key, options)
    const parseData = JSON.parse(storageData)
    return parseData && parseData.map((item) => {
      if (item.userId === userId) {
        return {
          ...item,
          userSession: newUserSession,
        }
      } else {
        return item
      }
    })
  } catch (err) {
    console.error(err)
  }
}

const saveUserDataAsync = async (
  key: string,
  userId: string,
  userSession: string,
  userName: string,
  userPassword: string,
) => {
  try {
    const userData = { userId, userSession, userName, userPassword }
    const updatedData = await updateUserSessionAsync(USER_DATA, userId, userSession)
    // console.warn('updatedData', updatedData)
    if (!getUserById(updatedData, userId)) {
      updatedData && updatedData.push(userData)
    }
    await SecureStore.setItemAsync(key, JSON.stringify(updatedData))
  } catch (err) {
    console.error(err)
  }
}

const getLastUserDataAsync = async (key: string, options?: SecureStore.SecureStoreOptions): Promise<InterfaceUserData> => {
  const DEFAULT_DATA = { userId: null, userSession: null, userName: null, userPassword: null }
  try {
    const storageData = await SecureStore.getItemAsync(key, options)
    const parseData = JSON.parse(storageData)
    return parseData ? parseData[parseData.length - 1] || DEFAULT_DATA : []
  } catch {
    return DEFAULT_DATA
  }
}

const removeLastUserDataAsync = async (key: string, options?: SecureStore.SecureStoreOptions) => {
  try {
    const storageData = await SecureStore.getItemAsync(key, options)
    const parseData = JSON.parse(storageData)
    if (parseData && parseData.length > 2) {
      parseData.pop()
    }
    await SecureStore.setItemAsync(key, JSON.stringify(parseData))
  } catch (err) {
    console.error(err)
  }
}

const getItemAsync = async (key: string, options?: SecureStore.SecureStoreOptions): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync(key, options)
  } catch {
    return null
  }
}

export const Storage = {
  saveUserDataAsync,
  getLastUserDataAsync,
  getUserPasswordByUserName,
  removeLastUserDataAsync,
  getItemAsync,
}
