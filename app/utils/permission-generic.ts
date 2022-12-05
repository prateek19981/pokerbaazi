import { request, check, RESULTS, PERMISSIONS } from 'react-native-permissions'
import { Device } from '@baazi-games/rn-utils-device'
import { Sentry } from '../services/sentry'

export const requestPermission = async (permission) => {
  request(permission).then((result) => {})
}

export const checkPermission = async (permission) => {
  check(permission)
    .then((result) => {
      switch (result) {
        case RESULTS.UNAVAILABLE:
          break
        case RESULTS.DENIED:
          requestPermission(permission)
          break
        case RESULTS.LIMITED:
          requestPermission(permission)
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

export const appTrackingTransparency = async () => {
  Device.isIOS && checkPermission(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY)
}

export const pushNotificationPermission = async () => {
  Device.isAndroid && Device.getAndroidVersion() >= 33 && checkPermission(PERMISSIONS.ANDROID.POST_NOTIFICATIONS)
}
