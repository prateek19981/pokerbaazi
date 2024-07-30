import { NativeModules } from 'react-native'
import CleverTapService from 'clevertap-react-native'
import { ErrorHandler } from '../error-handler'
import { StoreRef } from '@models'
const CTNotification = NativeModules.CTNotification

export const CleverTap = {

  ...CleverTapService,

  init: () => {
    CleverTap.createNotificationChannel()
    CleverTapService.registerForPush()
    CleverTapService.enableDeviceNetworkInfoReporting(true)
    // Initializing CT App Inbox
    CleverTapService.initializeInbox()

    // getInitialUrl is called to fix the CleverTap InApp listener issue
    CleverTapService.getInitialUrl(() => {})
  },

  createNotificationChannel: () => {
    StoreRef?.store.AppStaticConfigStore.notificationConfig?.notificationChannels?.forEach(item => {
      CleverTapService.createNotificationChannelWithSound(
        item.channelId,
        item.channelName,
        item.channelDescription,
        item.importance,
        item.showBadge,
        item.soundFileName
      )
    })
  },

  addNotificationClickedListener: (listener) => {
    CleverTapService.addListener(CleverTap.CleverTapPushNotificationClicked, listener)
  },

  removeNotificationClickedListener: () => {
    CleverTapService.removeListener(CleverTap.CleverTapPushNotificationClicked)
  },

  resumeInAppNotification: () => {
    CleverTapService.resumeInAppNotifications()
  },

  addInAppNotificationClickedListener: (listener) => {
    if (listener) {
      CleverTapService.addListener(CleverTap.CleverTapInAppNotificationButtonTapped, (data) => listener({ data: data.customExtras || data })) }
  },

  getCTUserSegment: () => {
    return new Promise((resolve) => {
      CleverTapService.getAllDisplayUnits((error, response: any) => {
        const data = response?.[0]
        if (data) {
          const cleverTapUserConfigSegment = data.custom_kv?.USER_CONFIG_SEGMENT_ID || data.custom_kv?.USER_SEGMENT_ID
          const cleverTapUserBannerSegment = data.custom_kv?.USER_BANNER_SEGMENT_ID || data.custom_kv?.USER_SEGMENT_ID
          const displayUnitId = data.wzrk_id
          CleverTap.pushNotificationViewedEventForNativeDisplay(displayUnitId)
          resolve({ cleverTapUserConfigSegment, cleverTapUserBannerSegment })
        } else {
          resolve({})
        }
      })
    })
  },

  pushNotificationViewedEventForNativeDisplay: (displayUnitId: string) => {
    CleverTapService.pushDisplayUnitViewedEventForID(displayUnitId)
  },

  getNotificationData: (onSuccess) => {
    CTNotification.readOnceAsync((data) => {
      if (data?.data) {
        try {
          const item = JSON.parse(data.data)
          onSuccess(item)
        } catch (err) {
          ErrorHandler.log(`CTNotification Error - ${JSON.stringify(err)}`)
        }
      }
    })
  },
  /**
   * Clevertap App Inbox Functions
   */

  getAllInboxMessages: () => {
    return new Promise((resolve) => {
      CleverTapService.getAllInboxMessages((error, response) => {
        if (response) {
          resolve(response)
        } else {
          resolve(error)
        }
      })
    })
  },

  getInboxMessageUnreadCount: () => {
    return new Promise((resolve) => {
      CleverTapService.getInboxMessageUnreadCount((error, response) => {
        if (response) {
          resolve(response)
        } else {
          resolve(error)
        }
      })
    })
  },
  markReadInboxMessageForId: (messageId: string) => {
    CleverTapService.markReadInboxMessageForId(messageId)
  },
  pushInboxNotificationViewed: (id: string) => {
    CleverTap.pushInboxNotificationViewedEventForId(id)
  },
  pushInboxNotificationClicked: (id: string) => {
    CleverTap.pushInboxNotificationClickedEventForId(id)
  }
}
