const modeConfig = {
  'test': require('./env.test.js'),
  'prod': require('./env.prod.js'),
}
const package = require('../../package.json')

const activeConfig = {}

const activateConfig = async (type) => {

  const mainConfig = modeConfig[type] || {}

  // Delete all existing keys of a previous config
  Object.keys(activeConfig).forEach(key => delete activeConfig[key])

  // Copy mainConfig -> activeConfig while maintaining a reference
  Object.keys(mainConfig).forEach(key => { activeConfig[key] = mainConfig[key] })
  // Default
  activeConfig.VERSION_ROW = package.version
  activeConfig.SENTRY_DSN = 'https://405e6235454d4cd4954b194c6bcd2459@o567116.ingest.sentry.io/5710892'
  // Return
  return type

}

activateConfig(null)

module.exports = {
  config: activeConfig,
  activateConfig,
}
