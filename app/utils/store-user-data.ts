import { Storage } from '@utils'

export const SECURE_STORAGE_USER_DATA = 'USER_DATA'

interface InterfaceUserData {
  userId: string
  sessionId: string
  username: string
  password: string
  userName: string
  avatarNumber: number
  loyaltyLevelText: string
  realTotalBalance: number
}

const getUserById = (loadedUserData, userId) => loadedUserData && loadedUserData.find(item => item.userId === userId)

export const updateUserSessionAsync = async (key: string, userId: string, newSessionId: string) => {
  const userData = await Storage.load(key, true)
  return userData && userData.map(item => (item.userId === userId ? { ...item, sessionId: newSessionId } : item))
}

export const saveUserDataAsync = async (
  key: string,
  userId: string,
  sessionId: string,
  username: string,
  password: string,
  userName: string,
  avatarNumber: number,
  loyaltyLevelText: string,
  realTotalBalance: number
) => {
  const userData = { userId, sessionId, username, password, userName, avatarNumber, loyaltyLevelText, realTotalBalance }
  const updatedData = (await updateUserSessionAsync(key, userId, sessionId)) || []

  if (!getUserById(updatedData, userId)) updatedData && updatedData.push(userData)

  await Storage.save(key, updatedData, true)
}

export const removeLastUserDataAsync = async (key: string) => {
  const loadedUserData = await Storage.load(key, true)

  if (loadedUserData && loadedUserData.length >= 2) loadedUserData.splice(0, 1)

  await Storage.save(key, loadedUserData, true)
}

export const getUserPasswordByUserName = async (key: string, username: string) => {
  const loadedUserData = await Storage.load(key, true)
  const user = loadedUserData && loadedUserData.find(item => item.username === username)

  return user ? user.password : ''
}

export const getLastUserDataAsync = async (key: string): Promise<InterfaceUserData> => {
  const DEFAULT_DATA = { userId: null, sessionId: null, password: null, username: null, userName: null, avatarNumber: null, loyaltyLevelText: null, realTotalBalance: null }
  const loadedUserData = await Storage.load(key, true)

  return loadedUserData ? loadedUserData[loadedUserData.length - 1] : DEFAULT_DATA
}
