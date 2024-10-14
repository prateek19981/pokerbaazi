const QA_SERVER: 'qa' | 'qa2' | 'qaofc' = 'qa'
const OFC_SERVER: 'qa' | 'qa2' | 'qaofc' = 'qaofc'

export const coreEnv = {

  // Authentication environment
  AUTH_ENV: 'qa',

  GAME_API_BASE_URL: `https://${QA_SERVER}main.alphabetabox.com`,
  API_BASE_URL: 'https://nxtgenapiqa.alphabetabox.com',

  // Old connector
  OLD_LOBBY: `wss://${QA_SERVER}main.alphabetabox.com/ws/mainLobby`,
  OFC_LOBBY: `wss://${OFC_SERVER}main.alphabetabox.com/ws/mainLobby`,
  OLD_TABLE: `wss://${QA_SERVER}cash.alphabetabox.com`,

  // My career statistics api end point
  CAREER_STATS_API: 'https://nxtgenapiqa.alphabetabox.com/ps/stats',

  // New firebase authentication end point
  AUTH_URL: 'https://nxtgenapiqa.alphabetabox.com',
  GAME_LOGIN_URL: 'https://nxtgenapiqa.alphabetabox.com',
  AUTH_LOCATION_CHECK_URL: 'https://wewillhuntyoudown.alphabetabox.com',

  KASPERSKY_BASE_URL: 'https://tool-support-backend.alphabetabox.com',

  // Account api end point
  TRANSACTION_API: 'https://nxtgenapiqa.alphabetabox.com/txn',
  ACCOUNT_API: 'https://nxtgenapiqa.alphabetabox.com/msc',
  ACCOUNT_MOCK_API: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',

  // Add cash api
  WEB_ACCOUNT_URI: 'https://qaaccount.alphabetabox.com',

  // Remote Assets URL
  REMOTE_ASSETS_URL: 'https://mobile.alphabetabox.com/assets/staging-test',
  REMOTE_ASSETS_URL_STAGING: 'https://mobile.alphabetabox.com/assets/staging-test',

  // Juspay configuration
  JUSPAY_CONFIG: {
    service: 'in.juspay.ec',
    merchantId: 'pokerbaazi'
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://devbaazi.alphabetabox.com/miniBanner/v3/',
    configFileName: 'miniBanner.json',
    timeout: 15000
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.alphabetabox.com/assets/staging-test/config/v3/',
    baseUrlStaging: 'https://mobile.alphabetabox.com/assets/staging-test/config/v3/',
    configFileName: 'app-static-config.json',
    timeout: 15000
  },

  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maxTimesBannerShouldShow: 3
  },

  APP_SPECIAL_SERIES: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    seriesFileName: 'special-series/special-series-config-v3.json',
    timeout: 5000
  },
  APP_IMPS_SERIES: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    seriesFileName: 'special-series/special-series-2-config-v3.json',
    timeout: 5000
  },
  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maintenanceFileName: 'app-maintenance.json',
    timeout: 5000
  },

  APP_REMOTE_POKER_SCHOOL_INTRO_CONFIG: {
    baseUrl: 'https://devbaazi.alphabetabox.com/miniBanner/',
    configFileName: 'mSite.json',
    timeout: 15000
  },

  FIREBASE_CONFIG: {
    defaultTopic: 'pokerbaazi-mobile-staging',
    defaultIOSTopic: 'pokerbaazi-mobile-staging-ios',
    defaultAndroidTopic: 'pokerbaazi-mobile-staging-android',
    notificationTokenStorageKey: 'FIREBASE_NOTIFICATION_TOKEN'
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_TEST',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi Test',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi Test',
  NOTIFICATION_TOURNEY_CHANNEL_ID: 'POKERBAAZI_TOURNEY_TEST',
  NOTIFICATION_TOURNEY_CHANNEL_NAME: 'PokerBaazi Tourney Test',
  NOTIFICATION_TOURNEY_CHANNEL_DESC: 'PokerBaazi Tourney Test',

  // Aadhaar Digi-locker return url
  AADHAAR_RETURN_URL: 'https://dashboard.alphabetabox.com',

  POKER_NEW_GAME_BASE_URL_UAT: 'https://nxtgenapiqa.alphabetabox.com/ngv3-uat',
  POKER_NEW_GAME_BASE_URL_QA: 'https://poker-api-v2.alphabetabox.com/v3',
  POKER_NEW_GAME_BASE_URL_VALUE: 'https://poker-api-v2.alphabetabox.com/v3',
  get POKER_NEW_GAME_BASE_URL() { return this.POKER_NEW_GAME_BASE_URL_VALUE },
  set POKER_NEW_GAME_BASE_URL(val) { this.POKER_NEW_GAME_BASE_URL_VALUE = val },

  SFS_SERVER: {
    SFS_ADDRESS_QA: 'pokermainlobby-v2.alphabetabox.com:443',
    SFS_ADDRESS_UAT: 'pokermainlobby.alphabetabox.com:443',
    SFS_ADDRESS_VALUE: 'pokermainlobby-v2.alphabetabox.com:443',
    get address (): string { return this.SFS_ADDRESS_VALUE },
    set address (val: string) { this.SFS_ADDRESS_VALUE = val },
    useSSL: true,
    zone: 'PokerGame'
  },

  TOURNAMENT_SFS_SERVER: {
    SFS_ADDRESS_VALUE: 'test3tour-lobbycomm-0.alphabetabox.com:443',
    get address (): string { return this.SFS_ADDRESS_VALUE },
    set address (val: string) { this.SFS_ADDRESS_VALUE = val },
    useSSL: true,
    zone: 'PokerGame'
  },

  TRUECALLER_IOS_CONFIG: {
    APP_KEY: 'D9jIO708a6aed82914df2a4977870bdb01e7f',
    APP_LINKS: 'https://sife1dce1826484ad88589102898479e0c.truecallerdevs.com'
  },

  // M-SITE PAGES
  POKER_SHOTS_URL: 'https://pokershots-ui-pb-qa.alphabetabox.com/__SCREEN__?authToken=__AUTH_TOKEN__&userId=__USER_ID__',

  PUSHER_CONFIG: {
    CLUSTER: 'ap2',
    AUTH_ENDPOINT: 'https://nxtgenapiqa.alphabetabox.com/promotion/v1/leaderboard/pusher/auth'
  },

  CENTRIFUGE_CONFIG: {
    AUTH_ENDPOINT: 'wss://centrifugo.alphabetabox.com/connection/websocket'
  },

  STATIC_IMAGE_CONFIG_BASE_URL: 'https://mobile.alphabetabox.com/config',

  // Hyper kyc
  HYPER_KYC_APP_ID: 'pvme0o',
  HYPER_KYC_APP_KEY: 'wp86r73e91d2rqp4zi8g',
  GOOGLE_WEB_CLIENT_ID: '88513268070-pkfr38v8afr232tr3o1e6m6qhfk3vfbe.apps.googleusercontent.com',
  STATIC_ASSETS_BASE_URL: 'https://mobile.alphabetabox.com/config',

  POKER_PUZZLE_BASE_URL: 'https://gamerush.managemytestbox.com',

  // Private Table API
  PRIVATE_TABLE_API: 'https://pokerbaazi-game-api.alphabetabox.com/',

  HAND_REPLAYER_URL: 'https://hrweb.alphabetabox.com/',

  //shuffled.
  SHUFFLED_WEB_URL: 'https://shuffle-web.alphabetabox.com',
  SHUFFLED_X_API_KEY: 'yV4UFRQ9U691YSoo1y2YT7O5w65VHG4v2i9VgljR',

  // Player Notes API
  PLAYER_NOTES_API: 'https://new-game-api.alphabetabox.com/notes',

  API_GAME_BASE_URL: 'https://nxtgenapiqa.alphabetabox.com/tour',
  // Tournament listing API
  TOURNEY_LIST_API: {
    baseUrl: 'https://pokerbaazitour-game-api.alphabetabox.com',
    graphQlEndpoint: '/graphql/v1/listing'
  }
}
