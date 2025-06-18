import { Platform } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { check, checkNotifications, Permission, PERMISSIONS, PermissionStatus, request, requestNotifications, RESULTS } from 'react-native-permissions'

import { StoreRef } from '@models'
import { ErrorHandler, Logger } from '@services'

import { TRACK_EVENTS, trackEventCleverTap } from './track-events'

export const checkPermissionStatus = async (permission: Permission): Promise<PermissionStatus> => {
  try {
    const result = await check(permission)
    switch (result) {
      case RESULTS.UNAVAILABLE:
      case RESULTS.BLOCKED:
      case RESULTS.GRANTED:
        return result
      case RESULTS.DENIED:
      case RESULTS.LIMITED:
        return await request(permission)
    }
  } catch (error) {
    Logger.error(`Permissions::checkPermission - permission: ${permission}, error: ${error}`, error)
    return RESULTS.UNAVAILABLE
  }
}

export const checkPermission = async (permission: Permission): Promise<boolean> => {
  const result = await checkPermissionStatus(permission)
  return result === RESULTS.GRANTED
}

export const checkNotificationPermission = async (grantedCallback: () => void, blockedCallback: () => void): Promise<void> => {
  try {
    const result = await checkNotifications()
    if (result.status) {
      switch (result.status) {
        case RESULTS.UNAVAILABLE:
          break
        case RESULTS.DENIED: // can happen in sdk>=33, when user dismissed permission dialog
          if (Device.isAndroid && Number(Platform.Version) >= 33) {
            console.log('PermissionGeneric:::checkNotificationPermission - Not Handled')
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
    }
  } catch (error) {
    Logger.log(`Permissions::checkNotificationPermission - permission: Notification, error: ${error}`, error)
  }
}

export const checkLocationPermission = async (grantedCallback: () => void, blockedCallback: () => void): Promise<void> => {
  try {
    const permission = Device.isAndroid
      ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
      : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE

    const result = await check(permission)
    switch (result) {
      case RESULTS.UNAVAILABLE:
        break
      case RESULTS.DENIED: {
        const requestResult = await request(permission)
        if (requestResult === RESULTS.GRANTED) {
          grantedCallback()
        } else {
          blockedCallback()
        }
        break
      }
      case RESULTS.LIMITED:
        break
      case RESULTS.GRANTED:
        grantedCallback()
        break
      case RESULTS.BLOCKED:
        blockedCallback()
        break
    }
  } catch (error) {
    Logger.log(`Permissions::checkLocationPermission - permission: Location, error: ${error}`, error)
  }
}

export const appTrackingTransparency = async (): Promise<boolean> =>
  Device.isIOS && (await checkPermission(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY))

export const pushNotificationPermission = async (): Promise<boolean> => {
  if (Device.isAndroid && Number(Platform.Version) >= 33) {
    const result = await checkNotifications()
    if ([RESULTS.DENIED, RESULTS.LIMITED].includes(result.status)) {
      const requestResult = await requestNotifications([])
      StoreRef.store.AuthStore && trackEventCleverTap(TRACK_EVENTS.PUSH_PERMISSION, StoreRef.store.AuthStore, { status: requestResult.status })
      return requestResult.status === RESULTS.GRANTED
    } else {
      return false
    }
  }
  return false
}

export const debugNotificationPermissionGranted = async (): Promise<void> => {
  try {
    const checkRequest = await checkNotifications()
    ErrorHandler.addBreadcrumb(`Permissions::debugNotificationPermissionGranted - device: ${Device.OS}, version: ${Platform.Version}, checkRequest: ${JSON.stringify(checkRequest)}`)
  } catch (error) {
    Logger.error(`Permissions::debugNotificationPermissionGranted - error: ${error}`, error)
  }
}
