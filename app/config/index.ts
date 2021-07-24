import { NativeModules } from 'react-native'
import baseEnv from './env'
import packageJson from '../../package.json'

const { env } = NativeModules.BuildConfig.MODE === 'prod' ? require('./env.prod') : require('./env.test')
export const config = {
  ...baseEnv,
  ...env,
  VERSION_ROW: packageJson.version,
}
