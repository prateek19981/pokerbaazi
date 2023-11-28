import { NativeModules, Permission, PermissionsAndroid } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { ErrorHandler } from '@services'

export const AndroidUtils = {
  WRITE_EXTERNAL_STORAGE: PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  READ_EXTERNAL_STORAGE: PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
  RECORD_AUDIO: PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  FINE_LOCATION: PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,

  checkPermission: async (permission: Permission) => {
    if (await PermissionsAndroid.check(permission)) {
      return true
    } else {
      return (await PermissionsAndroid.request(permission)) === PermissionsAndroid.RESULTS.GRANTED
    }
  },

  checkMultiplePermissions: async (permissions: Permission[]) => {
    const grants = await PermissionsAndroid.requestMultiple(permissions)
    let permissionGranted = true

    permissions.forEach((permission) => {
      permissionGranted = permissionGranted && grants[permission] === PermissionsAndroid.RESULTS.GRANTED
    })

    return permissionGranted
  },

  clearCache: async () => {
    return await NativeModules.AndroidUtils.clearAndroidCache()
  },

  getApps: async () => {
    const getAppsResponse = {
      success: false,
      installedApps: '',
    }
    try {
      if (Device.isAndroid) {
        const response = await NativeModules.AndroidUtils.getApps()
        const installedApps = JSON.parse(response || '')?.installedApps || ''
        if (installedApps) {
          const userApps = installedApps.filter((item: { isSystem: boolean }) => {
            return item.isSystem === false
          })
          getAppsResponse.success = true
          getAppsResponse.installedApps = userApps
        }
      }
    } catch (error) {
      ErrorHandler.log(`'[ANDROID_GET_APPS_ERROR]': ${error}`)
    }
    return getAppsResponse
  },

  getDeviceDefaultLanguage: () => {
    return NativeModules.I18nManager.localeIdentifier
  },

  isDeprecatedAndroid: () => {
    return Device.isAndroid && Device.getAndroidVersion() <= 28
  },
}
