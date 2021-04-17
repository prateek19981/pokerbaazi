import { NativeModules } from 'react-native'
import SmartechSDK from 'smartech-reactnative-module'
const HanselNative = NativeModules.Hansel

export const Hansel = {
  ...SmartechSDK,

  login: (identity) => {
    SmartechSDK.login(String(identity))
  },

  logoutAndClearUserIdentity: (isLougoutClearIdentity = true) => {
    SmartechSDK.logoutAndClearUserIdentity(isLougoutClearIdentity)
  },

  trackEvent: (eventName: string, hanselProperties: any) => {
    HanselNative.logEvent(eventName, 'hsl', hanselProperties)
  }
}
