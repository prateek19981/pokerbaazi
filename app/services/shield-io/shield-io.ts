import { NativeModules } from 'react-native'
import { Sentry } from '@baazi-games/rn-services-sentry'

export enum ShieldEventsName {
  ShieldDeviceResultSuccess = 'ShieldDeviceResultsSuccess',
  ShieldDeviceResultFailure = 'ShieldDeviceResultsFailure'
}

const ShieldModule = NativeModules.ShieldModule

export const Shield = {

  initShieldModule: () => {
    try {
      ShieldModule.initShield()
    } catch (err) {
      Sentry.log(`ShieldModule Error initShield: ${err}`)
    }
  },

  getSessionId: async () => {
    let sessionId = ''
    try {
      sessionId = await ShieldModule.getSessionId()
      // Logger.info('shield sessionId', sessionId)
      return sessionId
    } catch (err) {
      Sentry.log(`ShieldModule Error getSessionId: ${err}`)
      return sessionId
    }
  },

  sendShieldAttributes: async (screenName = "", userId, username, method, deviceParams) => {
    try {
      const data = {
        user_id: String(userId || ''),
        username: String(username || ''),
        method: String(method || ''),
      }
      ShieldModule.sendAttributes(screenName, data)
      // Logger.info('ShieldModule Success sendShieldAttributes', data)
    } catch (err) {
      // Logger.error('ShieldModule Error sendShieldAttributes', err)
      Sentry.log(`ShieldModule Error sendShieldAttributes: ${err}`)
    }
  },

  getShieldLatestDeviceResult: async (onSuccess, onError) => {
    try {
      await ShieldModule.getDeviceResult(onSuccess, onError)
    } catch (error) {
      Sentry.log(`ShieldModule Error getShieldLatestDeviceResult: ${error}`)
    }
  }
}
