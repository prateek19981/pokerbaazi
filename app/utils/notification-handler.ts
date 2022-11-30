import { Logger } from '@baazi-games/rn-services-logger'
import { AudioPlayer, sounds } from './load-sounds'

export const handleNotification = async (remoteMessage, store) => {

  const { notification, data, messageId, sentTime } = remoteMessage

  if (data?.is_visible_in_app !== '0') {

    const notificationSound = data?.wzrk_sound

    const soundId = notificationSound?.replace(/.mp3|.wav/, '')
    if (sounds[soundId]) {
      AudioPlayer.playSoundNew(soundId, true)
    } else {
      AudioPlayer.playSoundNew('generic', true)
    }

    const redirectionData:any = {}
    try {
      if (data?.wzrk_dl) {
        redirectionData.redirectionType = 'DEEPLINK'
        redirectionData.redirectionParams = { redirectionUrl: data?.wzrk_dl }
      } else {
        if (data?.redirectionType) {
          redirectionData.redirectionType = data.redirectionType
        }

        const redirectionParams = data.redirectionParams
        if (redirectionParams) {

          if (typeof redirectionParams === 'string') {
            redirectionData.redirectionParams = JSON.parse(redirectionParams)
          } else {
            redirectionData.redirectionParams = redirectionParams
          }

          const extraParams = redirectionData.redirectionParams.extraParams
          if (extraParams) {
            if (typeof extraParams === 'string') {
              redirectionData.redirectionParams.extraParams = JSON.parse(extraParams)
            } else {
              redirectionData.redirectionParams.extraParams = extraParams
            }
          }
        }
      }
    } catch (error) {
      Logger.log('Invalid notification data - ', data.redirectionParams)
    }

    const targetId = redirectionData.redirectionParams?.extraParams?.TARGET_ID
    const milestoneId = redirectionData.redirectionParams?.extraParams?.MILESTONE_ID

    if (targetId && milestoneId) {
      store.AppStateStore.setAchievedMilestone(targetId, milestoneId)
    } else {
      store.ToasterStore.showNotification({
        title: notification?.title || data?.nt || 'PokerBaazi',
        description: notification?.body || data.nm || 'New Notification',
        imageUrl: data?.imageUrl || data?.wzrk_bp || data?.ico,
        data,
        messageId,
        sentTime,
        duration: 5000,
        redirectionData,
      })
    }
  }
}
