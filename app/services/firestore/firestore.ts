import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore'

import { StoreRef } from '@models'
import { ErrorHandler, Logger } from '../index'

const CACHE_AGE_MILLIS = 5 * 1000

export type FirestoreUserDataType = {
  appSessionCount?: number
  aofBuyInCount?: number
  chipsOffloadInfoPopUpCount?: number
  ofcTipEnterFantasyCount?: number
  ofcTipReFantasyCount?: number
  ofcTipGameTypeCount?: number
  chipsOffloadInfoTooltipCount?: number
  ofcTipAutomaticPlacementCount?: number
  equityOutsTooltipCount?: number
  user_lb_winnings_v2?: ObjectType[]
}

export type FirestoreGlobalGameType = {
  total_players: number
}

export type FirestoreOutageDataType = {
  icon: string
  title: string
  message: string
  isDismissable: boolean
}

type FireStoreCacheType = {
  globalData: {
    data?: FirestoreGlobalGameType
    dataExpiry: number
  }
}

const FIRESTORE_CACHE: FireStoreCacheType = {
  globalData: { dataExpiry: 0 }
}

export const Firestore = {

  init: (): void => {
    ErrorHandler.addBreadcrumb('Firestore::init')
    firestore().settings({ persistence: true })
  },

  /**
   *  This method can be used to fetch user specific data from the firestore.
   */
  getUserData: (onResult: (value: FirestoreUserDataType) => void): (() => void) | null  => {
    try {
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const userData = documentSnapshot?.exists && documentSnapshot?.data()
        if (userData) {
          ErrorHandler.addBreadcrumb(`Firestore::getUserData - ${JSON.stringify(userData)}`)
          onResult(userData as FirestoreUserDataType)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getUserData - userData not available')
          onResult({})
        }
      }

      const onError = (error: Error): void => Logger.error(`Firestore::getUserData - error: ${error}`, error)

      return firestore().collection('user').doc(String(StoreRef.store.AuthStore.userId)).onSnapshot(onResultHandler, onError)
    } catch (error) {
      Logger.error(`Firestore::getUserData - error: ${error}`, error)
    }
    return null
  },

  updateUserData: async (userData: FirestoreUserDataType, merge = true): Promise<void> => {
    try {
      if (StoreRef.store.AuthStore.userId) {
        const userDoc = firestore().collection('user').doc(String(StoreRef.store.AuthStore.userId))
        if (userDoc) {
          await userDoc.set(userData, { merge })
        } else {
          ErrorHandler.addBreadcrumb('Firestore::updateUserData - userData not available')
        }
      }
    } catch (error) {
      Logger.error(`Firestore::updateUserData - error: ${error}`, error)
    }
  },

  /**
   *  This method can be used to fetch global data which is common for all users from the firestore.
   */
  getGlobalGameData: async (): Promise<FirestoreGlobalGameType | void> => {
    try {
      const cacheGlobalData = FIRESTORE_CACHE.globalData
      if (!cacheGlobalData.data || cacheGlobalData.dataExpiry < Date.now()) {
        const globalGameDoc = firestore().collection('global_data').doc('game')
        if (globalGameDoc) {
          const globalGameData = await globalGameDoc.get()
          if (globalGameData?.exists && globalGameData.data()) {
            FIRESTORE_CACHE.globalData = {
              data: globalGameData.data() as FirestoreGlobalGameType,
              dataExpiry: Date.now() + CACHE_AGE_MILLIS
            }
          } else {
            ErrorHandler.addBreadcrumb('Firestore::getGlobalGameData - globalGameData not available')
          }
        }
      }
      return FIRESTORE_CACHE.globalData.data
    } catch (error) {
      Logger.error(`Firestore::getGlobalGameData - error: ${error}`, error)
    }
  },

  getOutageData: (onResult: (value: FirestoreOutageDataType) => void): (() => void) | null  => {
    try {
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const outageData = documentSnapshot?.exists && documentSnapshot?.data()
        if (outageData) {
          ErrorHandler.addBreadcrumb(`Firestore::getOutageData - ${JSON.stringify(outageData)}`)
          onResult(outageData as FirestoreOutageDataType)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getOutageData - outageData not available')
        }
      }

      const onError = (error: Error): void => Logger.log(`Firestore::getOutageData - error: ${error}`)

      return firestore().collection('outages').doc('mobile').onSnapshot(onResultHandler, onError)
    } catch (error){
      Logger.error(`Firestore::getOutageData - error: ${error}`, error)
    }
    return null
  }
}
