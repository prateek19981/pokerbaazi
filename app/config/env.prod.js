module.exports = {

  // Auth API
  API_URL: 'https://prodmain.pokerbaazi.com:80',
  API_TIMEOUT: 10000,

  // Socket config, see https://socket.io/docs/client-api/#new-Manager-url-options
  SOCKET_CONFIG: {
    transports: ['websocket'],
    multiplex: false,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    randomizationFactor: 0.5,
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
