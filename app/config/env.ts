export default {
  BUTTON_ACTIVE_OPACITY: 0.6,
  PARTNER_ID: '10001',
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

  SFS_CONNECTION_CONFIG: {
    timeout: 5000,
    reconnectionAttempts: Infinity,
  },

  // App update
  UPDATE_VERSION_URL_STORE_IOS: 'https://itunes.apple.com/lookup?id=1369524104&country=in',

  UPDATE_VERSION_URL_RELEASE_ANDROID: 'https://mobile.pokerbaazi.com/sources/release-android-version.json',
  UPDATE_VERSION_URL_RELEASE_IOS: 'https://mobile.pokerbaazi.com/sources/release-ios-version.json',
  UPDATE_APK_PROVIDER_RELEASE: 'com.baazigames.pokerbaazi.new.provider',

  UPDATE_VERSION_URL_STAGING_PROD_ANDROID: 'https://mobile.alphabetabox.com/sources/staging-prod/staging-prod-android-version.json',
  UPDATE_VERSION_URL_STAGING_PROD_IOS: 'https://mobile.alphabetabox.com/sources/staging-prod/staging-prod-ios-version.json',
  UPDATE_APK_PROVIDER_STAGING_PROD: 'com.baazigames.pokerbaazi.new.provider',

  UPDATE_VERSION_URL_STAGING_TEST_ANDROID: 'https://mobile.alphabetabox.com/sources/staging-test/staging-test-android-version.json',
  UPDATE_VERSION_URL_STAGING_TEST_IOS: 'https://mobile.alphabetabox.com/sources/staging-test/staging-test-ios-version.json',
  UPDATE_APK_PROVIDER_STAGING_TEST: 'com.baazigames.pokerbaaziqa.new.provider',

  DEEP_LINKING_CONFIG: {
    deepLinkItemStorageKey: 'DEEP_LINKING_ITEM',
  },

  BIOMETRICS_CONFIG: {
    biometricsEnabledKey: 'BIOMETRICS_ENABLED',
    biometricsEnabled: 'ENABLED',
    biometricsDisabled: 'DISABLED',
  },

  // ENABLE_QUEUE: false,
  ENABLE_AUDIO: true,

  // M-SITE PAGES
  BALANCE_MECHANICS: 'https://msite.pokerbaazi.com/depositwithdrawfaq',
  HOW_TO_PLAY_POKER: 'https://msite.pokerbaazi.com/howtoplay',
  APT_SPECIAL_SERIES: 'https://msite.pokerbaazi.com/aptindia',
  BAAZI_FAIR_PLAY: 'https://msite.pokerbaazi.com/fairplay',
  SATELLITE_EXPLANATION: 'https://msite.pokerbaazi.com/satelite',
  FTD_BONUS_DETAILS: 'https://msite.pokerbaazi.com/ftdbonus',
  LEADERBOARD_DETAILS: 'https://msite.pokerbaazi.com/leaderboard',
  LEADERBOARD_COIN_MSITE: 'https://msite.pokerbaazi.com/coinsdetail',
  TOURNAMENT_SCHEDULE: 'https://msite.pokerbaazi.com/tschedule',
  FAQ_GST: 'https://msite.pokerbaazi.com/faqgst',

  FAQ: 'https://msite.pokerbaazi.com/helpdesk',
  HELP_DESK: 'https://msite.pokerbaazi.com/helpdesk',
  CHAT_WITH_US: 'https://msite.pokerbaazi.com/helpdesk',
  CHAT_BOT_URL: 'https://mobile.alphabetabox.com/static-web/faq-test.html?username=__USERNAME__&auth_id=__AUTH_ID__&auth_code=__AUTH_CODE__&mobile_no=__MOBILE__&email=__EMAIL__',
  DEPOSIT_SUCCESS_EVENT_URL: 'https://mobile.pokerbaazi.com/static-web/mobile-app-payment-success.html?deposit_amount=__DEPOSIT_AMOUNT__&transaction_id=__TRANSACTION_ID__&is_ftd=__IS_FTD__',

  // WEBSITE PAGES
  TDS_POLICY: 'https://www.pokerbaazi.com/tds-policy?type=app',
  SECURITY_PRIVACY_POLICY: 'https://www.pokerbaazi.com/privacy-policy?type=app',
  RNG_CERTIFICATIONS: 'https://www.pokerbaazi.com/rngcertification?type=app',
  JOBS: 'https://www.pokerbaazi.com/careers?type=app',
  ABOUT_US: 'https://www.pokerbaazi.com/our-story?type=app',
  LEGALITY: 'https://www.pokerbaazi.com/legality?type=app',
  SUPPORT: 'https://www.pokerbaazi.com/support?type=app',
  CASH_PROMOTIONS_OFFERS: 'https://www.pokerbaazi.com/promotions/cash-smash-extreme?type=app',
  TOURNAMENT_PROMOTIONS_OFFERS: 'https://www.pokerbaazi.com/tournaments?type=app',
  POKERBAAZI_SCHOOL: 'https://www.pokerbaazi.com/pokerbaazi-school',
  TERMS_OF_USE: 'https://www.pokerbaazi.com/terms-of-use?type=app',
  PAYMENT_RETURN_URL: 'https://www.pokerbaazi.com/deposits-and-withdrawals',
  RESPONSIBLE_GAMING_URL: 'https://www.pokerbaazi.com/responsible-gaming',
  OFC_REWARDS_FAQ: "https://msite.pokerbaazi.com/ofcrewardfaq",
  CASHIER_FAQ_MSITE: 'https://mobile.pokerbaazi.com/static-web/faq-deposit.html',

  SUPER_HOLDEM_FAQ: 'https://msite.pokerbaazi.com/superholdem',
  AOF_FAQ: 'https://mobile.pokerbaazi.com/static-web/all-in-fold.html',
  FAST_FAQ: 'https://mobile.pokerbaazi.com/static-web/all-in-fold.html',

  // Poker Practice App
  SUPPORT_FREE: 'https://www.pokerbaazi.net/contact-us?type=app',
  TERMS_OF_USE_FREE: 'https://www.pokerbaazi.net/terms-of-use?type=app',

  // App Status Page
  SYSTEM_STATUS_URL: 'https://statuspage.pokerbaazi.com',

  // APP DEEP-LINKS
  HOW_TO_PLAY_SNG: 'https://pokerbaazi.app.link/e/sit-go-mobile',

  // Poker School App
  TERMS_OF_USE_SCHOOL: 'https://pokerschool.co.in/terms-conditions/',
  POKERBAAZI_SCHOOL_PLAY_STORE: 'https://play.google.com/store/apps/details?id=com.baazigames.pokerbaazi.school',

  SUPPORT_CONFIG: {
    EMAIL_ID: 'playerrelations@pokerbaazi.com',
  },

  ENABLE_SHIMMER_PLACEHOLDER: true,
  PAYMENT_CONFIG: {
    EMAIL_ID: '__USERID__@mobile.com'
  },

}
