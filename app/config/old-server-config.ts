const port = 80

const config = {
  s: 's',
  buildS: 's', // Typo?
  ws: 'wss',
  additionalPath: 'poker/',
  buildName: 'qa_pokerbaazi',
  branchKey: 'key_test_bhF1d4etXKUa9pdaVSfgOgckABn6j6Vp',
}

/**
 * Socket param for socket connection.
 */
export const socketParams = {
  transports: ['websocket'],
  query: 'mobileRequest=1',
  multiplex: false,
  reconnection: true,
  reconnectionAttempts: 2, // 5 sec
}

/**
 * For QA server username will be from user100 to user400 and password will be test123.
 */

const qaLobbyHost = 'qamain.alphabetabox.com'
const qaCashGamesHost = 'qacash.alphabetabox.com'

export const qaLobbyServerConfig = {
  hostName: qaLobbyHost,
  port: port,
  server: qaLobbyHost,
  apiURL: qaLobbyHost + '/index.php',
  newsFeedBannerApiURL: qaLobbyHost + '/api/app/newsFeedBanner',
  ...config,
}

export const qaCashGamesServerConfig = {
  hostName: qaCashGamesHost,
  port: port,
  server: qaCashGamesHost,
  apiURL: qaCashGamesHost + '/index.php',
  newsFeedBannerApiURL: qaCashGamesHost + '/api/app/newsFeedBanner',
  ...config,
}

/**
 * For production server following will be the config for login and lobby only.
 * Username = 'neoappuser1' and password = 'Test@123'
 */

const lobbyHost = 'prodmain.pokerbaazi.com'

export const lobbyServerConfig = {
  hostName: lobbyHost,
  port: port,
  server: lobbyHost,
  apiURL: lobbyHost + '/index.php',
  newsFeedBannerApiURL: lobbyHost + '/api/app/newsFeedBanner',
  ...config,
}

/**
 * For production server following will be the config for cash games table only.
 */

const cashGamesTableHost = 'prodcash.pokerbaazi.com'

export const cashGamesServerConfig = {
  hostName: cashGamesTableHost,
  port: port,
  server: cashGamesTableHost,
  apiURL: cashGamesTableHost + '/index.php',
  newsFeedBannerApiURL: cashGamesTableHost + '/api/app/newsFeedBanner',
  ...config,
}
/**
 * For production server following will get the config for tourneys only.
 * Tourneys can have number of socket connections from 1 to 6.
 */

export const getTourneyServerConfig = id => {
  const tourneyGamesTableHost = `prodtour${id}.pokerbaazi.com`
  return {
    hostName: tourneyGamesTableHost,
    port: port,
    server: tourneyGamesTableHost,
    apiURL: tourneyGamesTableHost + '/index.php',
    newsFeedBannerApiURL: tourneyGamesTableHost + '/api/app/newsFeedBanner',
    ...config,
  }
}
