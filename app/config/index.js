import { NativeModules } from 'react-native'

const packageJson = require('../../package.json')

const config = NativeModules.BuildConfig.MODE === 'prod' ? require('./env.prod.js') : require('./env.test.js')

config.VERSION_ROW = packageJson.version

module.exports = {
  config
}
