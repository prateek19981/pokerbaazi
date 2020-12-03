module.exports = {
  assets: ['./index.ts/fonts/'],
  dependencies: {
    "lottie-react-native": {
      platforms: {
        ios: null // disable Android platform, other platforms will still autolink if provided
      }
    }
  }
}
