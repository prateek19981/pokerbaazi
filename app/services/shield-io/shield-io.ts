import { NativeModules } from 'react-native'
import { config } from '@config'
import { Device } from '../../utils/device'
import { Sentry } from '../sentry'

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

  initShield: () => {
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
          user_id: userId.toString(),
          username: username.toString(),
          method: method.toString(),
        }
        ShieldModule.sendAttributes(screenName, data)
      }
    } catch (err) {
      Sentry.log(`ShieldModule Error sendShieldAttributes: ${err}`)
    }
  }
}
