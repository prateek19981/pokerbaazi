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
  AUTH_METHOD: 'old',

  // Auth API
  API_URL: 'https://prodmain.pokerbaazi.com:80',
  API_TIMEOUT: 10000,

  // Socket config, see https://socket.io/docs/client-api/#new-Manager-url-options
  SOCKET_CONFIG: {
    transports: ['websocket'],
    multiplex: false,
    reconnection: false,
    // timeout: 5000,
    // reconnectionAttempts: 1,
    // reconnectionDelay: 0,
    // reconnectionDelayMax: 0,
    // randomizationFactor: 0,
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

}
