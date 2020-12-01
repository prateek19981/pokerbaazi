const modeConfig = {
  'prod': require('./env.prod.js'),
  'dev': require('./env.dev.js'),
}

const activeConfig = {}

const activateConfig = (type) => {

  const mainConfig = {
    VERSION: require('./../../package.json').version,
    MODE: type,
    ...require('./deploy.json'),
    ...modeConfig[type] || {},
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
