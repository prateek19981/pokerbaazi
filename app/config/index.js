const { initializeSecondaryFirebase } = require('../services/firebase-oauth/react-hooks/firebase-config')
const { Platform } = require('react-native')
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

  const FIREBASE_CONFIG = Platform.select({
    android: activeConfig.FIREBASE_CONFIG_ANDROID,
    ios: activeConfig.FIREBASE_CONFIG_IOS,
  })

  if (activeConfig.AUTH_ENV === 'qa') {
    try {
      await initializeSecondaryFirebase(FIREBASE_CONFIG)
    } catch (err) {
      console.log('Initialize Secondary Firebase:', err)
    }
  }
  // Return
  return type

}

activateConfig(null)

module.exports = {
  config: activeConfig,
  activateConfig,
}
