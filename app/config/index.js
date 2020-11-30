const modeConfig = {
  'prod': require('./env.prod.js'),
  'dev': require('./env.dev.js'),
}

const activeConfig = {}

const activateConfig = (type) => {

  let mainConfig = {

    VERSION: require('./../../package.json').version,

    MODE: type,

    IS_DEV: type === 'dev',
    IS_TESTING: type === 'testing',
    IS_STAGING: type === 'staging',
    IS_RELEASE: type === 'release',

    ...require('./deploy.json')

  }

  mainConfig = {

    ...mainConfig,

    ...modeConfig[type] || {},

    CHECK_UPDATES_APK: !(mainConfig.IS_TESTING || mainConfig.IS_DEV),
    CHECK_UPDATES_IPA: !(mainConfig.IS_TESTING || mainConfig.IS_DEV),
    CHECK_UPDATES_APP: !(mainConfig.IS_TESTING || mainConfig.IS_DEV),

  }

  // Delete all existing keys of a previous config
  Object.keys(activeConfig).forEach(key => delete activeConfig[key])

  // Copy mainConfig -> activeConfig while maintaining a reference
  Object.keys(mainConfig).forEach(key => { activeConfig[key] = mainConfig[key] })

  // Return
  return activeConfig

}

activateConfig('dev')

module.exports = {
  config: activeConfig,
  activateConfig,
}
