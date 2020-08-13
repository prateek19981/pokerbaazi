import { Platform } from 'react-native'
import parse from 'semver/functions/parse'

const original = require('./../../package.json').version
export const version = parse(original)
export const getVersion = (short = false) => `${Platform.OS.toLowerCase()}-${short ? version.version : original}`
export const getVersionFlags = (separator = '+') => version.build.join(separator)
