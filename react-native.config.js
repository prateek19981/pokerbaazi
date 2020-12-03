module.exports = {
  assets: ['./index.ts/fonts/'],
  dependencies: {
    // Disable auto-linking for lottie-react-native
    "lottie-react-native": { platforms: { ios: null, android: null } }
  }
}
