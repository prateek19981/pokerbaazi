import CleverTapService from 'clevertap-react-native'
import { config } from '@config'
import { NativeModules } from 'react-native'

export const CleverTap: any = {

  ...CleverTapService,

  createNotificationChannel: () => {
    CleverTapService.createNotificationChannel(
      config.NOTIFICATION_CHANNEL_ID,
      config.NOTIFICATION_CHANNEL_NAME,
      config.NOTIFICATION_CHANNEL_DESC,
      3,
      true
    )
  },

  addNotificationClickedListener: (listener) => {
    CleverTap.addListener(CleverTap.CleverTapPushNotificationClicked, listener)
  },

  removeNotificationClickedListener: () => {
    CleverTap.removeListener(CleverTap.CleverTapPushNotificationClicked)
  }
}

export const CleverTapNativeDisplayService = {
  getClevertapDisplayUnits: async() => {
    const response = await NativeModules.CTNativeDisplay?.getCTDisplayUnits()
    if (response.payload) {
      return JSON.parse(response.payload)
    } else {
      return { error: response?.error, data: '' }
    }
  }
}
