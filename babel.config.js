const env = require('./app/config/env')
module.exports = api => {
  api.cache(false)

  const alias = {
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

  if (env.IS_DEV) {
    alias['react-native-branch'] = './typings/react-native-branch.d.ts'
    alias['@react-native-community/push-notification-ios'] = './typings/push-notification-ios.d.ts'
    alias['react-native-push-notification'] = './typings/push-notification.d.ts'
    alias['@react-native-firebase/messaging'] = './typings/firebase.d.ts'
    alias['react-native-code-push'] = './typings/react-native-code-push.d.ts'
    alias['react-native-fs'] = './typings/react-native-fs.d.ts'
  }

  const plugins = [
    [
      '@babel/plugin-proposal-decorators',
      {
        legacy: true,
      },
    ],
    ['@babel/plugin-proposal-optional-catch-binding'],
    ['module-resolver', { alias }],
  ]

  return {
    presets: ['module:metro-react-native-babel-preset'],
    env: {
      production: {},
    },
    plugins,
  }
}

