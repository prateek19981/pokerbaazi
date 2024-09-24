const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config')

const defaultConfig = getDefaultConfig(__dirname)
const { resolver, transformer } = defaultConfig
const { assetExts, sourceExts } = resolver

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  transformer: {
    ...transformer,
    babelTransformerPath: require.resolve('react-native-svg-transformer')
  },
  resolver: {
    ...resolver,
    assetExts: [...(assetExts.filter((ext) => ext !== 'svg')), 'lottie'],
    sourceExts: [...sourceExts, 'svg']
  }
}

module.exports = mergeConfig(defaultConfig, config)
