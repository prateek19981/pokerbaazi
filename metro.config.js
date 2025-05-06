const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config')
const { getDefaultConfig: getExpoMetroConfig } = require('expo/metro-config')

const defaultConfig = getDefaultConfig(__dirname)
const defaultExpoMetroConfig = getExpoMetroConfig(__dirname)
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
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
    assetPlugins: ['expo-asset/tools/hashAssetFiles']
  },
  resolver: {
    ...resolver,
    assetExts: [...assetExts.filter((ext) => ext !== 'svg'), 'lottie'],
    sourceExts: [...new Set([...sourceExts, 'svg', 'mjs', 'cjs'])],
    nodeModulesPaths: [`${__dirname}/node_modules`, `${__dirname}/../node_modules`],
    resolverMainFields: ['react-native', 'browser', 'module', 'main'],
    extraNodeModules: {
      '@tanstack/react-query': require.resolve('@tanstack/react-query')
    },
    unstable_enablePackageExports: false
  }
}

module.exports = mergeConfig(defaultConfig, defaultExpoMetroConfig, config)
