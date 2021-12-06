import { PixelRatio } from 'react-native'
import { getBuildVersion, getPackVersion } from './version'
import { Device } from './device'
import RNAdvertisingId from 'react-native-advertising-id'
import { AppGeoLocation } from './app-geo-location'
import { Sentry } from '../services/sentry'
import { getFirebaseNotificationToken } from '../services/firebase-messaging'
import { Shield } from '../services/shield-io'

const getScreenSize = (): string => {
  try {
    const screenHeight = Math.floor(Device.screenHeight)
    const screenWidth = Math.floor(Device.screenWidth)
    const actualScreenHeight = Math.floor(screenHeight * PixelRatio.get())
    const actualScreenWidth = Math.floor(screenWidth * PixelRatio.get())
    return `${screenWidth}x${screenHeight} (${actualScreenWidth}x${actualScreenHeight}) (${PixelRatio.get()}x)`
  } catch (e) {
    Sentry.log(`getScreenSize: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getDeviceFingerprintId = (): string => {
  try {
    return Device.uniqueId
  } catch (e) {
    Sentry.log(`getDeviceFingerprintId: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getDeviceId = (): string => {
  try {
    return Device.uniqueId
  } catch (e) {
    Sentry.log(`getDeviceId: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getDeviceAdId = async () => {
  try {
    const getAdvertisingId = await RNAdvertisingId.getAdvertisingId()
    return getAdvertisingId?.advertisingId || "NOT_FOUND"
  } catch (e) {
    Sentry.log(`getDeviceAdId: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getOS = (): string => {
  try {
    return Device.systemName + " " + Device.systemVersion
  } catch (e) {
    Sentry.log(`getOS: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getDeviceModel = (): string => {
  try {
    return Device.model
  } catch (e) {
    Sentry.log(`getDeviceModel: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getCommonParams = async () => {
  return {
    'device_fingerprint': getDeviceFingerprintId(),
    'app_type': Device.appType,
    'for_app': Device.appGroupType,
    'screen_size': getScreenSize(),
    'operating_system': getOS(),
    'device_type': '2', // Default for mobile,
    'device_model': getDeviceModel(),
    'device_unique_id': getDeviceId(),
    'device_ad_identifier': await getDeviceAdId(),
    'pack_version': getPackVersion(),
    'build_version': getBuildVersion(),
    'device_token': await getFirebaseNotificationToken(),
    'user_id_game': await Shield.getSessionId()
  }
}

const getSignInParams = async () => {
  try {
    const commonParams = await getCommonParams()
    const location = await AppGeoLocation.getGeoCoordinates()
    // Specify signin specific params if any
    const signInParams: any = {
      "location": location
    }
    return {
      ...commonParams,
      ...signInParams
    }
  } catch (error) {
    Sentry.log(`Error while preparing sign in params: ${error}`)
    // Return required fields with default values
    return {
      'app_type': 0,
      'device_type': '2',
      'device_fingerprint': 'NOT_FOUND',
      'screen_size': 'NOT_FOUND',
      'operating_system': 'NOT_FOUND',
      'device_model': '',
      'device_unique_id': '',
      'pack_version': '',
      'build_version': '',
    }
  }
}

const getSignUpParams = async (signUpCode?: string) => {
  try {
    const commonParams = await getCommonParams()
    const location = await AppGeoLocation.getGeoCoordinates()
    // Specify signup specific params
    const signUpParams: any = {
      "reg_type_id": 2, // Default for mobile app
      "location": location
    }
    if (signUpCode) signUpParams["sign_up_code"] = signUpCode
    return {
      ...commonParams,
      ...signUpParams
    }
  } catch (error) {
    Sentry.log(`Error while preparing sign up params: ${error}`)
    // Return required fields with default values
    return {
      "app_type": 0,
      "device_type": "2",
      "device_fingerprint": "NOT_FOUND",
      "screen_size": "NOT_FOUND",
      "operating_system": "NOT_FOUND",
      "device_model": "",
      "device_unique_id": "",
      "pack_version": "",
      "build_version": "",
    }
  }
}

export { getSignInParams, getSignUpParams, getCommonParams }
