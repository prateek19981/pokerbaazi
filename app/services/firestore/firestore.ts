import firestore from '@react-native-firebase/firestore'
import { ErrorHandler } from '../index'

const CACHE_AGE_MILLIS = 5 * 1000

export class Firestore {
  /**
   *
   *
   * @static
   * @memberof FirestoreService
   */
  static rootStore: { AuthStore: { userId: number } }
  static userId: any

  static cache = {
    userData: { data: null, dataExpiry: 0 },
    globalData: { data: null, dataExpiry: 0 }
  }

  static init = (rootStore: any) => {
    ErrorHandler.addBreadcrumb('Initialising root store for Firestore')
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
          ErrorHandler.addBreadcrumb('user data for firestore not found')
        }
      }

      return Firestore.cache.userData.data

    } catch (error) {
      ErrorHandler.log('getUserData', error)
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
            ErrorHandler.addBreadcrumb('global data for firestore not found')
          }
        }
      }
      return Firestore.cache.globalData.data
    } catch (error) {
      ErrorHandler.log('getGlobalGameData', error)
    }
    return null
  }

  static async updateUserData(userData: { [x: string]: any }, merge = true) {
    try {
      if (this.rootStore.AuthStore.userId) {
        const userDoc = firestore().collection('user').doc(String(this.rootStore.AuthStore.userId))
        if (userDoc) {
          await userDoc.set(userData, { merge })
        } else {
          ErrorHandler.addBreadcrumb('userDoc for firestore not found')
        }
      }
    } catch (error) {
      ErrorHandler.log('updateUserData', error)
    }
  }

  static getOutageData(onResult) {
    const onResultHandler = (documentSnapshot) => {
      const outageData = documentSnapshot?.exists && documentSnapshot?.data()
      if (outageData) {
        ErrorHandler.log(`Firestore::getOutageData - ${JSON.stringify(outageData)}`)
        onResult(outageData)
      }
    }
    const onError = (error) => {
      ErrorHandler.log(`Firestore::getOutageData - error: ${error}`)
    }

    return firestore().collection('outages').doc('mobile').onSnapshot(onResultHandler, onError)
  }
}
