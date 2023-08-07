import { NativeModules } from 'react-native'
import clean from 'semver/functions/clean'
import satisfies from 'semver/functions/satisfies'
import semverParse from 'semver/functions/parse'

const { BuildConfig } = NativeModules

export const VERSION = clean(require('./../../package.json').version)

export const PACK_VERSION = `${VERSION?.split('+')[0]}`

export const BUILD_VERSION = BuildConfig.getConstants()?.VERSION_NAME

export const IS_HERMES = !!global['HermesInternal']

export const isVersionGreaterThanCurrent = (version: string, equalAllowed = true) => {
  if (equalAllowed) {
    return satisfies(semverParse(VERSION).version, `>= ${semverParse(version).version}`)
  } else {
    return satisfies(semverParse(VERSION).version, `> ${semverParse(version).version}`)
  }
}
export const isVersionLessThanCurrent = (version: string, equalAllowed = true) => {
  if (equalAllowed) {
    return satisfies(semverParse(VERSION).version, `<= ${semverParse(version).version}`)
  } else {
    return satisfies(semverParse(VERSION).version, `< ${semverParse(version).version}`)
  }
}
