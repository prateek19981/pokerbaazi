const QA_SERVER : 'qa' | 'qa2' = 'qa'

export const coreEnv = {

  // Authentication environment
  AUTH_ENV: 'qa',

  API_BASE_URL: `https://${QA_SERVER}main.alphabetabox.com`,

  // Old connector
  OLD_LOBBY: `wss://${QA_SERVER}main.alphabetabox.com`,
  OLD_TABLE: `wss://${QA_SERVER}cash.alphabetabox.com`,

  // My career statistics api end point
  CAREER_STATS_API: 'https://nxtgenapiqa.alphabetabox.com/ps/stats',

  // New firebase authentication end point
  AUTH_URL: 'https://nxtgenapiqa.alphabetabox.com',
  GAME_LOGIN_URL: 'https://nxtgenapiqa.alphabetabox.com',
  AUTH_LOCATION_CHECK_URL: 'https://wewillhuntyoudown.alphabetabox.com',

  // Account api end point
  TRANSACTION_API: 'https://nxtgenapiqa.alphabetabox.com/txn',
  ACCOUNT_API: 'https://nxtgenapiqa.alphabetabox.com/msc',
  ACCOUNT_MOCK_API: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',
  REWARDS_API: 'https://nxtgenapiqa.alphabetabox.com/br2/reward',

  // Add cash api
  WEB_ACCOUNT_URI: 'https://qaaccount.alphabetabox.com',

  // Remote Assets URL
  REMOTE_ASSETS_URL: 'https://mobile.alphabetabox.com/config',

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

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://pb-3-0-baazi-upload-qa.s3.ap-south-1.amazonaws.com/miniBanner/',
    configFileName: 'miniBanner.json',
    timeout: 5000,
  },

  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    configFileName: 'app-static-config.json',
    timeout: 5000,
  },
  APP_STATIC_CONFIG_STAGING: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    configFileName: 'app-static-config.json',
    timeout: 5000,
  },
  APP_REMOTE_ASSETS_CONFIG: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
    configFileName: 'app-assets-config.json',
    timeout: 5000,
    assetsTimestampStorageKey: 'ASSETS_UPDATED_TIMESTAMP',
  },
  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.alphabetabox.com/config/',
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

  APP_REMOTE_POKER_SCHOOL_INTRO_CONFIG: {
    baseUrl: 'https://pb-3-0-baazi-upload-qa.s3.ap-south-1.amazonaws.com/pokerSchoolAllApps/',
    configFileName: 'mSite.json',
    timeout: 5000,
  },

  FIREBASE_CONFIG: {
    defaultTopic: 'pokerbaazi-mobile-staging',
    defaultIOSTopic: 'pokerbaazi-mobile-staging-ios',
    defaultAndroidTopic: 'pokerbaazi-mobile-staging-android',
    notificationTokenStorageKey: 'FIREBASE_NOTIFICATION_TOKEN',
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI_TEST',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi Test',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi Test',

  // Aadhaar Digi-locker return url
  AADHAAR_RETURN_URL: 'https://dashboard.alphabetabox.com',

  POKER_GAME_LOBBY_BASE_URL_UAT: 'https://nxtgenapiqa.alphabetabox.com/zm-uat',
  POKER_GAME_LOBBY_BASE_URL_QA: 'https://nxtgenapiqa.alphabetabox.com/zm',
  POKER_GAME_LOBBY_BASE_URL_VALUE: 'https://nxtgenapiqa.alphabetabox.com/zm',
  get POKER_GAME_LOBBY_BASE_URL() { return this.POKER_GAME_LOBBY_BASE_URL_VALUE },
  set POKER_GAME_LOBBY_BASE_URL(val) { this.POKER_GAME_LOBBY_BASE_URL_VALUE = val },

  POKER_NEW_GAME_BASE_URL_UAT: 'https://nxtgenapiqa.alphabetabox.com/ngv1-uat',
  POKER_NEW_GAME_BASE_URL_QA: 'https://nxtgenapiqa.alphabetabox.com/ngv1',
  POKER_NEW_GAME_BASE_URL_VALUE: 'https://nxtgenapiqa.alphabetabox.com/ngv1',
  get POKER_NEW_GAME_BASE_URL() { return this.POKER_NEW_GAME_BASE_URL_VALUE },
  set POKER_NEW_GAME_BASE_URL(val) { this.POKER_NEW_GAME_BASE_URL_VALUE = val },

  SFS_SERVER: {
    SFS_ADDRESS_QA: '3.6.194.29:8080',
    SFS_ADDRESS_UAT: 'zoomain.alphabetabox.com:8080',
    SFS_ADDRESS_VALUE: '3.6.194.29:8080',
    get address () { return this.SFS_ADDRESS_VALUE },
    set address (val) { this.SFS_ADDRESS_VALUE = val },
    useSSL: false,
    zone: 'PokerGame'
  },

  TRUECALLER_IOS_CONFIG: {
    APP_KEY: 'D9jIO708a6aed82914df2a4977870bdb01e7f',
    APP_LINKS: 'https://sife1dce1826484ad88589102898479e0c.truecallerdevs.com'
  },

  POKER_SCHOOL_DOWNLOAD_LINK: 'https://play.google.com/store/apps/details?id=com.baazigames.pokerbaazi.school'
}
