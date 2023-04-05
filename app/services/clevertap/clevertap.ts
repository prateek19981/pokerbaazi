import { StyleSheet } from 'react-native'
import CleverTapService from 'clevertap-react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { config } from '@config'

export const CleverTap: any = {

  ...CleverTapService,

  init: () => {
    CleverTap.createNotificationChannel()
    CleverTapService.registerForPush()
    CleverTapService.enableDeviceNetworkInfoReporting(true)

    // getInitialUrl is called to fix the CleverTap InApp listener issue
    CleverTapService.getInitialUrl((data) => console.log(data))
  },

  createNotificationChannel: () => {
    CleverTapService.createNotificationChannelWithSound(
      config.NOTIFICATION_CHANNEL_ID,
      config.NOTIFICATION_CHANNEL_NAME,
      config.NOTIFICATION_CHANNEL_DESC,
      3,
      true,
      'generic.mp3'
    )
    CleverTapService.createNotificationChannelWithSound(
      config.NOTIFICATION_TOURNEY_CHANNEL_ID,
      config.NOTIFICATION_TOURNEY_CHANNEL_NAME,
      config.NOTIFICATION_TOURNEY_CHANNEL_DESC,
      3,
      true,
      'tourney_theme.mp3'
    )
  },

  addNotificationClickedListener: (listener) => {
    CleverTapService.addListener(CleverTap.CleverTapPushNotificationClicked, listener)
  },

  removeNotificationClickedListener: () => {
    CleverTapService.removeListener(CleverTap.CleverTapPushNotificationClicked)
  },

  resumeInAppNotification: () => {
    CleverTapService.resumeInAppNotifications()
  },

  addInAppNotificationClickedListener: (listener) => {
    if (listener) {
      CleverTapService.addListener(CleverTap.CleverTapInAppNotificationButtonTapped, (data) => listener({ data: data.customExtras || data })) }
  },

  getCTUserSegment: () => {
    return new Promise((resolve) => {
      CleverTapService.getAllDisplayUnits((error, response:any) => {
        if (response) {
          if (Device.isIOS) {
            const flatten = StyleSheet.flatten(response)
            const clevertapUserSegment = flatten?.custom_kv?.USER_SEGMENT_ID
            const displayUnitId = flatten?.wzrk_id
            CleverTap.pushNotificationViewedEventForNativeDisplay(displayUnitId)
            resolve(clevertapUserSegment)
          } else {
            if (response.length) {
              const flatten = JSON.parse(response)
              const clevertapUserSegment = flatten?.custom_kv?.USER_SEGMENT_ID
              const displayUnitId = flatten?.wzrk_id
              CleverTap.pushNotificationViewedEventForNativeDisplay(displayUnitId)
              resolve(clevertapUserSegment)
            } else {
              resolve(null)
            }
          }
        } else {
          resolve(error)
        }
      })
    })
  },
  pushNotificationViewedEventForNativeDisplay: (displayUnitId: string) => {
    CleverTapService.pushDisplayUnitViewedEventForID(displayUnitId)
  }
}
