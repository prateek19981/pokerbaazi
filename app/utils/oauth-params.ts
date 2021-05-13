import * as Device from 'expo-device'
import Constants from 'expo-constants'
import { Dimensions, Platform } from 'react-native'
import { getDisplayVersion } from './version'
import { Sentry } from '../services/sentry'

const getAppType = (): number => {
  try {
    switch (Platform.OS) {
      case "ios":
        return 12
      case "android":
        return 13
      default:
        return 14
    }
  } catch (e) {
    return 14
  }
}

const getScreenSize = (): string => {
  try {
    const screenHeight = Dimensions.get('screen').height
    const screenWidth = Dimensions.get('screen').width
    // Rounding to keep 2 decimals
    return `${screenHeight.toFixed(2)} x ${screenWidth.toFixed(2)}`
  } catch (e) {
    Sentry.log(`getScreenSize: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getDeviceId = (): string => {
  try {
    return Constants.deviceId
  } catch (e) {
    Sentry.log(`getDeviceId: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getOS = (): string => {
  try {
    return Platform.OS + " " + Platform.Version
  } catch (e) {
    Sentry.log(`getOS: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getDeviceModel = (): string => {
  try {
    return Device.modelName
  } catch (e) {
    Sentry.log(`getDeviceModel: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getAppVersion = (): string => {
  try {
    return getDisplayVersion()
  } catch (e) {
    Sentry.log(`getAppVersion: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

// TODO: FIX ME
const getBuildVersion = (): string => {
  try {
    return Device.osBuildId
  } catch (e) {
    Sentry.log(`getBuildVersion: NOT_FOUND`)
    return "NOT_FOUND"
  }
}

const getCommonParams = async () => {
  return {
    "device_fingerprint": getDeviceId(),
    "app_type": getAppType(),
    "screen_size": getScreenSize(),
    "operating_system": getOS(),
    "device_type": "2", // Default for mobile,
    "device_model": getDeviceModel(),
    "device_unique_id": getDeviceId(),
    "pack_version": getAppVersion(),
    "build_version": getBuildVersion(),
  }
}

const getSignInParams = async () => {
  try {
    const commonParams = await getCommonParams()
    // Specify signin specific params if any
    const signInParams = {}
    return {
      ...commonParams,
      ...signInParams
    }
  } catch (error) {
    Sentry.log(`Error while preparing sign in params: ${JSON.stringify({ error })}`)
    console.log("Error while preparing sign in params", error)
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

const getSignUpParams = async (signUpCode?: string) => {
  try {
    const commonParams = await getCommonParams()
    // Specify signup specific params
    const signUpParams: any = {
      "reg_type_id": 2, // Default for mobile app
    }
    if (signUpCode) signUpParams["sign_up_code"] = signUpCode
    return {
      ...commonParams,
      ...signUpParams
    }
  } catch (error) {
    Sentry.log(`Error while preparing sign up params: ${JSON.stringify({ error })}`)
    console.log("Error while preparing sign up params", error)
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

export { getSignInParams, getSignUpParams, getCommonParams, getAppType }
