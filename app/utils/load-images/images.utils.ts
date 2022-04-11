import { Image } from 'react-native'

export const getSource = (image) => ({ uri: Image.resolveAssetSource(image).uri, isLocal: true })
export const getRemoteSource = (image) => ({ uri: image })
