import { Platform } from 'react-native'

export default () => Platform.OS.toLowerCase() + '-' + require('./../../package.json')['version']
