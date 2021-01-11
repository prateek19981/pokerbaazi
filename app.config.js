process.env.IS_EXPO = true

export default {
  name: 'NewPokerBase',
  slug: 'NewPokerBase',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
  },
  updates: {
    fallbackToCacheTimeout: 0,
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.baazigames.newpoker.staging',
  },
  web: {
    favicon: './assets/favicon.png',
  },
  android: {
    package: 'com.baazigames.newpoker.staging',
  },
  entryPoint: 'node_modules/expo/AppEntry.js',
  androidNavigationBar: {
    visible: 'immersive',
  },
  packagerOpts: {
    config: 'metro.config.js',
    sourceExts: ['expo.ts', 'expo.tsx', 'expo.js', 'expo.jsx', 'ts', 'tsx', 'js', 'jsx', 'json', 'wasm', 'svg'],
  },
}
