import * as StoreReview from 'expo-store-review'
import { Device } from '@baazi-games/rn-utils-device'
import { Firestore } from '@services'
import { Logger } from '@baazi-games/rn-services-logger'
import { Alert, Linking, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { translate } from '@translate'
import { TRACK_EVENTS, trackEventCleverTap } from './track-events'
import { StoreRef } from '@models'
import { config } from '@config'
import { BottomSheetDialogFooterButtonsInterface, BottomSheetDialogProps } from '@components'
import { colors } from '../theme/colors/colors'

export const styles = StyleSheet.create({

  LaterStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue04
  } as ViewStyle,

  LaterTextStyle: {
    color: colors.palette.blue04,
  } as TextStyle,
})

interface AppReviewDataInterface {
  lastRequestedTimestamp: number
  requestedCount: number
  lastReviewAction: REVIEW_ACTION
}

const FUTURE_DAYS_YES = Device.isRelease
  ? 7 // 7 Days
  : (0.2 / 24 / 60) // 12 seconds
const FUTURE_DAYS_NO = Device.isRelease
  ? 4 // 7 Days
  : (0.2 / 24 / 60) // 12 seconds

let firebaseUserData = null

enum REVIEW_ACTION {
  YES = 'Yes',
  NO = 'No',
  GIVE_FEEDBACK = 'Give Feedback',
  SKIP_FEEDBACK = 'Skip'
}

const BottomSheetID = 'APP_REVIEW_GIVE_FEEDBACK'

const onReviewAction = async (reviewSelected: REVIEW_ACTION) => {
  trackEventCleverTap(TRACK_EVENTS.APP_STORE_REVIEW_SELECTED, StoreRef.store.AuthStore, {
    selection: reviewSelected
  })
  const appReviewData: AppReviewDataInterface = {
    lastRequestedTimestamp: Date.now(),
    requestedCount: Number(firebaseUserData?.appReviewData?.requestedCount || 0) + 1,
    lastReviewAction: reviewSelected
  }
  Logger.log('updating new firestore data', appReviewData)
  await Firestore.updateUserData({ appReviewData })
}

const shouldRequestReview = async () => {
  if (StoreRef.store.AppStaticConfigStore.appReviewConfig?.enabled) {
    Logger.log('review is not enabled for user')
    return false
  }

  if (!firebaseUserData) {
    firebaseUserData = await Firestore.getUserData()
  }
  Logger.log('shouldRequestReview', { firebaseUserData })
  const appReviewData: AppReviewDataInterface = firebaseUserData?.appReviewData || {
    lastRequestedTimestamp: 0,
    requestedCount: 0,
    lastReviewAction: REVIEW_ACTION.NO,
  }

  const currentTimeStamp = Date.now()
  const FUTURE_DAYS_MULTIPLIER =
    (appReviewData.lastReviewAction === REVIEW_ACTION.NO
      ? FUTURE_DAYS_NO
      : FUTURE_DAYS_YES
    ) * 24 * 60 * 60 * 1000
  const futureTimestamp = appReviewData.lastRequestedTimestamp + FUTURE_DAYS_MULTIPLIER

  Logger.log(JSON.stringify({
    currentTimeStamp,
    futureTimestamp,
    lastRequestedTimestamp: appReviewData.lastRequestedTimestamp
  }, null, 2))

  return currentTimeStamp > futureTimestamp
}

const openReviewDialog = async () => {
  onReviewAction(REVIEW_ACTION.YES)
  if (await StoreReview.hasAction()) {
    const isAvailable = await StoreReview.isAvailableAsync()
    if (isAvailable) {
      Logger.log('All checks passed. request review now')
      StoreReview.requestReview()
    }
  }
}

const onGiveFeedbackPress = () => {
  trackEventCleverTap(TRACK_EVENTS.APP_STORE_GIVE_FEEDBACK_SELECTED, StoreRef.store.AuthStore, {
    selection: REVIEW_ACTION.GIVE_FEEDBACK
  })
  Linking.openURL('mailto:' + config.SUPPORT_CONFIG.EMAIL_ID)
}

const onLaterPress = () => {
  trackEventCleverTap(TRACK_EVENTS.APP_STORE_GIVE_FEEDBACK_SELECTED, StoreRef.store.AuthStore, {
    selection: REVIEW_ACTION.SKIP_FEEDBACK
  })
  StoreRef.store.ToasterStore.removeBottomSheetDialog(BottomSheetID)
}

const onNegativeReview = () => {
  onReviewAction(REVIEW_ACTION.NO)
  const footerButtons: BottomSheetDialogFooterButtonsInterface[] = [
    { text: REVIEW_ACTION.SKIP_FEEDBACK, buttonStyle: styles.LaterStyle, textStyle: styles.LaterTextStyle, onPress: onLaterPress },
    { text: REVIEW_ACTION.GIVE_FEEDBACK, onPress: onGiveFeedbackPress }
  ]

  const data: BottomSheetDialogProps = {
    id: BottomSheetID,
    header: translate(`commonMessages.appReviewNegativeFeedbackHeader`),
    message: translate(`commonMessages.appReviewNegativeFeedbackMessage`),
    imageSource: null,
    children: null,
    enableDynamicSizing: true,
    footerButtons
  }
  StoreRef.store.ToasterStore.showBottomSheetDialog(data, { translate: false })
}

const reviewApp = async () => {
  if (Device.isIOS && await shouldRequestReview()) {
    Logger.log('Date is valid for review and review is enabled for user')
    Alert.alert(
      translate(`commonMessages.appReviewHeader`),
      translate(`commonMessages.appReviewMessage`),
      [
        { text: REVIEW_ACTION.NO, onPress: onNegativeReview, style: 'destructive' },
        { text: REVIEW_ACTION.YES, onPress: openReviewDialog },
      ]
    )
  } else {
    Logger.log('Date has not come for review yet or review is not enabled for user')
  }
}

export const AppReview = {
  reviewApp,
}
