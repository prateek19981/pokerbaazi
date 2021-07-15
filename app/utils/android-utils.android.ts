import { NativeModules, PermissionsAndroid } from 'react-native'

export const AndroidUtils = {
  WRITE_EXTERNAL_STORAGE: PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  READ_EXTERNAL_STORAGE: PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
  RECORD_AUDIO: PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  FINE_LOCATION: PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,

  checkPermission: async (permission) => {
    if (await PermissionsAndroid.check(permission)) {
      return true
    } else {
      return await PermissionsAndroid.request(permission) === PermissionsAndroid.RESULTS.GRANTED
    }
  },

  clearCache: async () => {
    return await NativeModules.AndroidUtils.clearAndroidCache()
  }
}
