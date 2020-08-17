// import * as RealSecureStore from 'expo-secure-store'
//
// // export const SECURE_STORAGE_USER_SESSION_ID = 'USER_SESSION_ID'
// // export const SECURE_STORAGE_USER_ID = 'USER_ID'
// // export const SECURE_STORAGE_USER_DATA = 'USER_DATA'
//
// interface InterfaceUserData {
//   userId: string,
//   userSession: string,
//   userName: string,
//   userPassword: string,
// }
//
// const getAllUserDataAsync = async (key: string, options?: RealSecureStore.SecureStoreOptions): Promise<Array<InterfaceUserData>> => {
//   try {
//     const storageData = await RealSecureStore.getItemAsync(key, options)
//     const parsedAllUserData = JSON.parse(storageData)
//     return parsedAllUserData || []
//   } catch {
//     return []
//   }
// }
//
// const getUserById = (loadedUserData, userId) => {
//   return loadedUserData && loadedUserData.find(item => item.userId === userId)
// }
//
// const getUserPasswordByUserName = async (userName) => {
//   const loadedUserData = await getAllUserDataAsync(SECURE_STORAGE_USER_DATA)
//   const user = loadedUserData && loadedUserData.find(item => item.userName === userName)
//   if (user) {
//     return user.userPassword
//   } else {
//     return ''
//   }
// }
//
// const updateUserSessionAsync = async (key: string, userId: string, newUserSession: string, options?: RealSecureStore.SecureStoreOptions) => {
//   try {
//     const storageData = await RealSecureStore.getItemAsync(key, options)
//     const parseData = JSON.parse(storageData)
//     return parseData && parseData.map((item) => {
//       if (item.userId === userId) {
//         return {
//           ...item,
//           userSession: newUserSession,
//         }
//       } else {
//         return item
//       }
//     })
//   } catch (err) {
//     console.error(err)
//   }
// }
//
// const saveUserDataAsync = async (
//   key: string,
//   userId: string,
//   userSession: string,
//   userName: string,
//   userPassword: string,
// ) => {
//   try {
//     const userData = { userId, userSession, userName, userPassword }
//     const updatedData = await updateUserSessionAsync(SECURE_STORAGE_USER_DATA, userId, userSession)
//     // console.warn('updatedData', updatedData)
//     if (!getUserById(updatedData, userId)) {
//       updatedData && updatedData.push(userData)
//     }
//     await RealSecureStore.setItemAsync(key, JSON.stringify(updatedData))
//   } catch (err) {
//     console.error(err)
//   }
// }
//
// const getLastUserDataAsync = async (key: string, options?: RealSecureStore.SecureStoreOptions): Promise<InterfaceUserData> => {
//   const DEFAULT_DATA = { userId: null, userSession: null, userName: null, userPassword: null }
//   try {
//     const storageData = await RealSecureStore.getItemAsync(key, options)
//     const parseData = JSON.parse(storageData)
//     return parseData ? parseData[parseData.length - 1] || DEFAULT_DATA : []
//   } catch {
//     return DEFAULT_DATA
//   }
// }
//
// const removeLastUserDataAsync = async (key: string, options?: RealSecureStore.SecureStoreOptions) => {
//   try {
//     const storageData = await RealSecureStore.getItemAsync(key, options)
//     const parseData = JSON.parse(storageData)
//     if (parseData && parseData.length > 2) {
//       parseData.pop()
//     }
//     await RealSecureStore.setItemAsync(key, JSON.stringify(parseData))
//   } catch (err) {
//     console.error(err)
//   }
// }
//
// const getItemAsync = async (key: string, options?: RealSecureStore.SecureStoreOptions): Promise<string | null> => {
//   try {
//     return await RealSecureStore.getItemAsync(key, options)
//   } catch {
//     return null
//   }
// }
//
// export const SecureStorage = {
//   saveUserDataAsync,
//   getLastUserDataAsync,
//   getUserPasswordByUserName,
//   removeLastUserDataAsync,
//   getItemAsync,
// }
