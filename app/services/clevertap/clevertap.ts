import CleverTapService from 'clevertap-react-native'
import { Platform } from 'react-native'
import { config } from '@config'

export const CleverTap = {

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
