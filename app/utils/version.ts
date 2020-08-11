import { Platform } from 'react-native'
import clean from 'semver/functions/clean'
const pk = require('./../../package.json')

export const getVersion = (short = false) => `${Platform.OS.toLowerCase()}-${short ? clean(pk.version) : pk.version}`
