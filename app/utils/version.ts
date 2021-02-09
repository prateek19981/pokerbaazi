import { Platform } from 'react-native'
import clean from 'semver/functions/clean'

const VERSION = clean(require('./../../package.json').version)

export const getVersion = () => {
  return `${Platform.OS.toLowerCase()}${global['HermesInternal'] ? '-hermes' : ''}-${VERSION}`
}
