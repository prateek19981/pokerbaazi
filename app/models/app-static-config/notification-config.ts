import { config } from '@config'
export const notificationConfig = {
  notificationShow: true,
  maxNotificationShowAttempts: Infinity,
  notificationChannels: [
    {
      channelId: config.NOTIFICATION_CHANNEL_ID,
      channelName: config.NOTIFICATION_CHANNEL_NAME,
      channelDescription: config.NOTIFICATION_CHANNEL_DESC,
      importance: 3,
      showBadge: true,
      soundFileName: 'shahid1.mp3'
    },
    {
      channelId: config.NOTIFICATION_TOURNEY_CHANNEL_ID,
      channelName: config.NOTIFICATION_TOURNEY_CHANNEL_NAME,
      channelDescription: config.NOTIFICATION_TOURNEY_CHANNEL_DESC,
      importance: 3,
      showBadge: true,
      soundFileName: 'tourney_theme.mp3'
    },
    {
      channelId: config.NOTIFICATION_POKER_TV_CHANNEL_ID,
      channelName: config.NOTIFICATION_POKER_TV_CHANNEL_NAME,
      channelDescription: config.NOTIFICATION_POKER_TV_CHANNEL_DESC,
      importance: 3,
      showBadge: true,
      soundFileName: 'poker_tv.mp3'
    }
  ]
}
