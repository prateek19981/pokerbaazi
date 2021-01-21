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
  FIREBASE_CONFIG: {
    apiKey: "AIzaSyD8y-MWVdLsK7HOCfKETa4GFLQ0fBjt7g4",
    authDomain: "pokerbaazi-29f6b.firebaseapp.com",
    projectId: "pokerbaazi-29f6b",
    storageBucket: "pokerbaazi-29f6b.appspot.com",
    messagingSenderId: "845609414838",
    appId: "1:845609414838:web:c62dcbb67c5d4fc809b617",
    measurementId: "G-7QSH2CQGHG"
  },

  // My career stastics api end point
  CAREER_STATS_API: 'https://alfred.alphabetabox.com/stats',

  // New firebase authentication end point
  AUTH_URL: 'https://nextgenpreprodapi.alphabetabox.com',
  AUTH_API_TIMEOUT: 15000,

  // Account api end point
  ACCOUNT_API: 'https://qanewapiapp.alphabetabox.com/v2.0.0',
  ACCOUNT_MOCK_API: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',

  UPDATE_APK_URL: 'https://pb-react-native-app.s3.ap-south-1.amazonaws.com/sources/release-version-apk.json',
  UPDATE_IPA_URL: 'https://pb-react-native-app.s3.ap-south-1.amazonaws.com/sources/release-version-ipa.json'
}
