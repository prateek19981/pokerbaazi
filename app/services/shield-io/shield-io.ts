import { NativeEventEmitter, NativeModules } from 'react-native'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'
import { Sentry } from '../sentry'

export enum ShieldEventsName {
  ShieldDeviceResultSuccess = 'ShieldDeviceResultsSuccess',
  ShieldDeviceResultFailure = 'ShieldDeviceResultsFailure'
}

const ShieldModule = NativeModules.ShieldModule

export const Shield = {

  restrictAppAccess: async (deviceData) => {
    try {
      deviceData = JSON.parse(deviceData)
      if (deviceData && deviceData?.device_intelligence) {
        const deviceIntelligence = deviceData.device_intelligence
        if (deviceIntelligence.app_tampering) return true
        if (deviceIntelligence.is_jailbroken) return true
        if (deviceIntelligence.running_clone_apps) return true
        if (deviceIntelligence.device_score && deviceIntelligence.device_score <= 60) return true
      }
      return false
    } catch (err) {
      Sentry.log(`ShieldModule Error restrictAppAccess: ${err}`)
      return false
    }
  },

  initShieldModule: () => {
    try {
      if (Device.isAndroid) {
        ShieldModule.initShield(config.SHIELD_CONFIG.SITE_ID, config.SHIELD_CONFIG.SECRET_KEY)
      }
    } catch (err) {
      Sentry.log(`ShieldModule Error initShield: ${err}`)
    }
  },

  getSessionId: async () => {
    let sessionId = ""
    try {
      if (Device.isAndroid) {
        sessionId = await ShieldModule.getSessionId()
        // Logger.log('shield sessionId', sessionId)
      }
      return sessionId
    } catch (err) {
      Sentry.log(`ShieldModule Error getSessionId: ${err}`)
      return sessionId
    }
  },

  sendShieldAttributes: async (screenName = "", userId, username, method, deviceParams) => {
    try {
      if (Device.isAndroid) {
        const data = {
          user_id: String(userId || ''),
          username: String(username || ''),
          method: String(method || ''),
        }
        ShieldModule.sendAttributes(screenName, data)
        // Logger.log('ShieldModule Success sendShieldAttributes', data)
      }
    } catch (err) {
      // Logger.log('ShieldModule Error sendShieldAttributes', err)
      Sentry.log(`ShieldModule Error sendShieldAttributes: ${err}`)
    }
  },

  addDeviceResultsListener: async (listener) => {
    try {
      if (Device.isAndroid) {
        const shieldEvents = new NativeEventEmitter(ShieldModule)
        shieldEvents.addListener(
          ShieldEventsName.ShieldDeviceResultSuccess,
          (data) => {
            // Logger.log(ShieldEventsName.ShieldDeviceResultSuccess, data)
            listener(ShieldEventsName.ShieldDeviceResultSuccess, data)
          }
        )
        shieldEvents.addListener(
          ShieldEventsName.ShieldDeviceResultFailure,
          (error) => {
            // Logger.error(ShieldEventsName.ShieldDeviceResultFailure, error)
            listener(ShieldEventsName.ShieldDeviceResultFailure, error)
          }
        )
        return shieldEvents
      }
      return false
    } catch (err) {
      // Logger.log('ShieldModule Error addDeviceResultsListener', err)
      Sentry.log(`ShieldModule Error addDeviceResultsListener: ${err}`)
      return false
    }
  }
}
