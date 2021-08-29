const dependencies = {
  // Suppress warnings about bob not being a proper native module
  '@react-native-community/bob': {
    platforms: {
      android: null,
      ios: null,
      macos: null,
      windows: null,
    },
  },
}

module.exports = {
  assets: ['./index.ts/fonts/'],
  dependencies,
}
