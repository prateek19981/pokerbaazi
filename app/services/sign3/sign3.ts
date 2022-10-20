import { Device } from '@utils'
import { NativeModules } from 'react-native'
import { Sentry } from '../sentry'

const Sign3Module = NativeModules.Sign3Module

export const Sign3 = {

  init: () => {
    try {
      if (Device.isAndroid) {
        Sign3Module.initSign3()
      }
    } catch (err) {
      Sentry.log(`Sign3Module Error init: ${err}`)
    }
  },

  updateUserSession: async (userId, sessionId) => {
    try {
      if (Device.isAndroid) {
        Sign3Module.updateOptions(userId.toString(), sessionId.toString())
      }
    } catch (err) {
      Sentry.log(`Sign3Module Error updateUserSession: ${err}`)
    }
  },

  getDeviceIntelligence: async () => {
    try {
      if (Device.isAndroid) {
        return await Sign3Module.fetchDeviceIntelligence()
      }
    } catch (err) {
      Sentry.log(`Sign3Module Error fetchDeviceIntelligence: ${err}`)
    }
  }
}
