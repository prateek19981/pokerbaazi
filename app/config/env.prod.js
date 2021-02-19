module.exports = {

  // Authentication environment
  AUTH_ENV: 'prod',

  API_BASE_URL: 'https://prodmain.pokerbaazi.com:80',

  API_TIMEOUT: 10000,

  // Lobby socket
  LOBBY_SOCKET_CONFIG: {
    transports: ['websocket'],
    multiplex: false,
    timeout: 5000,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    randomizationFactor: 0,
  },

  // Table socket
  TABLE_SOCKET_CONFIG: {
    transports: ['websocket'],
    multiplex: false,
    timeout: 5000,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    randomizationFactor: 0,
  },

  // Old connector
  OLD_LOBBY: 'wss://prodmain.pokerbaazi.com:80',
  OLD_TABLE: 'wss://prodcash.pokerbaazi.com:80',

  // New connector
  NEW_HOST: '13.127.131.128',
  NEW_PORT: 9933,
  NEW_USE_SSL: true,
  NEW_ZONE: 'PokerGame',
  NEW_DEBUG: false,

  // Firebase config
  FIREBASE_CONFIG_IOS: null,
  FIREBASE_CONFIG_ANDROID: null,
  // My career stastics api end point
  CAREER_STATS_API: 'https://alfred.alphabetabox.com/stats',

  // New firebase authentication end point
  AUTH_URL: 'https://nextgenpreprodapi.alphabetabox.com',
  AUTH_API_TIMEOUT: 15000,

  // Account api end point
  ACCOUNT_API: 'https://qanewapiapp.alphabetabox.com/v2.0.0',
  ACCOUNT_MOCK_API: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',

  UPDATE_VERSION_URL: 'https://mobile.alphabetabox.com/sources/release-version.json',
  UPDATE_HISTORY_URL: 'https://mobile.alphabetabox.com/sources/release-history.json',
  UPDATE_APK_PROVIDER: 'com.baazigames.pokerbaazi.provider',
  UPDATE_APK_URL: 'https://mobile.alphabetabox.com/sources/PokerBaazi-release-{version}.apk',
  UPDATE_IPA_URL: 'itms-apps://apps.apple.com/in/app/pokerbaazi-online-poker/id1513725910',

  // Add cash api
  WEB_ACCOUNT_URI: 'https://account.pokerbaazi.com',

  // Juspay configuration
  JUSPAY_CONFIG: {
    service: 'in.juspay.ec',
    apiKey: 'A1A234A3E0C4C60A369DF9BB239333',
    merchantId: 'pokerbaazi'
  }
}
