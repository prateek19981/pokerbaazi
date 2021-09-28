const enableBlocks = true
const enableMainModals = true
const enableViewModals = true

export default {
  BUTTON_ACTIVE_OPACITY: 0.6,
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

  // New connector
  NEW_HOST: '13.127.131.128',
  NEW_PORT: 9933,
  NEW_USE_SSL: true,
  NEW_ZONE: 'PokerGame',
  NEW_DEBUG: false,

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

  DEEP_LINKING_CONFIG: {
    deepLinkItemStorageKey: 'DEEP_LINKING_ITEM'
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
    handStrengthMeter: enableBlocks || false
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
    pokerModalMeter: enableViewModals || false,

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
    pokerModalTopUp: enableMainModals || false,
  },

  STATIC_SCREENS: {
    BAAZI_CARE: "https://www.pokerbaazi.com/responsible-gaming",
    TDS_POLICY: "https://www.pokerbaazi.com/tds-policy",
    RESPONSIBLE_GAMING: "https://www.pokerbaazi.com/responsible-gaming",
    BALANCE_MECHANICS: "https://mobile.pokerbaazi.com/static-web/faq.html",
    PROMOTIONS_OFFERS: "https://www.pokerbaazi.com/promotions",
    CASH_PROMOTIONS_OFFERS: "https://www.pokerbaazi.com/promotions/cash-smash-extreme",
    TOURNAMENT_PROMOTIONS_OFFERS: "https://www.pokerbaazi.com/tournaments",
    REWARDS: "https://www.pokerbaazi.com/baazi-rewards-info",
    HOW_TO_PLAY_POKER: "https://mobile.pokerbaazi.com/static-web/how-to-play.html",
    HELP_DESK: "https://mobile.pokerbaazi.com/static-web/faq.html",
    POKERBAAZI_SCHOOL: "https://www.pokerbaazi.com/pokerbaazi-school",
    SECURITY_PP: "https://www.pokerbaazi.com/privacy-policy",
    RNG_CERTIFICATIONS: "https://www.pokerbaazi.com/rngcertification",
    JOBS: "https://www.pokerbaazi.com/careers",
    ABOUT_US: "https://www.pokerbaazi.com/aboutus",
    TERMS_OF_USE: "https://www.pokerbaazi.com/terms-of-use",
    TERMS_OF_USE_FREE: "https://www.pokerbaazi.net/terms-of-use/",
    LEGALITY: "https://www.pokerbaazi.com/legality",
    FAQ: "https://mobile.pokerbaazi.com/static-web/faq.html",
    REWARDS_FAQ: "https://mobile.pokerbaazi.com/static-web/faq.html",
    SUPPORT: "https://www.pokerbaazi.com/support",
    SUPPORT_FREE: "https://www.pokerbaazi.net/contact-us",
    COMMISSION_TRANSACTIONS: "https://dashboard.alphabetabox.com/home/withdraw-money?screen=commission",
    APT_SPECIAL_SERIES: "https://mobile.pokerbaazi.com/static-web/apt-india.html",
    HOW_TO_PLAY_SNG: "https://pokerbaazi.app.link/e/sit-go-mobile",
    REWARDS_TERMS_CONDITIONS: "https://www.pokerbaazi.com/terms-of-use",
    CHAT_WITH_US: "https://v2.zopim.com/widget/livechat.html?api_calls=%5B%5B%22theme.setColors%22%2C%5B%7B%22%22%3A%22%2319b8f4%22%7D%5D%5D%2C%5B%22theme.setTheme%22%2C%5B%22zendesk%22%5D%5D%5D&hostname=www.pokerbaazi.com&key=4f6pb8W8YHhiEnhqq0mrup2NXyoMIsoq&lang=en-US&"
  }
}
