module.exports = {
  preset: 'react-native',
  setupFiles: ['<rootDir>/node_modules/react-native/jest/setup.js'],
  testPathIgnorePatterns: ['/node_modules/', '/app/config'],
  transformIgnorePatterns: [
    'node_modules/(?!(jest-)?react-native|@?react-navigation|@storybook|@react-native-community)',
  ],
}
