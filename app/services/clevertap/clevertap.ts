import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'
import CleverTapService, { resumeInAppNotifications } from 'clevertap-react-native'
import { StyleSheet } from 'react-native'

export const CleverTap: any = {

  ...CleverTapService,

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
      'goat.wav'
    )
  },

  addNotificationClickedListener: (listener) => {
    CleverTap.addListener(CleverTap.CleverTapPushNotificationClicked, listener)
  },

  removeNotificationClickedListener: () => {
    CleverTap.removeListener(CleverTap.CleverTapPushNotificationClicked)
  },

  resumeInAppNotification: () => {
    resumeInAppNotifications()
  },

  onInAppNotificationClick: (listener) => {
    CleverTap.addListener(CleverTap.CleverTapInAppNotificationButtonTapped, listener)
  },

  getCTUserSegment: () => {
    return new Promise((resolve) => {
      CleverTap.getAllDisplayUnits((error, response) => {
        if (response) {
          if (Device.isIOS) {
            resolve(StyleSheet.flatten(response)?.custom_kv?.USER_SEGMENT_ID)
          } else {
            resolve(response.length ? (JSON.parse(response)?.custom_kv?.USER_SEGMENT_ID) : (''))
          }
        } else {
          resolve(error)
        }
      })
    })
  }
}

export const CleverTapNativeDisplayService = {
  getClevertapDisplayUnits: async() => {
    const response = await NativeModules.CTNativeDisplay?.getCTDisplayUnits()
    if (response?.payload) {
      return JSON.parse(response.payload)
    } else {
      return { error: response?.error, data: '' }
    }
  }
}
