import { NativeModules } from 'react-native'
import SmartechSDK from 'smartech-reactnative-module'
const HanselNative = NativeModules.Hansel

export const Hansel = {
  ...SmartechSDK,

  login: (identity) => {
    SmartechSDK.login(String(identity))
  },

  updateUserProfile: (profilePayload: any) => {
    SmartechSDK.updateUserProfile(profilePayload)
  },

  logoutAndClearUserIdentity: (isLogoutClearIdentity = true) => {
    SmartechSDK.logoutAndClearUserIdentity(isLogoutClearIdentity)
  },

  trackEvent: (eventName: string, hanselProperties: any) => {
    HanselNative.logEvent(eventName, 'hsl', hanselProperties)
  }
}
