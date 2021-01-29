import { Platform } from 'react-native'
import { config } from '@config'
import clean from 'semver/functions/clean'

const VERSION = clean(config.VERSION)

export const getVersion = (short = false) => {
  return `${Platform.OS.toLowerCase()}${global['HermesInternal'] ? '-hermes' : ''}-${short ? VERSION : (`${VERSION}-${config.MODE}`)}`
}
