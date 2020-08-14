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
  return loadedUserData.find(item => item.userId === userId)
}

const getUserPasswordByUserName = async (userName) => {
  const loadedUserData = await getAllUserDataAsync(USER_DATA)
  const user = loadedUserData.find(item => item.userName === userName)
  if (user) {
    return user.userPassword
  } else {
    return ''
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
    const loadedUserData = await getAllUserDataAsync(USER_DATA)
    // console.warn('loadedUserData', loadedUserData)
    if (!getUserById(loadedUserData, userId)) { loadedUserData.push(userData) }
    await SecureStore.setItemAsync(key, JSON.stringify(loadedUserData))
  } catch (err) {
    console.error(err)
  }
}

const getLastUserDataAsync = async (key: string, options?: SecureStore.SecureStoreOptions): Promise<InterfaceUserData> => {
  const DEFAULT_DATA = { userId: null, userSession: null, userName: null, userPassword: null }
  try {
    const storageData = await SecureStore.getItemAsync(key, options)
    const parseData = JSON.parse(storageData)
    return parseData[parseData.length - 1] || DEFAULT_DATA
  } catch {
    return DEFAULT_DATA
  }
}

const removeLastUserDataAsync = async (key: string, options?: SecureStore.SecureStoreOptions) => {
  try {
    const storageData = await SecureStore.getItemAsync(key, options)
    const parseData = JSON.parse(storageData)
    if (parseData.length > 2) { parseData.pop() }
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
