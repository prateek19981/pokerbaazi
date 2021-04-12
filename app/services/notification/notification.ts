import PushNotification, {
  PushNotificationObject,
  PushNotificationPermissions,
  PushNotificationScheduleObject,
} from 'react-native-push-notification'
import PushNotificationIOS from '@react-native-community/push-notification-ios'
import { Platform } from 'react-native'
import { Sentry } from '../sentry'

const isIOS = Platform.OS === 'ios'

export class Notification {
  constructor(onOpenNotification?: any) {
    this.configure(onOpenNotification)
  }

  configure(onOpenNotification) {
    PushNotification.configure({
      onRegister: function(token) {
        console.info('[Notification Service] onRegister: ', token)
      },
      onNotification(notification) {
        if (!notification.data) {
          return
        }
        onOpenNotification && onOpenNotification(notification.data)

        // Only call callback if not from foreground
        if (isIOS) {
          notification.finish(PushNotificationIOS.FetchResult.NoData)
        }
      },
      // IOS only(optional): default: all - Permissions to register.
      // permissions: {
      //   alert: true,
      //   badge: true,
      //   sound: true,
      // },
      // should the initial notification be popped automaticaly
      // default: true
      popInitialNotification: true,
      /**
       * (optional) default: true
       * - Specified if permissions (ios) and token (android and ios) will requested or not
       * - if not, you must call PushNotificationsHundler.requestPermissions() later
       * - if you are not using remote notification or do not have Firebase installed, use this:
       * requestPermissions: Platform.OS === 'ios'
       */
      requestPermissions: true,
    })
  }

  checkPermissions() {
    return new Promise<PushNotificationPermissions>((resolve, reject) => {
      try {
        PushNotification.checkPermissions(permissions => {
          resolve(permissions)
        })
      } catch (err) {
        Sentry.log(`Error at notification:  ${JSON.stringify({ err })}`)
        console.error('Error at notification: ', err)
        reject(err)
      }
    })
  }

  display(notification: PushNotificationObject) {
    PushNotification.localNotification(notification)
  }

  schedule(notification: PushNotificationScheduleObject) {
    PushNotification.localNotificationSchedule(notification)
  }

  cancel(id: string) {
    PushNotification.cancelLocalNotifications({ id })
    // PushNotification.cancelAllLocalNotifications({ id })
  }

  cancelAll() {
    if (isIOS) {
      PushNotificationIOS.removeAllDeliveredNotifications()
    } else {
      PushNotification.cancelAllLocalNotifications()
    }
  }
}
