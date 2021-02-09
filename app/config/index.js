const modeConfig = {
  'test': require('./env.test.js'),
  'prod': require('./env.prod.js'),
}

const activeConfig = {}

const activateConfig = async (type) => {

  const mainConfig = {
    ...require('./deploy.json'),
    ...modeConfig[type] || {},
  }

  // Delete all existing keys of a previous config
  Object.keys(activeConfig).forEach(key => delete activeConfig[key])

  // Copy mainConfig -> activeConfig while maintaining a reference
  Object.keys(mainConfig).forEach(key => { activeConfig[key] = mainConfig[key] })

  // Return
  return type

}

activateConfig(null)

module.exports = {
  config: activeConfig,
  activateConfig,
}
