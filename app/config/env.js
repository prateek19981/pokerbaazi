const defaultConfig = {
  MODE: 'dev',
  VERSION: require('./../../package.json').version,
}

const mergedConfig = {
  ...defaultConfig,
  ...require('./env.json')
}

const MODE = {
  IS_DEV: mergedConfig.MODE === 'dev',
  IS_TESTING: mergedConfig.MODE === 'testing',
  IS_STAGING: mergedConfig.MODE === 'staging',
  IS_RELEASE: mergedConfig.MODE === 'release',
}

const ipa = '172.20.10.2'
module.exports = {
  ...MODE,
  ...mergedConfig,
  // for dev
  CHECK_UPDATES_APK: true,
  CHECK_UPDATES_IPA: true,
  CHECK_UPDATES_APP: true,
  UPDATE_IPA_URL: `http://${ipa}:3000/ipa`,
  UPDATE_APK_URL: `http://${ipa}:3000/md5`,
  // CHECK_UPDATES_APK: !(MODE.IS_TESTING || MODE.IS_DEV),
  // CHECK_UPDATES_IPA: !(MODE.IS_TESTING || MODE.IS_DEV),
  // CHECK_UPDATES_APP: !(MODE.IS_TESTING || MODE.IS_DEV),
}
