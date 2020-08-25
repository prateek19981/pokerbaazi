const ENV_PROD = require('./env.prod.js')
const ENV_DEV = require('./env.dev.js')

const defaultConfig = {
  MODE: 'dev',
  VERSION: require('./../../package.json').version,
}

const mergedConfig = {
  ...defaultConfig,
  ...require('./deploy.json')
}

const MODE = {
  IS_DEV: mergedConfig.MODE === 'dev',
  IS_TESTING: mergedConfig.MODE === 'testing',
  IS_STAGING: mergedConfig.MODE === 'staging',
  IS_RELEASE: mergedConfig.MODE === 'release',
}

module.exports = {
  ...MODE,
  ...(MODE.IS_DEV ? ENV_DEV : ENV_PROD),
  ...mergedConfig,
  // for dev
  CHECK_UPDATES_APK: !(MODE.IS_TESTING || MODE.IS_DEV),
  CHECK_UPDATES_IPA: !(MODE.IS_TESTING || MODE.IS_DEV),
  CHECK_UPDATES_APP: !(MODE.IS_TESTING || MODE.IS_DEV),

  // NOTE: If you need to simulate release mode - uncomment following line.
  // ...{ IS_RELEASE: true }
}
