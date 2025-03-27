import React, { useState } from 'react'
import { View, Text, StyleSheet, Image, Button, Alert, NativeModules } from 'react-native'
import { CaptureShot, Device } from '@utils'
import { CameraRoll } from '@react-native-camera-roll/camera-roll'
import { colors } from '@theme'
import * as FileSystem from 'expo-file-system'
import { Platform } from 'react-native'
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions'

const styles = StyleSheet.create({
  Container: { flex: 1, backgroundColor: colors.palette.black },
  SecondContainer: { flex: 1, backgroundColor: colors.palette.green, flexDirection: 'row' },
  ImageStyle: { flex: 1, resizeMode: 'contain' },
  TextStyle: { color: colors.palette.white }
})

export const SaveImageToGallery: React.FC = () => {
  const [images, setImages] = useState<string[]>([])

  // Capture screenshot and add it to images array
  const onPressViewShot = async (): Promise<void> => {
    try {
      const imageUri = await CaptureShot.captureScreen({
        format: 'jpg',
        result: 'base64', // needed for saving to store.
        quality: 0.8
      })
      const path = await saveImageToDevice('shuffleimage', imageUri)
      if (path) {
        setImages((images) => [...images, path])
      }
    } catch (error) {
      console.error('Error capturing screenshot:', error)
    }
  }

  return (
    <View style={styles.Container}>
      <Button title="Press to View Shot" onPress={onPressViewShot} />
      <View style={styles.SecondContainer}>
        {images.length ? (
          images.map((item, index) => <Image key={index} source={{ uri: item }} style={styles.ImageStyle} />)
        ) : (
          <Text style={styles.TextStyle}>No images yet. Capture a screenshot first!</Text>
        )}
      </View>
    </View>
  )
}

const requestImageStoragePermission = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    try {
      console.log('Requesting image storage permission...')

      // Check Android version
      const isAndroid13Plus = Platform.Version >= 33
      if (isAndroid13Plus) {
        const imagePermission = await request(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES)
        return imagePermission === RESULTS.GRANTED
      } else {
        // Fallback for Android < 13
        const storagePermission = await request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE)
        return storagePermission === RESULTS.GRANTED
      }
    } catch (error) {
      console.warn('Error requesting image storage permission:', error)
      return false
    }
  }

  // Assume permission granted for iOS
  return true
}

// Function to save a base64 image to the device with a UUID key
const saveImageToDevice = async (uuid: string, base64String: string): Promise<string | null> => {
  // Request storage permission
  const hasPermission = await requestImageStoragePermission()
  if (!hasPermission) {
    Alert.alert('Permission Denied', 'You need to grant storage permission to save images.')
    return null
  }

  const fileName = `${uuid}.jpg`
  const filePath = `${FileSystem.documentDirectory}${fileName}` // Save in app's document directory

  try {
    // Write the base64 image to the specified path
    await FileSystem.writeAsStringAsync(filePath, base64String, { encoding: FileSystem.EncodingType.Base64 })
    if (Device.isIOS) {
      await CameraRoll.saveAsset(filePath, { type: 'photo' }) // to ensure it appears in photos ios
    } else {
      // Copy the file to a public directory (e.g., Downloads or Pictures)
      const downloadsPath = await NativeModules.AndroidUtils.getDownloadsFolderPath()
      const publicPath = `${downloadsPath}/${fileName}` // Change this to Pictures if needed
      // Use native code to move the file to a public location and scan it
      await NativeModules.AndroidUtils.copyFileToPublicDir(filePath.replace('file:/', ''), publicPath)
      // to ensure it appears in the gallery on Android
      await NativeModules.AndroidUtils.scanFile(publicPath)
    }
    return filePath // Return the file URI
  } catch (error) {
    console.error('Error saving image:', error)
    Alert.alert('Error', 'Failed to save the image')
    return null
  }
}

const getImageInBase64 = async (filePath) => {
  try {
    const base64Image = await FileSystem.readAsStringAsync(filePath, {
      encoding: FileSystem.EncodingType.Base64
    })

    return base64Image
  } catch (error) {
    console.error('Error reading file:', error)

    return null
  }
}

const validateImageExists = async (imagePath: string): Promise<boolean> => {
  try {
    const fileInfo = await FileSystem.getInfoAsync(imagePath)

    return fileInfo.exists
  } catch (error) {
    console.error('Error checking if image exists:', error)
    return false
  }
}
