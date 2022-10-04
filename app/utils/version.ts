import { Platform, NativeModules } from 'react-native'
import clean from 'semver/functions/clean'
import { Sentry } from '../services/sentry'
const { BuildConfig } = NativeModules

const VERSION = clean(require('./../../package.json').version)

export const getVersion = () => {
  return `${Platform.OS.toLowerCase()}${global['HermesInternal'] ? '-hermes' : ''}-${VERSION}`
}

export const getDisplayVersion = () => {
  return `${VERSION}`
}

export const isHermes = () => {
  return !!global['HermesInternal']
}

export const getPackVersion = () => {
  try {
    return `${VERSION.split('+')[0]}`
  } catch (e) {
    Sentry.log(`getPackVersion: NOT_FOUND`)
    return 'NOT_FOUND'
  }
}

export const getBuildVersion = () => {
  try {
    const { VERSION_NAME } = BuildConfig.getConstants()
    return VERSION_NAME
  } catch (e) {
    Sentry.log(`getBuildVersion: NOT_FOUND`)
    return 'NOT_FOUND'
  }
}
