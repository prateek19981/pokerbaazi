import CleverTapService from 'clevertap-react-native'
import { config } from '@config'
import { NativeModules} from 'react-native'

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
  }
}

export const CleverTapNativeDisplayService = {
  getClevertapDisplayUnits: async() => {
    const response = await NativeModules.CTNativeDisplay.getCTDisplayUnits()
    if (!response?.error) {
      return JSON.parse(response.payload)
    }
    return { error: response?.error, data: '' }
  }
}
