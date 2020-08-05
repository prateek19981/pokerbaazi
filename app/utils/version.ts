import { Platform } from 'react-native'

export const getVersion = () => Platform.OS.toLowerCase() + '-' + require('./../../package.json').version
