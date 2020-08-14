import { Platform } from 'react-native'
import env from '@config/env'
import clean from 'semver/functions/clean'

const VERSION = clean(env.VERSION)

export const getVersion = (short = false) => `${Platform.OS.toLowerCase()}-${short ? VERSION : (`${VERSION}-${env.MODE}`)}`
