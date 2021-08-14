import CleverTapService from 'clevertap-react-native'
import { config } from '@config'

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
