import { Platform } from 'react-native'

export const getImageSource = (image: any) => {
  if (['android', 'ios'].includes(Platform.OS)) {
    return image
  } else {
    return { uri: image }
  }
}

export const getRemoteSource = (image) => ({ uri: image })
