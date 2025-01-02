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
    '@translate': './app/i18n',
    '@constants': './app/constants',
    '@assets': './app/assets',
    '@poker-shots/app': '@baazi-games/poker-shots/app',
    '@poker-shots/components': '@baazi-games/poker-shots/app/components',
    '@poker-shots/config': '@baazi-games/poker-shots/app/config',
    '@poker-shots/navigation': '@baazi-games/poker-shots/app/navigation',
    '@poker-shots/services': '@baazi-games/poker-shots/app/services',
    '@poker-shots/screens': '@baazi-games/poker-shots/app/screens',
    '@poker-shots/theme': '@baazi-games/poker-shots/app/theme',
    '@poker-shots/utils': '@baazi-games/poker-shots/app/utils',
    '@poker-shots/constants': '@baazi-games/poker-shots/app/constants',
    '@poker-shots/assets': '@baazi-games/poker-shots/app/assets',
    '@poker-shots/types': '@baazi-games/poker-shots/app/types'
  }

  const plugins = [
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-proposal-optional-catch-binding'],
    ['module-resolver', { extensions: ['.ts', '.tsx'], alias: aliases }],
    ['babel-plugin-css-modules-transform', {
      'extensions': ['.css'],
      'generateScopedName': '[name]__[local]___[hash:base64:5]',
      'camelCase': true
    }],
    ['react-native-reanimated/plugin']
  ]

  return {
    presets: ['module:@react-native/babel-preset'],
    env: {
      production: {
        plugins: ['transform-remove-console']
      }
    },
    plugins
  }
}
