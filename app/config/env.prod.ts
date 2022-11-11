export const coreEnv = {

  // Authentication environment
  AUTH_ENV: 'prod',

  API_BASE_URL: 'https://prodmain.pokerbaazi.com',

  // Old connector
  OLD_LOBBY: 'wss://prodmain.pokerbaazi.com',
  OLD_TABLE: 'wss://prodcash.pokerbaazi.com',

  // My career statistics api end point
  CAREER_STATS_API: 'https://nxtgenapi.pokerbaazi.com/ps/stats',

  // New firebase authentication end point
  AUTH_URL: 'https://nxtgenapi.pokerbaazi.com',
  GAME_LOGIN_URL: 'https://nxtgenapi.pokerbaazi.com',
  AUTH_LOCATION_CHECK_URL: 'https://nxtgenapi.pokerbaazi.com',

  // Account api end point
  TRANSACTION_API: 'https://nxtgenapi.pokerbaazi.com/txn',
  ACCOUNT_API: 'https://nxtgenapi.pokerbaazi.com/msc',
  ACCOUNT_MOCK_API: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',
  REWARDS_API: 'https://nxtgenapi.pokerbaazi.com/br2/reward',

  // Add cash api
  WEB_ACCOUNT_URI: 'https://account.pokerbaazi.com',

  // Remote Assets URL
  REMOTE_ASSETS_URL: 'https://mobile.pokerbaazi.com/config/assets',
  REMOTE_ASSETS_URL_STAGING: 'https://mobile.pokerbaazi.com/config/assets-staging',

  // Sentry configuration
  SENTRY_CONFIG: {
    environment: 'prod',
    dsn: 'https://9af963617fa74a6a830fd6a443153788@o567116.ingest.sentry.io/5711406'
  },

  // Juspay configuration
  JUSPAY_CONFIG: {
    service: 'in.juspay.ec',
    apiKey: '672A262D8124E19AE47E9B575E3AE7',
    merchantId: 'pokerbaazi'
  },

  // Payment return url
  PAYMENT_RETURN_URL: 'https://www.pokerbaazi.com/deposits-and-withdrawals',

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://devbaazi-upload.s3.amazonaws.com/prod/miniBanner/',
    configFileName: 'miniBanner.json?V=10',
    timeout: 5000,
  },
  APP_REMOTE_POKER_SCHOOL_INTRO_CONFIG: {
    baseUrl: 'https://devbaazi-upload.s3.amazonaws.com/prod/miniBanner/',
    configFileName: 'mSite.json',
    timeout: 15000,
  },
  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/v2/',
    configFileName: 'app-static-config.json',
    stagingConfigFileName: 'app-static-config-staging.json',
    timeout: 15000,
  },
  APP_REMOTE_ASSETS_CONFIG: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    configFileName: 'app-assets-config.json',
    stagingConfigFileName: 'app-assets-config-staging.json',
    timeout: 15000,
    assetsTimestampStorageKey: 'ASSETS_UPDATED_TIMESTAMP',
  },
  APP_REMOTE_BANNERS: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maxTimesBannerShouldShow: 3,
  },
  APP_SPECIAL_SERIES: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    seriesFileName: 'special-series/special-series-config-v3.json',
    timeout: 5000,
  },
  APP_IMPS_SERIES: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    seriesFileName: 'special-series/special-series-2-config-v3.json',
    timeout: 5000,
  },
  APP_REMOTE_MAINTENANCE: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/',
    maintenanceFileName: 'app-maintenance.json',
    timeout: 5000,
  },
  FIREBASE_CONFIG: {
    defaultTopic: 'pokerbaazi-mobile',
    defaultIOSTopic: 'pokerbaazi-mobile-ios',
    defaultAndroidTopic: 'pokerbaazi-mobile-android',
    notificationTokenStorageKey: 'FIREBASE_NOTIFICATION_TOKEN',
  },

  NOTIFICATION_CHANNEL_ID: 'POKERBAAZI',
  NOTIFICATION_CHANNEL_NAME: 'PokerBaazi',
  NOTIFICATION_CHANNEL_DESC: 'PokerBaazi',

  // Aadhaar Digilocker return url
  AADHAAR_RETURN_URL: 'https://dashboard.pokerbaazi.com',

  POKER_GAME_LOBBY_BASE_URL: 'https://nxtgenapi.pokerbaazi.com/pbmnlby',

  POKER_NEW_GAME_BASE_URL: 'https://nxtgenapi.pokerbaazi.com/ngv2',

  SFS_SERVER: {
    address: 'pokermainlobby.pokerbaazi.com:8443',
    useSSL: true,
    zone: 'PokerGame'
  },

  TRUECALLER_IOS_CONFIG: {
    APP_KEY: 'R5kOxbd782c496edb4d538c4ef8649782a8bf',
    APP_LINKS: 'https://si04d92a2c39424f1ba31151fd7c055ea7.truecallerdevs.com'
  }

}
