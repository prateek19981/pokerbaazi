const enableBlocks = true
const enableMainModals = true
const enableViewModals = true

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
  UPDATE_VERSION_URL_RELEASE: 'https://mobile.pokerbaazi.com/sources/release-version.json',
  UPDATE_HISTORY_URL_RELEASE: 'https://mobile.pokerbaazi.com/sources/release-history.json',
  UPDATE_APK_PROVIDER_RELEASE: 'com.baazigames.pokerbaazi.new.provider',

  UPDATE_VERSION_URL_STAGING_PROD: 'https://mobile.alphabetabox.com/sources/staging-prod/staging-prod-version.json',
  UPDATE_HISTORY_URL_STAGING_PROD: 'https://mobile.alphabetabox.com/sources/staging-prod/staging-prod-history.json',
  UPDATE_APK_PROVIDER_STAGING_PROD: 'com.baazigames.pokerbaazi.new.provider',

  UPDATE_VERSION_URL_STAGING_TEST: 'https://mobile.alphabetabox.com/sources/staging-test/staging-test-version.json',
  UPDATE_HISTORY_URL_STAGING_TEST: 'https://mobile.alphabetabox.com/sources/staging-test/staging-test-history.json',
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
  ENABLE_LAZY_MODALS: true,
  ENABLED_BLOCKS: {
    timeExtra: enableBlocks && true,
    dealCards: enableBlocks && true,
    moveChips: enableBlocks && true,
    openCards: enableBlocks && true,
    player: enableBlocks && true,
    timing: enableBlocks && true,
    winner: enableBlocks && true,
    dealer: enableBlocks && true,
    chatBubble: enableBlocks && true,
    emoji: enableBlocks && true,
    handStrength: enableBlocks && true,
    bountyChips: enableBlocks && true,
    details: enableBlocks && true,
    rit: enableBlocks && true,
    handStrengthMeter: enableBlocks && true,
    throwingObjects: enableBlocks && true,
    statuses: enableBlocks && true,
  },

  ENABLED_MODALS: {
    // Table Specific Modals
    userActionMain: enableViewModals && true,
    userTutorialAction: enableViewModals && true,
    userActionRaise: enableViewModals && true,
    userActionAdvance: enableViewModals && true,
    userPostBlinds: enableViewModals && true,
    joinWaitingList: enableViewModals && true,
    tourneyBreak: enableViewModals && true,
    reJoinTable: enableViewModals && true,
    addOnModal: enableViewModals && true,
    winnerModal: enableViewModals && true,
    reBuyModal: enableViewModals && true,
    tourneyAddOnAction: enableViewModals && true,
    tourneyMessageModal: enableViewModals && true,
    commonModal: enableViewModals && true,
    dealAction: enableViewModals && true,
    pokerModalDeal: enableViewModals && true,
    pokerModalMeter: enableViewModals && true,
    findingOpponents: enableViewModals && true,
    handId: enableViewModals && true,
    removeChips: enableViewModals && true,
    narratorText: enableViewModals && true,
    reviewHandRanking: enableViewModals && true,
    closeTutorial: enableViewModals && true,
    personalisedTarget: enableViewModals && true,
    tooltip: enableViewModals && true,
    tableTutorialAnimations: enableViewModals && true,
    tutorialSecondHand: enableViewModals && true,

    // Common Modals
    pokerModalMenu: enableMainModals && true,
    pokerModalSettings: enableMainModals && true,
    pokerModalTheme: enableMainModals && true,
    pokerModalPlayerDetails: enableMainModals && true,
    pokerModalGameTableStats: enableMainModals && true,
    pokerModalMiniTourney: enableMainModals && true,
    pokerModalHandHistory: enableMainModals && true,
    pokerModalChat: enableMainModals && true,
    pokerModalBuyIn: enableMainModals && true,
    pokerModalRemoveChips: enableMainModals && true,
    pokerModalTopUp: enableMainModals && true,
    zoomModalBuyIn: enableMainModals && true,
  },

  // M-SITE PAGES
  BALANCE_MECHANICS: 'https://mobile.pokerbaazi.com/static-web/faq.html',
  HOW_TO_PLAY_POKER: 'https://mobile.pokerbaazi.com/static-web/how-to-play.html',
  HELP_DESK: 'https://mobile.pokerbaazi.com/static-web/faq.html',
  FAQ: 'https://mobile.pokerbaazi.com/static-web/faq.html',
  REWARDS_FAQ: 'https://mobile.pokerbaazi.com/static-web/faq.html',
  APT_SPECIAL_SERIES: 'https://mobile.pokerbaazi.com/static-web/apt-india.html',
  CHAT_WITH_US: 'https://mobile.pokerbaazi.com/static-web/faq.html',
  BAAZI_FAIR_PLAY: 'https://mobile.pokerbaazi.com/static-web/fairplay.html',
  SATELLITE_EXPLANATION: 'https://mobile.pokerbaazi.com/static-web/satellite.html',
  FTD_BONUS_DETAILS: 'https://mobile.pokerbaazi.com/static-web/ftd-msite.html',
  LEADERBOARD_DETAILS: 'https://mobile.pokerbaazi.com/static-web/leaderboard-msite.html',
  CHAT_BOT_URL: 'https://mobile.alphabetabox.com/static-web/faq-test.html?username=__USERNAME__&auth_id=__AUTH_ID__&auth_code=__AUTH_CODE__&mobile_no=__MOBILE__&email=__EMAIL__',
  DEPOSIT_SUCCESS_EVENT_URL: 'https://mobile.pokerbaazi.com/static-web/mobile-app-payment-success.html?deposit_amount=__DEPOSIT_AMOUNT__&transaction_id=__TRANSACTION_ID__',

  // WEBSITE PAGES
  TDS_POLICY: 'https://www.pokerbaazi.com/tds-policy?type=app',
  SECURITY_PRIVACY_POLICY: 'https://www.pokerbaazi.com/privacy-policy?type=app',
  RNG_CERTIFICATIONS: 'https://www.pokerbaazi.com/rngcertification?type=app',
  JOBS: 'https://www.pokerbaazi.com/careers?type=app',
  ABOUT_US: 'https://www.pokerbaazi.com/our-story?type=app',
  TERMS_OF_USE: 'https://www.pokerbaazi.com/terms-of-use?type=app',
  TERMS_OF_USE_FREE: 'https://www.pokerbaazi.net/terms-of-use?type=app',
  LEGALITY: 'https://www.pokerbaazi.com/legality?type=app',
  SUPPORT_PRE_LOGIN: 'https://mobile.pokerbaazi.com/static-web/faq-guest.html',
  SUPPORT: 'https://www.pokerbaazi.com/support?type=app',
  SUPPORT_FREE: 'https://www.pokerbaazi.net/contact-us?type=app',
  CASH_PROMOTIONS_OFFERS: 'https://www.pokerbaazi.com/promotions/cash-smash-extreme?type=app',
  TOURNAMENT_PROMOTIONS_OFFERS: 'https://www.pokerbaazi.com/tournaments?type=app',

  POKERBAAZI_SCHOOL: 'https://www.pokerbaazi.com/pokerbaazi-school',
  TERMS_OF_USE_SCHOOL: 'https://pokerschool.co.in/terms-conditions/',
  REWARDS_TERMS_CONDITIONS: 'https://www.pokerbaazi.com/terms-of-use?type=app',

  // Payment return url
  PAYMENT_RETURN_URL: 'https://www.pokerbaazi.com/deposits-and-withdrawals',

  // APP DEEP-LINKS
  HOW_TO_PLAY_SNG: 'https://pokerbaazi.app.link/e/sit-go-mobile',

  // PLAY STORE URLS
  POKERBAAZI_SCHOOL_PLAY_STORE: 'https://play.google.com/store/apps/details?id=com.baazigames.pokerbaazi.school',

  SUPPORT_CONFIG: {
    EMAIL_ID: 'playerrelations@pokerbaazi.com',
  },

  ENABLE_SHIMMER_PLACEHOLDER: true,
  PAYMENT_CONFIG: {
    EMAIL_ID: 'dummy@xxx.com'
  }

}
