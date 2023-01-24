import { NativeModules } from 'react-native'

export const IOSUtils = {

  clearCache: async () => {
    await NativeModules.IOSUtils.clearMemoryCache()
    await NativeModules.IOSUtils.clearDiskCache()
  },

  getDeviceDefaultLanguage: () => {
    return NativeModules.SettingsManager.settings.AppleLocale || NativeModules.SettingsManager.settings.AppleLanguages[0]
  }
}
