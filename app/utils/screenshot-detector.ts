import { AndroidUtils } from './device-native-utils.android'
import { Device } from '@baazi-games/rn-utils-device'
import { NativeEventEmitter, NativeModules } from 'react-native'

const { Detector } = NativeModules

enum EventsName {
  UserDidTakeScreenshot = 'UIApplicationUserDidTakeScreenshotNotification'
}

export const ScreenshotDetector = {

  addScreenshotListener: async (listener) => {
    if (Device.isIOS || await AndroidUtils.checkPermission(AndroidUtils.READ_EXTERNAL_STORAGE)) {
      if (Device.isAndroid) Detector.startScreenshotDetection()
      const eventEmitter = new NativeEventEmitter(Detector)
      eventEmitter.addListener(
        EventsName.UserDidTakeScreenshot,
        () => listener(),
        {}
      )
      return eventEmitter
    }
    return false
  },
  removeScreenshotListener(eventEmitter: NativeEventEmitter) {
    eventEmitter.removeAllListeners(EventsName.UserDidTakeScreenshot)
    if (Device.isAndroid) Detector.stopScreenshotDetection()
  }
}
