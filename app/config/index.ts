import { NativeModules } from 'react-native'

import packageJson from '../../package.json'

import baseEnvCore from './env'
import baseEnvFree from './env.free'

const isFree = NativeModules.BuildConfig.APP_TYPE === 'free'

const isProd = NativeModules.BuildConfig.MODE === 'prod'

const { coreEnv } = isProd ? require('./env.prod') : require('./env.test')
const { envFree } = isProd ? require('./env.free.prod') : require('./env.free.test')

let appConfig = {
  ...baseEnvCore,
  ...coreEnv,
  VERSION_ROW: packageJson.version
}

if (isFree) {
  appConfig = {
    ...appConfig,
    ...baseEnvFree,
    ...envFree
  }
}

export const config = appConfig
