import { NativeModules } from 'react-native'
import CleverTapService from 'clevertap-react-native'
import { config } from '@config'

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
  }
}

export const CleverTapNativeDisplayService = {
  getClevertapDisplayUnits: async() => {
    try {
      const response = await NativeModules.CTNativeDisplay?.getCTDisplayUnits()
      if (response?.payload) {
        return JSON.parse(response.payload)
      } else {
        return { error: response?.error, data: '' }
      }
    } catch (error) {
      return { error: error?.message || '', data: '' }
    }
  }
}
