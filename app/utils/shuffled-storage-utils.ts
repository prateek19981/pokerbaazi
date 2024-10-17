import { Device, Logger } from '@utils'
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions'
import RNFS from 'react-native-fs'
import { CameraRoll } from '@react-native-camera-roll/camera-roll'

export const requestImageStoragePermission = async (): Promise<boolean> => {
  if (Device.isAndroid) {
    try {
      const androidSDKVer = Device.getAndroidVersion()
      const isAndroid13Plus = androidSDKVer && androidSDKVer >= 33
      const imageStoragePermission = await request(
        isAndroid13Plus ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES : PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE
      )
      return imageStoragePermission === RESULTS.GRANTED
    } catch (error) {
      console.warn('Error requesting image storage permission on Android:', error)
      return false
    }
  } else {
    try {
      const photoPermission = await request(PERMISSIONS.IOS.PHOTO_LIBRARY)
      return photoPermission === RESULTS.GRANTED || photoPermission === RESULTS.LIMITED
    } catch (error) {
      console.warn('Error requesting image storage permission on iOS:', error)
      return false
    }
  }
}
// Function to save a base64 image to the device with a UUID key
export const saveImageToDevice = async (uuid: string, base64String: string): Promise<string | null> => {

  // Define file path based on the UUID key
  const fileName = `${uuid}.jpg`
  const filePath = Device.isAndroid ? `${RNFS.PicturesDirectoryPath}/${fileName}` : `${RNFS.LibraryDirectoryPath}/${fileName}`

  try {
    if (Device.isAndroid ){
      const isFileAlreadySaved = await RNFS.exists(filePath)

      if ( isFileAlreadySaved ) {
        return `file://${filePath}`
      }
      // write the base64 image to the specified path
      await RNFS.writeFile(filePath, base64String, 'base64')
      await RNFS.scanFile(filePath) // to ensure it appears in the gallery on Android
      return `file://${filePath}` // Return the file URI

    } else {
      // write the base64 image to the specified path
      await RNFS.writeFile(filePath, base64String, 'base64')
      await CameraRoll.saveAsset(`file://${filePath}`, { type: 'photo' }) // to ensure it appears in photos ios
      return `file://${filePath}` // Return the file URI
    }
  } catch (error) {
    Logger.log('[shuffled]: error saving image', error)
    return null
  }
}

export const validateImageExists = async (imagePath: string): Promise<boolean> => {
  try {
    const exists = await RNFS.exists(imagePath)
    return exists
  } catch (error) {
    // expected error in case user deleted image on galerry or photos.
    Logger.log('[shuffled]: either image deleted, or error reading image', error)

    return false
  }
}
export const getImageInBase64 = async (filePath: string): Promise<string|null> => {
  try {
    const base64Image = await RNFS.readFile(filePath, 'base64')
    return base64Image
  } catch (error) {
    console.log('[shuffled]: error reading file:', error)
    Logger.log('[shuffled]: error reading file:', error)
    return null
  }
}