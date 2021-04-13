import SmartechSDK from 'smartech-reactnative-module'

export const Hansel = {
  ...SmartechSDK,

  login: (identity) => {
    SmartechSDK.login(String(identity))
  },

  logoutAndClearUserIdentity: (isLougoutClearIdentity = true) => {
    SmartechSDK.logoutAndClearUserIdentity(isLougoutClearIdentity)
  },

  trackEvent: (eventName: string, payload: any) => {
    SmartechSDK.trackEvent(eventName, payload)
  }
}
