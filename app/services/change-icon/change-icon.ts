import { Device } from '@baazi-games/rn-utils-device'
import { AppIconType } from '@constants'
import { Logger } from '@utils'
import { NativeModules } from 'react-native'

const { RNChangeIcon } = NativeModules

export const RNChangeIconService = {
  changeAppIcon: async (icon: AppIconType): Promise<boolean> => {
    try {
      // Android - Default, AIC
      // iOS - Default, AppIcon-AIC
      const iconName = Device.isIOS ? icon.IOS : icon.ANDROID
      await RNChangeIcon.changeIcon(iconName)
      return true
    } catch (e) {
      Logger.log('Change app icon error', JSON.stringify(e))
      return false
    }
  },

  getAppIcon: async (): Promise<string> => {
    try {
      return await RNChangeIcon.getIcon()
    } catch (e) {
      Logger.log('Get app icon error', JSON.stringify(e))
      return ''
    }
  }
}
