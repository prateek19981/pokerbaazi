import { request, check, RESULTS, PERMISSIONS, checkNotifications, requestNotifications, NotificationOption } from 'react-native-permissions'
import { Device } from '@baazi-games/rn-utils-device'
import { Logger, Sentry } from '@services'
import { trackEventCleverTap, TRACK_EVENTS } from './track-events'
import { Platform } from 'react-native'

const notificationOption:NotificationOption[] = Device.OS === 'ios' ? ['alert', 'sound', 'badge'] : []

export const requestPermission = async (permission, authStore = null) => {
  request(permission).then((result) => {
    authStore && trackEventCleverTap(TRACK_EVENTS.PUSH_PERMISSION, authStore, {
      status: result
    })
  })
}

export const checkPermission = async (permission, authStore = null) => {
  check(permission)
    .then((result) => {
      switch (result) {
        case RESULTS.UNAVAILABLE:
          break
        case RESULTS.DENIED:
          requestPermission(permission, authStore)
          break
        case RESULTS.LIMITED:
          requestPermission(permission, authStore)
          break
        case RESULTS.GRANTED:
          break
        case RESULTS.BLOCKED:
          break
      }
    })
    .catch((error) => {
      Sentry.log(`Exception in checkPermission: ${JSON.stringify({ error })}, Tried permission: ${JSON.stringify({ permission })}`)
    })
}

export const requestNotificationPermission = async (grantedCallback: ()=>void, blockedCallback:()=>void) => {
  requestNotifications(notificationOption)
    .then(({ settings, status }) => {
      // status can be either blocked or granted , denied is handled in check permission.
      if (status === RESULTS.BLOCKED) {
        return blockedCallback()
      } else if (status === RESULTS.GRANTED) {
        return grantedCallback()
      }
    })
}

export const checkNotificationPermission = async (grantedCallback: ()=>void, blockedCallback:()=>void) => {
  checkNotifications()
    .then(({ settings, status }) => {
      switch (status) {
        case RESULTS.UNAVAILABLE:
          break
        case RESULTS.DENIED: // can happen in sdk>=33, when user dismmised permission dialog
          if (Platform.OS === 'android' && Platform.Version >= 33) {
          } else {
            // ios or android <33
            blockedCallback()
          }
          break
        case RESULTS.LIMITED:
          break
        case RESULTS.GRANTED:
          grantedCallback()
          break
        case RESULTS.BLOCKED:
          blockedCallback()
          break
      }
    })
    .catch((error) => {
      Sentry.log(`Exception in check Notification: ${JSON.stringify({ error })}, Tried permission: notification permission`)
    })
}
export const appTrackingTransparency = async () => {
  Device.isIOS && checkPermission(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY)
}

export const pushNotificationPermission = async (authStore = null) => {
  Device.isAndroid && Device.getAndroidVersion() >= 33 && checkPermission(PERMISSIONS.ANDROID.POST_NOTIFICATIONS, authStore)
}

export const debugNotificationPermissionGranted = async () => {
  try {
    if (Platform.OS === 'android') {
      console.log(Platform.Version)
      const checkRequest = await checkNotifications()
      console.log('check permission ======>', checkRequest)
      Logger.log('Checking Notification permission', checkRequest)
    } else {
      console.log('ios')
      const checkRequest = await checkNotifications()
      console.log('check permission ======>', checkRequest)
      Logger.log('Checking Notification permission', checkRequest)
    }
  } catch (e) {
    console.log(e)
  }
}
