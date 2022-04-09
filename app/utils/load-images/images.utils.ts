import { Image } from 'react-native'

export const getSource = (image) => ({ uri: Image.resolveAssetSource(image).uri })
export const getRemoteSource = (image) => ({ uri: image })
