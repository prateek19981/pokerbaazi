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
const enableBlocks = true
const enableMainModals = true
const enableViewModals = true

module.exports = {

  // Authentication environment
  AUTH_ENV: 'qa',

  API_BASE_URL: 'https://qamain.alphabetabox.com',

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
  OLD_LOBBY: 'wss://qamain.alphabetabox.com',
  OLD_TABLE: 'wss://qacash.alphabetabox.com',

  // New connector
  NEW_HOST: '13.127.131.128',
  NEW_PORT: 9933,
  NEW_USE_SSL: true,
  NEW_ZONE: 'PokerGame',
  NEW_DEBUG: false,

  // My career stastics api end point
  CAREER_STATS_API: 'https://nxtgenapiqa.alphabetabox.com/ps/stats',

  // New firebase authentication end point
  AUTH_URL: 'https://nxtgenapiqa.alphabetabox.com',
  AUTH_API_TIMEOUT: 15000,

  // Account api end point
  TRANSACTION_API: 'https://nxtgenapiqa.alphabetabox.com/txn',
  ACCOUNT_API: 'https://nxtgenapiqa.alphabetabox.com/msc',
  ACCOUNT_MOCK_API: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',

  // App update
  UPDATE_VERSION_URL_STORE_IOS: 'https://itunes.apple.com/lookup?id=1369524104&country=in',
  UPDATE_VERSION_URL_RELEASE: 'https://mobile.pokerbaazi.com/sources/release-version.json',
  UPDATE_HISTORY_URL_RELEASE: 'https://mobile.pokerbaazi.com/sources/release-history.json',
  UPDATE_APK_PROVIDER_RELEASE: 'com.baazigames.pokerbaazi.new.provider',

  UPDATE_VERSION_URL_STAGING_PROD: 'https://mobile.alphabetabox.com/sources/staging-prod-version.json',
  UPDATE_HISTORY_URL_STAGING_PROD: 'https://mobile.alphabetabox.com/sources/staging-prod-history.json',
  UPDATE_APK_PROVIDER_STAGING_PROD: 'com.baazigames.pokerbaazi.new.provider',

  UPDATE_VERSION_URL_STAGING_TEST: 'https://mobile.alphabetabox.com/sources/staging-test-version.json',
  UPDATE_HISTORY_URL_STAGING_TEST: 'https://mobile.alphabetabox.com/sources/staging-test-history.json',
  UPDATE_APK_PROVIDER_STAGING_TEST: 'com.baazigames.pokerbaaziqa.new.provider',

  // Add cash api
  WEB_ACCOUNT_URI: 'https://qaaccount.alphabetabox.com',

  // Sentry configuration
  SENTRY_CONFIG: {
    environment: 'test',
    dsn: 'https://9af963617fa74a6a830fd6a443153788@o567116.ingest.sentry.io/5711406'
  },

  // Juspay configuration
  JUSPAY_CONFIG: {
    service: 'in.juspay.ec',
    apiKey: 'A1A234A3E0C4C60A369DF9BB239333',
    merchantId: 'pokerbaazi'
  },

  // Payment return url
  PAYMENT_RETURN_URL: 'https://www.pokerbaazi.com/deposits-and-withdrawals',

  // ENABLE_QUEUE: true,
  ENABLE_AUDIO: true,
  ENABLE_LAZY_MODALS: true,
  ENABLED_BLOCKS: {
    dealCards: enableBlocks || false,
    moveChips: enableBlocks || false,
    openCards: enableBlocks || false,
    player: enableBlocks || false,
    timing: enableBlocks || false,
    winner: enableBlocks || false,
    dealer: enableBlocks || false,
    chatBubble: enableBlocks || false,
    emoji: enableBlocks || false,
    handStrength: enableBlocks || false,
    bountyChips: enableBlocks || false,
    details: enableBlocks || false,
    rit: enableBlocks || false,
    handStrengthMeter: enableBlocks || false,
  },

  ENABLED_MODALS: {
    // Table Specific Modals
    userActionMain: enableViewModals || false,
    userActionRaise: enableViewModals || false,
    userActionAdvance: enableViewModals || false,
    userPostBlinds: enableViewModals || false,
    joinWaitingList: enableViewModals || false,
    tourneyBreak: enableViewModals || false,
    reJoinTable: enableViewModals || false,
    addOnModal: enableViewModals || false,
    winnerModal: enableViewModals || false,
    reBuyModal: enableViewModals || false,
    tourneyAddOnAction: enableViewModals || false,
    tourneyMessageModal: enableViewModals || false,
    commonModal: enableViewModals || false,
    dealAction: enableViewModals || false,
    pokerModalDeal: enableViewModals || false,

    // Common Modals
    pokerModalMenu: enableMainModals || false,
    pokerModalSettings: enableMainModals || false,
    pokerModalTheme: enableMainModals || false,
    pokerModalPlayerDetails: enableMainModals || false,
    pokerModalGameTableStats: enableMainModals || false,
    pokerModalMiniTourney: enableMainModals || false,
    pokerModalHandHistory: enableMainModals || false,
    pokerModalChat: enableMainModals || false,
    pokerModalBuyIn: enableMainModals || false,
    pokerModalTopup: enableMainModals || false,
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://devbaazi-upload.s3.amazonaws.com/miniBanner/',
    configFileName: 'miniBanner.json?V=10',
    timeout: 5000,
  },
  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    bannersFileName: 'app-banners.json?V=10',
    timeout: 5000,
    lastShownBannerTimestampKey: 'LAST_SHOWN_BANNER_TIMESTAMP',
    lastUpdatedBannerTimestampKey: 'LAST_UPDATED_BANNER_TIMESTAMP',
    timesBannerShownKey: 'TIMES_BANNER_SHOWN',
    maxTimesBannerShouldShow: 3,
  },
  APP_SPECIAL_SERIES: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    seriesFileName: 'special-series/special-series-config-v3.json',
    timeout: 5000,
  },
  APP_IMPS_SERIES: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    seriesFileName: 'special-series/special-series-2-config-v3.json',
    timeout: 5000,
  },
  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    maintenanceFileName: 'app-maintenance.json',
    timeout: 5000,
  },
  FIREBASE_CONFIG: {
    defaultTopic: 'pokerbaazi-mobile-staging',
    defaultiOSTopic: 'pokerbaazi-mobile-staging-ios',
    defaultAndroidTopic: 'pokerbaazi-mobile-staging-android',
    notificationTokenStorageKey: 'FIREBASE_NOTIFICATION_TOKEN',
  },
  DEEPLINKING_CONFIG: {
    deepLinkItemStorageKey: 'DEEPLINKING_ITEM'
  },
  BIOMETRICS_CONFIG: {
    biometricsEnabledKey: 'BIOMETRICS_ENABLED',
    biometricsEnabled: 'ENABLED',
    biometricsDisabled: 'DISABLED',
  },
  NPS_MUSIC_STATE: {
    musicState: 'NPS_MUSIC_STATE_KEY'
  },
  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_TEST',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi Test',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi Test'
}
