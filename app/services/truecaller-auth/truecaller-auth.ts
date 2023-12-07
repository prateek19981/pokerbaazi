import { NativeModules } from 'react-native'

const TrueCallerAuth = NativeModules.TrueCallerAuthModule

export const TruecallerAuthService = {
  authenticate: async () => {
    return await TrueCallerAuth.authenticate()
  },

  isSDKUsable: async () => {
    return await TrueCallerAuth.isSDKUsable()
  }
}
