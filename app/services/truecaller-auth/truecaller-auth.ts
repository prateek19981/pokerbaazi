import { NativeModules } from 'react-native'

export const DEFAULT_ERROR = 'ERROR_TYPE_APP_NOT_INSTALLED_OR_NOT_LOGGED_IN'

export const TruecallerAuthService = {
  authenticate: async () => {
    const resp = await NativeModules.TruecallerAuthModule.authenticate()
    if (!resp?.error) {
      return { error: '', data: resp }
    }
    return { error: resp?.error ?? DEFAULT_ERROR, data: '' }
  },

  isSDKUsable: async() => {
    if (NativeModules.TruecallerAuthModule) {
      const resp = await NativeModules.TruecallerAuthModule.isSDKUsable()
      if (resp?.status && resp?.status === 'SUCCESS') {
        return true
      }
      return false
    }
    return false
  }
}
