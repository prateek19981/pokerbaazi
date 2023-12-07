import { NativeModules } from 'react-native'
import { ErrorHandler } from '../error-handler'
import { Device } from '@baazi-games/rn-utils-device'

export enum ShieldEventsName {
  ShieldDeviceResultSuccess = 'ShieldDeviceResultsSuccess',
  ShieldDeviceResultFailure = 'ShieldDeviceResultsFailure'
}

const ShieldModule = NativeModules.ShieldModule

export const Shield = {

  initShieldModule: () => {
    if (Device.isFull) {
      try {
        ShieldModule.initShield()
      } catch (err) {
        ErrorHandler.log(`ShieldModule Error initShield: ${err}`)
      }
    }
  },

  getSessionId: async () => {
    let sessionId = ''
    if (Device.isFull) {
      try {
        sessionId = await ShieldModule.getSessionId()
        // Logger.info('shield sessionId', sessionId)
        return sessionId
      } catch (err) {
        ErrorHandler.log(`ShieldModule Error getSessionId: ${err}`)
        return sessionId
      }
    }
    return sessionId
  },

  sendShieldAttributes: async (screenName = "", userId, username, method, deviceParams) => {
    if (Device.isFull) {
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
        ErrorHandler.log(`ShieldModule Error sendShieldAttributes: ${err}`)
      }
    }
  },

  getShieldLatestDeviceResult: async (onSuccess, onError) => {
    if (Device.isFull) {
      try {
        await ShieldModule.getDeviceResult(onSuccess, onError)
      } catch (error) {
        ErrorHandler.log(`ShieldModule Error getShieldLatestDeviceResult: ${error}`)
      }
    }
  }
}
