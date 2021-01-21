// module.exports = {
//
//   // Auth API
//   API_URL: 'https://qamain.alphabetabox.com:80',
//   API_TIMEOUT: 10000,
//
//   // Old connector
//   OLD_LOBBY: 'wss://qamain.alphabetabox.com:80',
//   OLD_TABLE: 'wss://qacash.alphabetabox.com:80',
//
//   // New connector
//   NEW_HOST: '13.127.131.128',
//   NEW_PORT: 8080, // 9933?
//   NEW_USE_SSL: false,
//   NEW_ZONE: 'PokerGame',
//   NEW_DEBUG: true,
//
// }

module.exports = {

  // Authentication environment
  AUTH_ENV: 'qa',

  API_BASE_URL: 'https://qamain.alphabetabox.com:80',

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
  OLD_LOBBY: 'wss://qamain.alphabetabox.com:80',
  OLD_TABLE: 'wss://qacash.alphabetabox.com:80',

  // New connector
  NEW_HOST: '13.127.131.128',
  NEW_PORT: 9933,
  NEW_USE_SSL: true,
  NEW_ZONE: 'PokerGame',
  NEW_DEBUG: false,

  // Firebase config
  FIREBASE_CONFIG: {
    apiKey: "AIzaSyDUfKNKiwgAmnj5VNe1TBiT64heClStJsc",
    authDomain: "pokerbaazi-qa.firebaseapp.com",
    databaseURL: "https://pokerbaazi-qa.firebaseio.com",
    projectId: "pokerbaazi-qa",
    storageBucket: "pokerbaazi-qa.appspot.com",
    messagingSenderId: "88513268070",
    appId: "1:88513268070:web:5b440f66f7858f5753a0a7",
    measurementId: "G-GLXN097XM7"
  },

  // My career stastics api end point
  CAREER_STATS_API: 'https://alfred.alphabetabox.com/stats',

  // New firebase authentication end point
  AUTH_URL: 'https://nextgenapi.alphabetabox.com',
  AUTH_API_TIMEOUT: 15000,

  // Account api end point
  ACCOUNT_API: 'https://newqaapi.alphabetabox.com/v2.0.0',
  ACCOUNT_MOCK_API: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',
  UPDATE_APK_URL: 'https://pb-react-native-app.s3.ap-south-1.amazonaws.com/sources/staging-version-apk.json',
  UPDATE_IPA_URL: 'https://pb-react-native-app.s3.ap-south-1.amazonaws.com/sources/staging-version-ipa.json'
}
