import { Platform } from 'react-native'
import { request, check, RESULTS, PERMISSIONS, checkNotifications, Permission } from 'react-native-permissions'
import { Device } from '@baazi-games/rn-utils-device'

import { ErrorHandler } from '@services'

import { trackEventCleverTap, TRACK_EVENTS } from './track-events'

export const requestPermission = async (permission: Permission, authStore = null) => {
  request(permission).then((result) => {
    authStore && trackEventCleverTap(TRACK_EVENTS.PUSH_PERMISSION, authStore, {
      status: result
    })
  })
}

export const checkPermission = async (permission: Permission, authStore = null) => {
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
      ErrorHandler.log(`Permissions::checkPermission - permission: ${permission}, error: ${error}`)
    })
}

export const checkNotificationPermission = async (grantedCallback: ()=>void, blockedCallback:()=>void) => {
  checkNotifications()
    .then(({ status }) => {
      switch (status) {
        case RESULTS.UNAVAILABLE:
          break
        case RESULTS.DENIED: // can happen in sdk>=33, when user dismissed permission dialog
          if (Device.isAndroid && Number(Platform.Version) >= 33) {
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
      ErrorHandler.log(`Permissions::checkNotificationPermission - permission: Notification, error: ${error}`)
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
    const checkRequest = await checkNotifications()
    ErrorHandler.addBreadcrumb(`Permissions::debugNotificationPermissionGranted - device: ${Device.OS}, version: ${Platform.Version}, checkRequest: ${JSON.stringify(checkRequest)}`)
  } catch (error) {
    ErrorHandler.log(`Permissions::debugNotificationPermissionGranted - error: ${error}`)
  }
}
