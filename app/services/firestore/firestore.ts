import firestore from '@react-native-firebase/firestore'
import { ErrorHandler } from '../index'
import { SetStateAction } from 'react'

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
    globalData: { data: null, dataExpiry: 0 },
  }

  static init = (rootStore: any) => {
    ErrorHandler.addBreadcrumb(`Firestore::init`)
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
            dataExpiry: Date.now() + CACHE_AGE_MILLIS,
          }
          return userData.data()
        } else {
          ErrorHandler.addBreadcrumb(`Firestore::getUserData - userData not available`)
        }
      }

      return Firestore.cache.userData.data
    } catch (error) {
      ErrorHandler.log(`Firestore::getUserData - error: ${error}`)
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
              dataExpiry: Date.now() + CACHE_AGE_MILLIS,
            }
          } else {
            ErrorHandler.addBreadcrumb(`Firestore::getGlobalGameData - globalGameData not available`)
          }
        }
      }
      return Firestore.cache.globalData.data
    } catch (error) {
      ErrorHandler.log(`Firestore::getGlobalGameData - error: ${error}`)
    }
    return null
  }

  static async updateUserData(userData: { [x: string]: any }, merge = true) {
    try {
      if (this.rootStore.AuthStore.userId) {
        const userDoc = firestore().collection('user').doc(String(this.rootStore.AuthStore.userId))
        if (userDoc) {
          await userDoc.set(userData, { merge })
          Firestore.cache.userData = {
            data: { ...(Firestore.cache.userData.data || {}), ...userData },
            dataExpiry: Date.now() + CACHE_AGE_MILLIS,
          }
        } else {
          ErrorHandler.addBreadcrumb(`Firestore::updateUserData - userData not available`)
        }
      }
    } catch (error) {
      ErrorHandler.log(`Firestore::updateUserData - error: ${error}`)
    }
  }

  static async resetUserData() {
    Firestore.cache.userData = { data: null, dataExpiry: 0 }
  }

  static getOutageData(onResult: { (value: SetStateAction<ObjectType>): void; (arg0: any): void }) {
    const onResultHandler = (documentSnapshot: { exists: any; data: () => any }) => {
      const outageData = documentSnapshot?.exists && documentSnapshot?.data()
      if (outageData) {
        ErrorHandler.addBreadcrumb(`Firestore::getOutageData - ${JSON.stringify(outageData)}`)
        onResult(outageData)
      } else {
        ErrorHandler.addBreadcrumb(`Firestore::getOutageData - outageData not available`)
      }
    }
    const onError = (error: any) => {
      ErrorHandler.log(`Firestore::getOutageData - error: ${error}`)
    }

    return firestore().collection('outages').doc('mobile').onSnapshot(onResultHandler, onError)
  }
}
