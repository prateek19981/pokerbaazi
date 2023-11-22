export const coreEnv = {

  // Authentication environment
  AUTH_ENV: 'prod',

  GAME_API_BASE_URL: 'https://prodmain.pokerbaazi.com',
  API_BASE_URL: 'https://nxtgenapi.pokerbaazi.com',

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
  SUPPORT_PRE_LOGIN: 'https://mobile.pokerbaazi.com/static-web/faq-guest-pre-login.html',

  // Add cash api
  WEB_ACCOUNT_URI: 'https://account.pokerbaazi.com',

  // Remote Assets URL
  REMOTE_ASSETS_URL: 'https://mobile.pokerbaazi.com/assets/release',
  REMOTE_ASSETS_URL_STAGING: 'https://mobile.alphabetabox.com/assets/staging-prod',

  // Responsible Gaming Url
  RESPONSIBLE_GAMING_URL: "https://www.pokerbaazi.com/responsible-gaming",

  // Sentry configuration
  SENTRY_CONFIG: {
    environment: 'prod',
    dsn: 'https://9af963617fa74a6a830fd6a443153788@o567116.ingest.sentry.io/5711406'
  },

  // Juspay configuration
  JUSPAY_CONFIG: {
    service: 'in.juspay.ec',
    merchantId: 'pokerbaazi'
  },

  APP_REMOTE_CONFIG: {
    baseUrl: 'https://devbaazi-upload-pb-prod.s3.ap-south-1.amazonaws.com/prod/miniBanner/v3/',
    configFileName: 'miniBanner.json?V=10',
    timeout: 15000,
  },
  APP_REMOTE_POKER_SCHOOL_INTRO_CONFIG: {
    baseUrl: 'https://devbaazi-upload-pb-prod.s3.ap-south-1.amazonaws.com/prod/miniBanner/',
    configFileName: 'mSite.json',
    timeout: 15000,
  },
  APP_STATIC_CONFIG: {
    baseUrl: 'https://mobile.pokerbaazi.com/config/v3/',
    configFileName: 'app-static-config.json',
    stagingConfigFileName: 'app-static-config-staging.json',
    timeout: 15000,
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
  NOTIFICATION_TOURNEY_CHANNEL_ID: 'POKERBAAZI_TOURNEY',
  NOTIFICATION_TOURNEY_CHANNEL_NAME: 'PokerBaazi',
  NOTIFICATION_TOURNEY_CHANNEL_DESC: 'PokerBaazi',

  // Aadhaar Digilocker return url
  AADHAAR_RETURN_URL: 'https://dashboard.pokerbaazi.com',

  POKER_NEW_GAME_BASE_URL: 'https://pokerbaazi-listing.pokerbaazi.com',

  SFS_SERVER: {
    address: 'pokermainlobby.pokerbaazi.com:443',
    useSSL: true,
    zone: 'PokerGame'
  },

  TRUECALLER_IOS_CONFIG: {
    APP_KEY: 'R5kOxbd782c496edb4d538c4ef8649782a8bf',
    APP_LINKS: 'https://si04d92a2c39424f1ba31151fd7c055ea7.truecallerdevs.com'
  },

  CASHIER_FAQ_MSITE: 'https://mobile.alphabetabox.com/static-web/faq-deposit.html',
  POKER_SHOTS_URL: "https://psf.pokerbaazi.com/__SCREEN__?authToken=__AUTH_TOKEN__&userId=__USER_ID__",

  SUPER_HOLDEM_FAQ: 'https://msite.pokerbaazi.com/superholdem',
  AOF_FAQ: 'https://mobile.pokerbaazi.com/static-web/all-in-fold.html',
  FAST_FAQ: 'https://mobile.pokerbaazi.com/static-web/all-in-fold.html',

  PUSHER_CONFIG: {
    CLUSTER: 'ap2',
    AUTH_ENDPOINT: 'https://026mrnma9i.execute-api.ap-south-1.amazonaws.com/PB-PROD-PUB-SUB-CHANNEL-AUTHORIZOR-LAMBDA'
  },

  STATIC_IMAGE_CONFIG_BASE_URL: 'https://mobile.pokerbaazi.com/config',

  // Hyper kyc
  HYPER_KYC_APP_ID: '79f9rc',
  HYPER_KYC_APP_KEY: '5m4afxcjzgd8lp43zx5t',
  GOOGLE_WEB_CLIENT_ID: '845609414838-kro0e7rn8qrc5k56j880bh0dk0cc5jqt.apps.googleusercontent.com',
  STATIC_ASSETS_BASE_URL: 'https://mobile.pokerbaazi.com/config',

  POKER_PUZZLE_BASE_URL: "https://gamerush.managemytestbox.com",

  // Private Table API
  PRIVATE_TABLE_API: 'https://pokerbaazi-game-api.pokerbaazi.com/',
}
