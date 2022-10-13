import { Logger } from '@baazi-games/rn-services-logger'
import { AudioPlayer, sounds } from './load-sounds'

export const handleNotification = (remoteMessage, store) => {

  const { notification, data, messageId, sentTime } = remoteMessage

  if (data?.is_visible_in_app === '1') {

    const notificationSound = data?.wzrk_sound

    const soundId = notificationSound?.replace(/.mp3|.wav/, '')
    if (sounds[soundId]) {
      AudioPlayer.playSoundNew(soundId, true)
    } else {
      AudioPlayer.playSoundNew('generic', true)
    }

    const redirectionData:any = {}
    try {
      if (data?.redirectionType) {
        redirectionData.redirectionType = data.redirectionType

        redirectionData.redirectionParams = data.redirectionParams ? JSON.parse(data.redirectionParams) : null
      }
    } catch (error) {
      Logger.log('Invalid notification data - ', data.redirectionParams)
    }

    const targetId = redirectionData.redirectionParams?.extraParams?.targetId || redirectionData.redirectionParams?.extraParams?.target_id
    const milestoneId = redirectionData.redirectionParams?.extraParams?.milestoneId || redirectionData.redirectionParams?.extraParams?.milestone_id

    if (targetId && milestoneId) {
      store.AppStateStore.setAchievedMilestone(targetId, milestoneId)
    } else {
      store.ToasterStore.showNotification({
        title: notification?.title || data?.nt || 'PokerBaazi',
        description: notification?.body || data.nm || 'New Notification',
        imageUrl: data?.imageUrl || data?.ico,
        data,
        messageId,
        sentTime,
        duration: 5000,
        redirectionData,
      })
    }
  }
}
