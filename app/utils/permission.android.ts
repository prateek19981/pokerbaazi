import { PermissionsAndroid } from 'react-native'

export const AndroidPermissions = {
  WRITE_EXTERNAL_STORAGE: PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
  READ_EXTERNAL_STORAGE: PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,

  hasAndroidPermission: async (permission) => {
    if (await PermissionsAndroid.check(permission)) {
      return true
    } else {
      return await PermissionsAndroid.request(permission) === 'granted'
    }
  }
}
