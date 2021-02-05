module.exports = api => {
  api.cache(false)

  const aliases = {
    '@app': './app',
    '@components': './app/components',
    '@config': './app/config',
    '@models': './app/models',
    '@navigation': './app/navigation',
    '@services': './app/services',
    '@screens': './app/screens',
    '@theme': './app/theme',
    '@utils': './app/utils',
  }

  const plugins = [
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-proposal-optional-catch-binding'],
    ['module-resolver', { alias: aliases }],
    ['./firebase.parse', {
      android: {
        package: 'com.baazigames.pokerbaazi.debug',
        googleServicesFile: './android/app/google-services.test.json',
      },
      ios: {
        bundleIdentifier: 'com.baazigames.newpoker.debug',
        googleServicesFile: './ios/FirebaseConfig/Test/GoogleService-Info.plist',
      }
    }],
  ]

  return {
    presets: ['module:metro-react-native-babel-preset'],
    env: {
      production: {
        plugins: ['transform-remove-console'],
      },
    },
    plugins,
  }
}

