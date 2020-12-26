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
  // Authentication method
  AUTH_METHOD: 'new',

  // Authentication environment
  AUTH_ENV: 'qa',

  GOOGLE_WEB_CLIENT_ID: '88513268070-pkfr38v8afr232tr3o1e6m6qhfk3vfbe.apps.googleusercontent.com',
  // Auth API
  API_URL: 'https://qamain.alphabetabox.com:80',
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

  // New firebase authentication end point
  AUTH_URL: 'http://nextgenapi.alphabetabox.com',
}
