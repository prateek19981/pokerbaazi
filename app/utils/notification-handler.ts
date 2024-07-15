import { StoreRef } from '@models'
import { deeplinkNavigate, REDIRECTION_TYPE } from './deeplink-navigate'
import { AudioPlayer, sounds } from './load-sounds'

const parseData = (stringData: string | ObjectType) => {
  if (stringData && typeof stringData === 'string') {
    return JSON.parse(stringData)
  }
  return stringData
}

const getRedirectionData = (notificationData: ObjectType) => {
  if (notificationData) {
    try {
      const redirectionData: any = {}

      const data = parseData(notificationData)

      if (data) {
        if (data.wzrk_dl) {
          redirectionData.redirectionType = REDIRECTION_TYPE.DEEPLINK
          redirectionData.redirectionParams = { redirectionUrl: data?.wzrk_dl }
        } else {
          redirectionData.redirectionType = data.redirectionType
          redirectionData.redirectionParams = parseData(data.redirectionParams)
          if (redirectionData.redirectionParams) {
            redirectionData.redirectionParams.extraParams = parseData(redirectionData.redirectionParams.extraParams)
          }
        }
      }
      return redirectionData
    } catch (error) {
      return null
    }
  }

  return null
}

export const handleNotification = async (remoteMessage: ObjectType) => {
  const { notification, data, messageId, sentTime } = remoteMessage

  if (data?.is_visible_in_app !== '0') {

    const notificationSound = data?.wzrk_sound

    const soundId = notificationSound?.replace(/.mp3|.wav/, '')
    if (sounds[soundId]) {
      AudioPlayer.playSoundNew(soundId, true)
    } else {
      AudioPlayer.playSoundNew('generic', true)
    }

    const redirectionData:any = getRedirectionData(data)

    const targetId = redirectionData.redirectionParams?.extraParams?.TARGET_ID
    const milestoneId = redirectionData.redirectionParams?.extraParams?.MILESTONE_ID

    if (targetId && milestoneId) {
      StoreRef.store.AppStateStore.setAchievedMilestone(targetId, milestoneId)
    } else {
      StoreRef.store.ToasterStore.showNotification({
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

export const handleNotificationClicked = async (remoteMessage: ObjectType) => {
  const redirectionData:any = getRedirectionData(remoteMessage?.data)
  if (redirectionData) {
    deeplinkNavigate(redirectionData)
  }
}
