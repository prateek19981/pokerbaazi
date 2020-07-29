module.exports = {
  server: { port: process.env.RCT_METRO_PORT || 8081 },
  transformer: {
    assetPlugins: ['expo-asset/tools/hashAssetFiles'],
  },
};
