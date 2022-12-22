import { PixelRatio } from 'react-native'
import { getBuildVersion, getPackVersion } from './version'
import { Device } from '@baazi-games/rn-utils-device'
import ReactNativeIdfaAaid from '@sparkfabrik/react-native-idfa-aaid'
import { Sentry } from '../services/sentry'
import { getFirebaseNotificationToken } from '../services/firebase-messaging'
import { Shield } from '../services/shield-io'
import { BaaziLocationCheck, GameLoginApiRequest } from '../services/account-api/network/api-types'
import { AndroidUtils } from './device-native-utils.android'
import { Sign3 } from '@services'

interface CommonDeviceParamsInterface {
  device_fingerprint: string
  app_type: number
  for_app: number
  screen_size: string
  operating_system: string
  device_type: string
  device_model: string
  device_unique_id: string
  device_ad_identifier: string
  pack_version: string
  build_version: string
  device_token: string
  user_id_game: string
}

let commonDeviceParams: CommonDeviceParamsInterface = null

const getScreenSize = (): string => {
  try {
    const screenHeight = Math.floor(Device.screenHeight)
    const screenWidth = Math.floor(Device.screenWidth)
    const actualScreenHeight = Math.floor(screenHeight * PixelRatio.get())
    const actualScreenWidth = Math.floor(screenWidth * PixelRatio.get())
    return `${screenWidth}x${screenHeight} (${actualScreenWidth}x${actualScreenHeight}) (${PixelRatio.get()}x)`
  } catch (e) {
    Sentry.log(`getScreenSize: NOT_FOUND`)
    return 'NOT_FOUND'
  }
}

export const getDeviceFingerprintId = (): string => {
  try {
    return Device.uniqueId
  } catch (e) {
    Sentry.log(`getDeviceFingerprintId: NOT_FOUND`)
    return 'NOT_FOUND'
  }
}

const getDeviceId = (): string => {
  try {
    return Device.uniqueId
  } catch (e) {
    Sentry.log(`getDeviceId: NOT_FOUND`)
    return 'NOT_FOUND'
  }
}

const getDeviceAdId = async () => {
  try {
    const response = await ReactNativeIdfaAaid.getAdvertisingInfo()
    return response.id || 'NOT_FOUND'
  } catch (e) {
    return 'NOT_FOUND'
  }
}

const getOS = (): string => {
  try {
    return Device.systemName + ' ' + Device.systemVersion
  } catch (e) {
    Sentry.log(`getOS: NOT_FOUND`)
    return 'NOT_FOUND'
  }
}

const getDeviceModel = (): string => {
  try {
    return Device.model
  } catch (e) {
    Sentry.log(`getDeviceModel: NOT_FOUND`)
    return 'NOT_FOUND'
  }
}

const getCommonParams = async (forceRefresh = false) => {
  if (!commonDeviceParams || forceRefresh) {
    const firebaseData = await getFirebaseNotificationToken()

    commonDeviceParams = {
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
      'device_token': firebaseData.deviceToken,
      'user_id_game': await Shield.getSessionId(),
    }
  }
  return commonDeviceParams
}

const getSignInParams = async () => {
  try {
    const commonParams = await getCommonParams()
    // Specify sign-in specific params if any
    return {
      ...commonParams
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
    // Specify signup specific params
    const signUpParams: any = {
      'reg_type_id': 2, // Default for mobile app
    }
    if (signUpCode) signUpParams['sign_up_code'] = signUpCode
    return {
      ...commonParams,
      ...signUpParams
    }
  } catch (error) {
    Sentry.log(`Error while preparing sign up params: ${error}`)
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

const getGameLoginParams = async (): Promise<GameLoginApiRequest> => {
  const commonParams = await getCommonParams()
  return {
    app_type_info: { app_type: commonParams.app_type, device_type: Number(commonParams.device_type) },
    app_version_info: { build_version: commonParams.build_version, pack_version: commonParams.pack_version },
    device_identifiers: {
      device_ad_identifier: commonParams.device_ad_identifier,
      device_fingerprint: commonParams.device_fingerprint,
      device_unique_id: commonParams.device_unique_id
    },
    device_info: { device_model: commonParams.device_model, operating_system: commonParams.operating_system, screen_size: commonParams.screen_size }
  }
}

const getGameLoginLocationCheckParams = async (userSession): Promise<BaaziLocationCheck> => {
  const commonParams = await getCommonParams()
  Sign3.updateUserSession(userSession.userId, userSession.loginRefNo)
  const deviceIntelligence = await Sign3.getDeviceIntelligence()
  console.log(JSON.stringify(deviceIntelligence, null, 2))
  return {
    app_type: commonParams.app_type,
    login_ref_no: userSession.loginRefNo,
    organization_name: 'POKERBAAZI',
    user_id_game: await Shield.getSessionId(),
    installed_apps: await AndroidUtils.getApps()
  }
}

export { getSignInParams, getSignUpParams, getCommonParams, getGameLoginParams, getGameLoginLocationCheckParams, getDeviceAdId }
