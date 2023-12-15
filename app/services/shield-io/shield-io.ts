import ShieldFraud from 'react-native-shield-fraud-plugin'
import { Device } from '@baazi-games/rn-utils-device'
import { Logger } from '@utils'
import { ErrorHandler } from '../error-handler'

export const Shield = {

  sessionId: '',

  init: async () => {
    if (Device.isFull) {
      await ShieldFraud.initShield({ siteID: Device.shieldSiteId, secretKey: Device.shieldScretKey })
    }
  },

  isSDKReady: async () => {
    !Shield.sessionId && await Shield.init()
    return new Promise((resolve) => {
      if (Device.isFull) {
        setTimeout(() => resolve(false), 2000)
        ShieldFraud.isSDKready((isReady: boolean) => resolve(isReady))
      } else {
        resolve(false)
      }
    })
  },

  getSessionId: async () => {
    if (Device.isFull) {
      if (!Shield.sessionId && await Shield.isSDKReady()) {
        Shield.sessionId = await ShieldFraud.getSessionId()
      }
    }
    return Shield.sessionId
  },

  sendShieldAttributes: async (screenName = '', userId: string, username: string, method: string, deviceParams: ObjectType) => {
    if (Device.isFull) {
      if (await Shield.isSDKReady()) {
        const data = {
          user_id: String(userId || ''),
          username: String(username || ''),
          method: String(method || ''),
        }
        ShieldFraud.sendAttributes(screenName, data)
      }
    }
  },

  getShieldLatestDeviceResult: async () => {
    return new Promise((resolve) => {
      ShieldFraud.isSDKready(async (isReady: boolean) => {
        if (isReady) {
          const onSuccess = (data: ObjectType) => {
            try {
              if (typeof data === 'string') data = JSON.parse(data)
              resolve(data)
            } catch (error) {
              resolve(null)
              ErrorHandler.log(`ShieldModule: getShieldLatestDeviceResult ${error}`)
            }
          }
          const onError = (error: ObjectType) => {
            Logger.log(`ShieldModule: getShieldLatestDeviceScore ${error} `)
          }
          ShieldFraud.getLatestDeviceResult().then(onSuccess).catch(onError)
        }
      })
    })
  }
}
