import { NativeModules } from 'react-native'
import CleverTapService from 'clevertap-react-native'
import { ErrorHandler } from '../error-handler'
import { StoreRef } from '@models'
const CTNotification = NativeModules.CTNotification

type CTUserSegment = {
  cleverTapUserConfigSegment: string
  cleverTapUserBannerSegment: string
}

export const CleverTap = {

  ...CleverTapService,

  init: (): void => {
    CleverTap.createNotificationChannel()
    CleverTapService.registerForPush()
    CleverTapService.enableDeviceNetworkInfoReporting(true)
    // Initializing CT App Inbox
    CleverTapService.initializeInbox()

    // getInitialUrl is called to fix the CleverTap InApp listener issue
    CleverTapService.getInitialUrl(() => console.log('CleverTapService::getInitialUrl - success'))
  },

  createNotificationChannel: (): void => {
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

  addNotificationClickedListener: (listener: FunctionType): void => {
    CleverTapService.addListener(CleverTap.CleverTapPushNotificationClicked, listener)
  },

  removeNotificationClickedListener: (): void => {
    CleverTapService.removeListener(CleverTap.CleverTapPushNotificationClicked)
  },

  resumeInAppNotification: (): void => {
    CleverTapService.resumeInAppNotifications()
  },

  addInAppNotificationClickedListener: (listener: FunctionType): void => {
    if (listener) {
      CleverTapService.addListener(CleverTap.CleverTapInAppNotificationButtonTapped, (data: ObjectType) => listener({ data: data.customExtras || data })) }
  },

  getCTUserSegment: (): Promise<CTUserSegment> => new Promise((resolve) => {
    CleverTapService.getAllDisplayUnits((_error: object, response: object): void => {
      const data = response?.[0]
      if (data) {
        const cleverTapUserConfigSegment = data.custom_kv?.USER_CONFIG_SEGMENT_ID || data.custom_kv?.USER_SEGMENT_ID
        const cleverTapUserBannerSegment = data.custom_kv?.USER_BANNER_SEGMENT_ID || data.custom_kv?.USER_SEGMENT_ID
        const displayUnitId = data.wzrk_id
        CleverTap.pushNotificationViewedEventForNativeDisplay(displayUnitId)
        resolve({
          cleverTapUserConfigSegment,
          cleverTapUserBannerSegment
        })
      } else {
        resolve({
          cleverTapUserConfigSegment: '',
          cleverTapUserBannerSegment: ''
        })
      }
    })
  }),

  pushNotificationViewedEventForNativeDisplay: (displayUnitId: string): void => {
    CleverTapService.pushDisplayUnitViewedEventForID(displayUnitId)
  },

  getNotificationData: (onSuccess: FunctionType): void => {
    CTNotification.readOnceAsync((response: { data: string }): void => {
      if (response?.data) {
        try {
          const item = JSON.parse(response.data)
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

  getAllInboxMessages: (): Promise<object> => new Promise((resolve): void => {
    CleverTapService.getAllInboxMessages((error, response) => {
      if (response) {
        resolve(response)
      } else {
        resolve(error)
      }
    })
  }),

  getInboxMessageUnreadCount: (): Promise<object> => new Promise((resolve): void => {
    CleverTapService.getInboxMessageUnreadCount((error, response) => {
      if (response) {
        resolve(response)
      } else {
        resolve(error)
      }
    })
  }),

  markReadInboxMessageForId: (messageId: string): void => {
    CleverTapService.markReadInboxMessageForId(messageId)
  },

  pushInboxNotificationViewed: (id: string): void => {
    CleverTap.pushInboxNotificationViewedEventForId(id)
  },

  pushInboxNotificationClicked: (id: string): void => {
    CleverTap.pushInboxNotificationClickedEventForId(id)
  }
}
