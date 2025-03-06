import { Logger } from '@baazi-games/rn-services-logger'
import { StoreRef } from '@models'
import { deeplinkNavigate, REDIRECTION_TYPE } from './deeplink-navigate'
import { AudioPlayer, sounds } from './load-sounds'

const parseData = (stringData?: string | object): object | undefined  => {
  if (typeof stringData === 'string') {
    return stringData ? JSON.parse(stringData) : null
  }
  return stringData
}

const getRedirectionData = (notificationData: ObjectType): DeeplinkNavigationDataType | undefined => {
  Logger.log(`NotificationHandler::getRedirectionData - notificationData: ${JSON.stringify(notificationData)}`)
  if (notificationData) {
    try {

      const data: DeeplinkNavigationDataType | undefined = parseData(notificationData)

      if (data) {
        const redirectionData: DeeplinkNavigationDataType = {}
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
        return redirectionData
      }
    } catch (error) {
      Logger.error('NotificationHandler::getRedirectionData - error: ', error)
    }
  }
  return
}

export const handleNotification = (remoteMessage: RemoteMessageDataType): void => {
  Logger.log(`NotificationHandler::getRedirectionData - remoteMessage: ${JSON.stringify(remoteMessage)}`)
  const { notification, data, messageId, sentTime } = remoteMessage

  if (data?.is_visible_in_app !== '0') {

    const notificationSound = data?.wzrk_sound

    const soundId = notificationSound?.replace(/.mp3|.wav/, '')
    if (sounds[soundId]) {
      AudioPlayer.playSoundNew(soundId, true)
    } else {
      AudioPlayer.playSoundNew('generic', true)
    }

    const redirectionData = getRedirectionData(data)

    if (StoreRef.store) {
      const targetId = redirectionData?.redirectionParams?.extraParams?.TARGET_ID
      const milestoneId = redirectionData?.redirectionParams?.extraParams?.MILESTONE_ID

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
          redirectionData
        })
      }
    }
  }
}

export const handleNotificationClicked = (remoteMessage: RemoteMessageDataType): void => {
  Logger.log(`NotificationHandler::handleNotificationClicked - remoteMessage: ${JSON.stringify(remoteMessage)}`)
  const redirectionData  = getRedirectionData(remoteMessage?.data)
  if (redirectionData) {
    deeplinkNavigate(redirectionData)
  }
}
