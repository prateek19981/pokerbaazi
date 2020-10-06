import { Storage } from '@utils'

const SECURE_STORAGE_USER_CREDENTIALS = 'USER_CREDENTIALS'
const SECURE_STORAGE_USER_SESSION = 'USER_SESSION'

export const saveCredentials = async (username: string, password: string) => {
  const userCredentials = { username, password }
  const credentialListFromStorage = (await Storage.load(SECURE_STORAGE_USER_CREDENTIALS, true)) || []
  const credentialListToSave = [
    userCredentials,
    ...credentialListFromStorage.filter(item => item.username.toLowerCase() !== username.toLowerCase())
  ]
  await Storage.save(SECURE_STORAGE_USER_CREDENTIALS, credentialListToSave, true)
}
export const saveUserSessionData = async (
  userId: string,
  sessionId: string,
  userName: string,
  avatarNumber: number,
  loyaltyLevelText: string,
  realTotalBalance: number,
) => {
  const sessionData = { userId, sessionId, userName, avatarNumber, loyaltyLevelText, realTotalBalance }
  const userData = await Storage.save(SECURE_STORAGE_USER_SESSION, sessionData, true)
}
