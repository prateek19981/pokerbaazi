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
  }

  const plugins = [
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-proposal-optional-catch-binding'],
    ['react-native-reanimated/plugin'],
    ['module-resolver', { alias: aliases }],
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
