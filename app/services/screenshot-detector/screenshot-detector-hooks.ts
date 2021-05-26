import { useEffect } from 'react'
import { AndroidUtils, Device } from '@utils'
import { addScreenshotListener, removeScreenshotListener } from 'react-native-detector'

export function useScreenshotDetector(ref) {

  const userDidScreenshot = () => {
    ref.current && ref.current.captureScreenshot()
  }

  const handleAskPermission = async() => {
    await AndroidUtils.checkPermission(AndroidUtils.READ_EXTERNAL_STORAGE)
  }

  useEffect(() => {
    Device.isAndroid && handleAskPermission()
    const listener = addScreenshotListener(userDidScreenshot)
    return () => {
      removeScreenshotListener(listener)
    }
  }, [])
}
