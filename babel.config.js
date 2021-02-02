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

  if (process.env.IS_EXPO) {
    aliases['react-native-branch'] = './typings/react-native-branch.d.ts'
    aliases['react-native-push-notification'] = './typings/push-notification.d.ts'
    aliases['@react-native-community/push-notification-ios'] = './typings/push-notification-ios.d.ts'
    aliases['@react-native-firebase/auth'] = './typings/firebase.d.ts'
    aliases['@react-native-community/google-signin'] = './typings/google-signin.d.ts'
    aliases['react-native-fbsdk'] = './typings/fbsdk.d.ts'
    aliases['@react-native-firebase/messaging'] = './typings/firebase.d.ts'
    aliases['react-native-code-push'] = './typings/react-native-code-push.d.ts'
    aliases['react-native-fs'] = './typings/react-native-fs.d.ts'
    aliases['react-native-sound'] = './typings/react-native-sound.d'
    aliases['react-native-video'] = './typings/react-native-video.d'
  }

  const plugins = [
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-proposal-optional-catch-binding'],
    ['module-resolver', { alias: aliases }],
    ['./firebase.parse', {
      android: {
        package: "com.baazigames.pokerbaazi.debug",
        googleServicesFile: "./android/app/google-services.test.json",
      },
      ios: {
        bundleIdentifier: "com.baazigames.newpoker.debug",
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

