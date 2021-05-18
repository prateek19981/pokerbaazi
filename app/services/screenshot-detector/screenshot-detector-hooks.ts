import { useEffect } from 'react'
import { AndroidPermissions, Device } from '@utils'
import { addScreenshotListener, removeScreenshotListener } from 'react-native-detector'

export function useScreenshotDetector(ref) {

  const userDidScreenshot = () => {
    console.log('User took screenshot')
    ref.current && ref.current.captureScreenshot()
  }

  const handleAskPermission = async() => {
    await AndroidPermissions.hasAndroidPermission(AndroidPermissions.READ_EXTERNAL_STORAGE)
  }

  useEffect(() => {
    Device.isAndroid && handleAskPermission()
    const listener = addScreenshotListener(userDidScreenshot)
    return () => {
      removeScreenshotListener(listener)
    }
  }, [])
}
