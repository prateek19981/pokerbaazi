const ENV_PROD = require('./env.prod.js')
const ENV_DEV = require('./env.dev.js')

const activeConfig = {}

const activateConfig = (type = 'dev') => {

  const IS_DEV = type === 'dev'
  const IS_TESTING = type === 'testing'
  const IS_STAGING = type === 'staging'
  const IS_RELEASE = type === 'release'

  const mainConfig = {

    VERSION: require('./../../package.json').version,

    MODE: type,

    IS_DEV,
    IS_TESTING,
    IS_STAGING,
    IS_RELEASE,

    CHECK_UPDATES_APK: !(IS_TESTING || IS_DEV),
    CHECK_UPDATES_IPA: !(IS_TESTING || IS_DEV),
    CHECK_UPDATES_APP: !(IS_TESTING || IS_DEV),

    ...require('./deploy.json')

  }

  // Default config value
  const modeConfig = IS_DEV ? ENV_DEV : ENV_PROD

  // Delete all existing keys of a previous config
  Object.keys(activeConfig).forEach(key => delete activeConfig[key])

  // Copy mainConfig -> activeConfig while maintaining a reference
  Object.keys(mainConfig).forEach(key => { activeConfig[key] = mainConfig[key] })

  // Copy modeConfig -> activeConfig while maintaining a reference
  Object.keys(modeConfig).forEach(key => { activeConfig[key] = modeConfig[key] })

  return activeConfig

}

activateConfig()

module.exports = {
  config: activeConfig,
  activateConfig,
}
