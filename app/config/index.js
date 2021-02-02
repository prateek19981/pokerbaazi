const { NativeModules } = require('react-native')

const modeConfig = {
  'prod': require('./env.prod.js'),
  'dev': require('./env.dev.js'),
}

const activeConfig = {}

const activateConfig = (type) => {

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
