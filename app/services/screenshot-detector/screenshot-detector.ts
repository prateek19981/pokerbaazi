import { useEffect } from 'react'
import { AndroidUtils, Device } from '@utils'
import { addScreenshotListener, removeScreenshotListener } from 'react-native-detector'

export const ScreenshotDetector = {
  addScreenshotListener: async (listener) => {
    if (Device.isIOS || await AndroidUtils.checkPermission(AndroidUtils.READ_EXTERNAL_STORAGE)) {
      return addScreenshotListener(listener)
    } else {
      return null
    }
  },
  removeScreenshotListener
}
