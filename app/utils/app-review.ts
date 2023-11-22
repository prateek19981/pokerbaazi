import * as StoreReview from 'expo-store-review'
import { Device } from '@baazi-games/rn-utils-device'
import { Firestore } from '@services'
import { Logger } from '@baazi-games/rn-services-logger'

interface AppReviewDataInterface {
  lastRequestedTimestamp: number
  requestedCount: number
}

const FUTURE_DAYS = Device.isRelease
  ? 7 // 7 Days
  : (1 / 24 / 30) // 2 minutes
const FUTURE_DAYS_MULTIPLIER = FUTURE_DAYS * 24 * 60 * 60 * 1000

const reviewApp = async () => {
  if (!Device.isIOS) {
    return
  }
  if (await StoreReview.hasAction()) {
    const isAvailable = await StoreReview.isAvailableAsync()
    if (isAvailable) {
      Logger.log('can request review now')
      const firebaseUserData = await Firestore.getUserData()
      Logger.log({ firebaseUserData })
      const appReviewData: AppReviewDataInterface = firebaseUserData?.appReviewData || {
        lastRequestedTimestamp: 0,
        requestedCount: 0
      }

      const currentTimeStamp = Date.now()
      const futureTimestamp = appReviewData.lastRequestedTimestamp + FUTURE_DAYS_MULTIPLIER

      Logger.log(JSON.stringify({ currentTimeStamp, futureTimestamp, lastRequestedTimestamp: appReviewData.lastRequestedTimestamp }, null, 2))

      if (currentTimeStamp > futureTimestamp) {
        Logger.log('All checks passed. request review now')
        appReviewData.lastRequestedTimestamp = currentTimeStamp
        appReviewData.requestedCount = appReviewData.requestedCount + 1
        StoreReview.requestReview()
        Logger.log('updating new firestore data', appReviewData)
        await Firestore.updateUserData({ appReviewData })
      } else {
        Logger.log('date has not come for review')
      }

    }
  }
}

export const AppReview = {
  reviewApp,
}
