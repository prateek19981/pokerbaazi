import * as Device from 'expo-device'
import Constants from 'expo-constants'
import { Dimensions, Platform } from 'react-native'

const getAppType = (): number => {
  switch (Platform.OS) {
    case "ios":
      return 6
    case "android":
      return 5
    default:
      throw new Error("Unsupported osName")
  }
}

const getScreenSize = (): string => {
  const screenHeight = Dimensions.get('screen').height
  const screenWidth = Dimensions.get('screen').width
  // Rounding to keep 2 decimals
  return `${screenHeight.toFixed(2)} x ${screenWidth.toFixed(2)}`
}

const getCommonParams = async () => {
  return {
    "device_fingerprint": Constants.deviceId,
    "app_type": getAppType(),
    "screen_size": getScreenSize(),
    "operating_system": Platform.OS,
    "device_type": "2", // Default for mobile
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
    console.log("Error while preparing sign in params", error)
    // Return required fields with default values
    return {
      "app_type": 0,
      "device_type": "2"
    }
  }
}

const getSignUpParams = async (signUpCode?: string) => {
  try {
    const commonParams = await getCommonParams()
    // Specify signup specific params
    const signUpParams: any = {
      "device_model": Device.modelName,
      "device_unique_id": Constants.deviceId,
      "reg_type_id": 2, // Default for mobile app
      "pack_version": "PACK_VERSION", // FIXME: populate pack version
      "build_version": Device.osBuildId,
    }
    if (signUpCode) signUpParams["sign_up_code"] = signUpCode
    return {
      ...commonParams,
      ...signUpParams
    }
  } catch (error) {
    console.log("Error while preparing sign up params", error)
    // Return required fields with default values
    return {
      "app_type": 0,
      "device_type": "2"
    }
  }
}

export { getSignInParams, getSignUpParams }
