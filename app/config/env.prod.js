module.exports = {

  // Authentication method
  AUTH_METHOD: 'new',

  // Auth API
  API_URL: 'https://prodmain.pokerbaazi.com:80',
  API_TIMEOUT: 10000,

  // Socket config, see https://socket.io/docs/client-api/#new-Manager-url-options
  SOCKET_CONFIG: {
    transports: ['websocket'],
    multiplex: false,
    // timeout: 5000,
    // reconnectionAttempts: 1,
    // reconnectionDelay: 0,
    // reconnectionDelayMax: 0,
    // randomizationFactor: 0,
  },
  TABLE_SOCKET_CONFIG: {
    reconnection: true,
    timeout: 5000,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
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
