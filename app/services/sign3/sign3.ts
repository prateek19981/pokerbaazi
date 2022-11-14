import { Device } from '@utils'
import { NativeModules } from 'react-native'
import { Sentry } from '../sentry'

const Sign3Module = NativeModules.Sign3Module

export const Sign3 = {
  initialized: false,

  init() {
    try {
      if (Device.isAndroid && !this.initialized) {
        Sign3Module.initSign3()
        this.initialized = true
      }
    } catch (err) {
      Sentry.log(`Sign3Module Error init: ${err}`)
    }
  },

  async updateUserSession(userId, sessionId) {
    try {
      if (Device.isAndroid && this.initialized) {
        Sign3Module.updateOptions(userId.toString(), sessionId.toString())
      }
    } catch (err) {
      Sentry.log(`Sign3Module Error updateUserSession: ${err}`)
    }
  },

  async getDeviceIntelligence() {
    try {
      if (Device.isAndroid && this.initialized) {
        return await Sign3Module.fetchDeviceIntelligence()
      }
    } catch (err) {
      Sentry.log(`Sign3Module Error fetchDeviceIntelligence: ${err}`)
    }
  }
}
