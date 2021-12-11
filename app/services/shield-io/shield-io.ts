import { NativeModules } from 'react-native'
import { config } from '@config'
import { Device } from '../../utils/device'
import { Sentry } from '../sentry'
const ShieldModule = NativeModules.ShieldModule

export const Shield = {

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
        // console.log('shield sessionId', sessionId)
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
        // console.log('data', JSON.stringify(data, 0, 2))
        ShieldModule.sendAttributes(screenName, data)
      }
    } catch (err) {
      // console.log('ShieldModule Error sendShieldAttributes', err)
      Sentry.log(`ShieldModule Error sendShieldAttributes: ${err}`)
    }
  }
}
