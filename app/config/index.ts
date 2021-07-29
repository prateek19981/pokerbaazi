import { NativeModules } from 'react-native'

import packageJson from '../../package.json'

import baseEnvCore from './env'
import baseEnvFree from './env.free'
import baseEnvSchool from './env.school'

const isFree = NativeModules.BuildConfig.APP_TYPE === 'free'
const isSchool = NativeModules.BuildConfig.APP_TYPE === 'school'

const isProd = NativeModules.BuildConfig.MODE === 'prod'

const { coreEnv } = isProd ? require('./env.prod') : require('./env.test')
const { envFree } = isProd ? require('./env.free.prod') : require('./env.free.test')
const { envSchool } = isProd ? require('./env.school.prod') : require('./env.school.test')

let appConfig = {
  ...baseEnvCore,
  ...coreEnv,
  VERSION_ROW: packageJson.version,
}

if (isFree) {
  appConfig = {
    ...appConfig,
    ...baseEnvFree,
    ...envFree
  }
} else if (isSchool) {
  appConfig = {
    ...appConfig,
    ...baseEnvSchool,
    ...envSchool
  }
}

export const config = appConfig
