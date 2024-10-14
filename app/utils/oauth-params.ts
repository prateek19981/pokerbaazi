import { PixelRatio } from 'react-native'
import ReactNativeIdfaAaid from '@sparkfabrik/react-native-idfa-aaid'
import { Device } from '@baazi-games/rn-utils-device'

import { BaaziLocationCheck, GameLoginApiRequest, getFirebaseNotificationToken, KasperskyLoginParams, Logger, Shield } from '@services'

import { BUILD_VERSION, PACK_VERSION } from './version'

let commonDeviceParams: CommonDeviceParamsInterface | null = null

const getScreenSize = (): string => {
  try {
    const screenHeight = Math.floor(Device.screenHeight)
    const screenWidth = Math.floor(Device.screenWidth)
    const actualScreenHeight = Math.floor(screenHeight * PixelRatio.get())
    const actualScreenWidth = Math.floor(screenWidth * PixelRatio.get())
    return `${screenWidth}x${screenHeight} (${actualScreenWidth}x${actualScreenHeight}) (${PixelRatio.get()}x)`
  } catch (e) {
    Logger.error('getScreenSize: NOT_FOUND', e)
    return 'NOT_FOUND'
  }
}

export const getDeviceFingerprintId = (): string => {
  try {
    return Device.uniqueId
  } catch (e) {
    Logger.error('getDeviceFingerprintId: NOT_FOUND', e)
    return 'NOT_FOUND'
  }
}

const getDeviceId = (): string => {
  try {
    return Device.uniqueId
  } catch (e) {
    Logger.error('getDeviceId: NOT_FOUND', e)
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
    Logger.error('getOS: NOT_FOUND', e)
    return 'NOT_FOUND'
  }
}

const getDeviceModel = (): string => {
  try {
    return Device.model
  } catch (e) {
    Logger.error('getDeviceModel: NOT_FOUND', e)
    return 'NOT_FOUND'
  }
}

const getCommonParams = async (forceRefresh = false) => {
  if (!commonDeviceParams || forceRefresh) {
    const firebaseData = await getFirebaseNotificationToken()

    commonDeviceParams = {
      device_fingerprint: getDeviceFingerprintId(),
      app_type: Device.appType,
      for_app: Device.appGroupType,
      screen_size: getScreenSize(),
      operating_system: getOS(),
      device_type: '2', // Default for mobile,
      device_model: getDeviceModel(),
      device_unique_id: getDeviceId(),
      device_ad_identifier: await getDeviceAdId(),
      pack_version: PACK_VERSION,
      build_version: BUILD_VERSION,
      device_token: firebaseData.deviceToken,
      user_id_game: await Shield.getSessionId(),
    }
  }
  return commonDeviceParams
}

const getSignInParams = async () => {
  try {
    const commonParams = await getCommonParams()
    // Specify sign-in specific params if any
    return {
      ...commonParams,
    }
  } catch (error) {
    Logger.error(`Error while preparing sign in params: ${error}`, error)
    // Return required fields with default values
    return {
      app_type: 0,
      device_type: '2',
      device_fingerprint: 'NOT_FOUND',
      screen_size: 'NOT_FOUND',
      operating_system: 'NOT_FOUND',
      device_model: '',
      device_unique_id: '',
      pack_version: '',
      build_version: '',
    }
  }
}

const getSignUpParams = async (signUpCode?: string) => {
  try {
    const commonParams = await getCommonParams()
    // Specify signup specific params
    const signUpParams: any = {
      reg_type_id: 2, // Default for mobile app
    }
    if (signUpCode) signUpParams['sign_up_code'] = signUpCode
    return {
      ...commonParams,
      ...signUpParams,
    }
  } catch (error) {
    Logger.error(`Error while preparing sign up params: ${error}`, error)
    // Return required fields with default values
    return {
      app_type: 0,
      device_type: '2',
      device_fingerprint: 'NOT_FOUND',
      screen_size: 'NOT_FOUND',
      operating_system: 'NOT_FOUND',
      device_model: '',
      device_unique_id: '',
      pack_version: '',
      build_version: '',
    }
  }
}

let gameLoginParams: GameLoginApiRequest = null
const getGameLoginParams = async (): Promise<GameLoginApiRequest> => {
  if (!gameLoginParams) {
    const commonParams = await getCommonParams()
    gameLoginParams = {
      app_type_info: { app_type: commonParams.app_type, device_type: Number(commonParams.device_type) },
      app_version_info: { build_version: commonParams.build_version, pack_version: commonParams.pack_version },
      device_identifiers: {
        device_ad_identifier: commonParams.device_ad_identifier,
        device_fingerprint: commonParams.device_fingerprint,
        device_unique_id: commonParams.device_unique_id,
      },
      device_info: {
        device_model: commonParams.device_model,
        operating_system: commonParams.operating_system,
        screen_size: commonParams.screen_size,
      },
    }
  }
  return gameLoginParams
}

let gameLoginLocationCheckParams: BaaziLocationCheck | null = null
const getGameLoginLocationCheckParams = async (userSession: any): Promise<BaaziLocationCheck> => {
  if (!gameLoginLocationCheckParams) {
    const commonParams = await getCommonParams()
    gameLoginLocationCheckParams = {
      app_type: commonParams.app_type,
      login_ref_no: userSession,
      organization_name: 'POKERBAAZI',
      user_id_game: await Shield.getSessionId(),
    }
  }
  return gameLoginLocationCheckParams
}

const getKasperskyLoginParams = (deviceTag: string): KasperskyLoginParams => {
  const kasperskyLoginParams = {
    cid: Device.isTest ? 12301 : 12302,
    phase: 'login',
    action: 'risk_level',
    device_tag: deviceTag,
    device_type: 'MOBILE',
    ksid: '',
    vn: Device.systemVersion,
    os: Device.OS,
    result: 'success'
  }
  return kasperskyLoginParams
}

export {
  getSignInParams,
  getSignUpParams,
  getCommonParams,
  getGameLoginParams,
  getGameLoginLocationCheckParams,
  getDeviceAdId,
  getKasperskyLoginParams
}
