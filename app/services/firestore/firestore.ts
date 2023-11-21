import firestore from '@react-native-firebase/firestore'
import { Logger } from '@baazi-games/rn-services-logger'

const CACHE_AGE_MILLIS = 5 * 1000

export class Firestore {
  /**
   *
   *
   * @static
   * @memberof FirestoreService
   */
  static rootStore: { AuthStore: { userId: { toString: () => string } } }
  static userId: any

  static cache = {
    userData: { data: null, dataExpiry: 0 },
    globalData: { data: null, dataExpiry: 0 }
  }

  static init = (rootStore: any) => {
    Logger.info('Initialising root store for Firestore')
    Firestore.rootStore = rootStore
    firestore().settings({ persistence: true })
  }

  /**
  *  This method can be used to fetch user specific data from the firestore.
  */
  static async getUserData() {
    try {
      const cacheUserData = Firestore.cache.userData
      if ((!cacheUserData.data || cacheUserData.dataExpiry < Date.now()) && this.rootStore.AuthStore.userId) {
        const userDoc = firestore().collection('user').doc(String(this.rootStore.AuthStore.userId))
        if (!userDoc) {
          return null
        }
        const userData = await userDoc.get()
        if (userData?.exists && userData.data()) {
          Firestore.cache.userData = {
            data: userData.data(),
            dataExpiry: Date.now() + CACHE_AGE_MILLIS
          }
          return userData.data()
        } else {
          Logger.error('user data for firestore not found')
        }
      }

      return Firestore.cache.userData.data

    } catch (error) {
      Logger.error('getUserData', error)
    }
    return null
  }

  /**
  *  This method can be used to fetch global data which is common for all users from the firestore.
  */
  static async getGlobalGameData() {
    try {
      const cacheGlobalData = Firestore.cache.globalData
      if (!cacheGlobalData.data || cacheGlobalData.dataExpiry < Date.now()) {
        const globalGameDoc = firestore().collection('global_data').doc('game')
        if (globalGameDoc) {
          const globalGameData = await globalGameDoc.get()
          if (globalGameData?.exists && globalGameData.data()) {
            Firestore.cache.globalData = {
              data: globalGameData.data(),
              dataExpiry: Date.now() + CACHE_AGE_MILLIS
            }
          } else {
            Logger.error('global data for firestore not found')
          }
        }
      }
      return Firestore.cache.globalData.data
    } catch (error) {
      Logger.error('getGlobalGameData', error)
    }
    return null
  }

  static async updateUserData(userData: { [x: string]: any }, merge = true) {
    try {
      if (this.rootStore.AuthStore.userId) {
        const userDoc = firestore().collection('user').doc(this.rootStore.AuthStore.userId.toString())
        if (userDoc) {
          await userDoc.set(userData, { merge })
        } else {
          Logger.error('userDoc for firestore not found')
        }
      }
    } catch (error) {
      Logger.error('updateUserData', error)
    }
  }
}
