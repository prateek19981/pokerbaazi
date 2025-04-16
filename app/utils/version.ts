/* eslint-disable dot-notation */
import { NativeModules } from 'react-native'
import clean from 'semver/functions/clean'
import satisfies from 'semver/functions/satisfies'
import semverParse from 'semver/functions/parse'
import { runtimeVersion } from 'expo-updates'

const { BuildConfig } = NativeModules

export const VERSION = clean(require('./../../package.json').version)

export const PACK_VERSION = `${VERSION?.split('+')[0]}`

export const EXPO_RUNTIME = `${runtimeVersion}`

export const BUILD_VERSION = BuildConfig.getConstants()?.VERSION_NAME

export const IS_HERMES = !!(global as any)['HermesInternal']

export const isVersionGreaterThanCurrent = (version: string, equalAllowed = true) => {
  if (equalAllowed) {
    // @ts-expect-error expected error
    return satisfies(semverParse(VERSION).version, `>= ${semverParse(version).version}`)
  } else {
    // @ts-expect-error expected error
    return satisfies(semverParse(VERSION).version, `> ${semverParse(version).version}`)
  }
}
export const isVersionLessThanCurrent = (version: string, equalAllowed = true) => {
  if (equalAllowed) {
    // @ts-expect-error expected error
    return satisfies(semverParse(VERSION).version, `<= ${semverParse(version).version}`)
  } else {
    // @ts-expect-error expected error
    return satisfies(semverParse(VERSION).version, `< ${semverParse(version).version}`)
  }
}
