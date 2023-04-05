// API status
export const API_ERROR = 'error'
export const API_OK = 'ok'
export const API_SUCCESS = 'success'

export const API_RESPONSE_TYPE = 'json'
export type API_TYPE_OK = 'ok';
// auth token expired code

// API name constant
export const API_PATH = {
  /* Uses mock api endpoint */
  ALL_PROMO_CARDS: '/all-promo-cards.json',
  BAAZI_REWARDS_PATH: '/baaziReward.json',
  GAMING_HISTORY_SUMMARY: '/gaming-history-summary.json',
  GET_DASHBOARD_DATA: '/dashboard-data.json',
  GET_POKER_INSURANCE: '/poker-insurance.json',
  GET_TASKS_PATH: '/tasks',
  GET_USER_CREDENTIALS: '/forgot-password-success.json',
  GET_USER_PATH: '/user-details.json',
  MY_REWARDS_PATH: 'myRewards.json',
  MY_REWARDS_STORE_PRODUCTS: '/store/products',
  MY_REWARDS_STORE_CATEGORIES: '/store/categories',
  MY_REWARDS_STORE_STATES: '/state',
  MY_REWARDS_STORE_ADDRESS_LIST: '/address/list',
  MY_REWARDS_STORE_ADDRESS_UPDATE: '/address/update',
  MY_REWARDS_STORE_ADDRESS_DELETE: '/address/delete',
  MY_REWARDS_STORE_ADDRESS_ADD: '/address/add',
  MY_REWARDS_STORE_CLAIM: '/store/claim',
  MY_REWARDS_HISTORY_TRANSACTIONS: '/store/transactions',
  MY_REWARDS_HISTORY_CATEGORIES: '/store/transaction-types',
  USER_BALANCES: '/user-balances.json',
  POST_PAYMENT_DEPOSIT: '/payment-deposit.json',
  MY_REWARDS_STATUS_BENEFITS: '/status/benefits',
  MY_REWARDS_EXCLUSIVE_PRODUCTS: '/status/exclusive',
  MY_REWARDS_ACTIVATE_POWERUPS: '/status/power-up',

  /* Uses msc api endpoint */
  CASHIER_BALANCES: '/user/cashier/balances',
  CHANGE_DEPOSIT_LIMIT: '/v2/user/responsible-gaming/deposit-limit',
  POST_DECLARATION_FORM: '/user/responsible-gaming/upload',
  CHANGE_POKER_BREAK: '/v2/user/responsible-gaming',
  CHANGE_TWO_STEP_VERIFICATION: '/user/change-two-step',
  LOGIN: '/user/login',
  RETRIEVE_DEPOSIT_CODE: '/offer/deposit-code',
  RETRIEVE_DEPOSIT_LIMIT: '/v2/user/responsible-gaming/deposit-limit',
  RETRIEVE_KYC_STATUS: '/user/kyc/status',
  RETRIEVE_KYC_URL: '/user/kyc/init',
  RETRIEVE_POKER_BREAK: '/v2/user/responsible-gaming',
  RETRIEVE_PROFILE: '/user/profile',
  UPDATE_ACCOUNT_DETAILS: '/user/kyc/verify-bank-acc',
  UPDATE_DOC_DETAILS: '/user/kyc/verify-doc',
  RETRIEVE_FILE_UPLOAD_URLS: '/user/kyc/upload',
  USER_VERIFY_EMAIL: '/user/kyc/verify-email',
  RETRIEVE_STATIC_CONTENT: '/static/block',
  RETRIEVE_TABLE_LIMIT_DATA: '/v2/user/responsible-gaming',
  RETRIEVE_TWO_STEP_VERIFICATION: '/user/two-step-status',
  RETRIEVE_WALLET_TRANSACTION: '/user/wallet/transaction',
  RETRIEVE_WITHDRAWABLE_BREAKUP: '/user/withdrawable-breakup',
  RETRIEVE_LEADERBOARD: '/leaderboard',
  RETRIEVE_LEADERBOARD_V2: '/v2/leaderboard',
  RETRIEVE_LEADERBOARD_HISTORY_V2: 'v2/leaderboard/history',
  RETRIEVE_LEADERBOARD_USERS: '/leaderboard/users',
  RETRIEVE_LEADERBOARD_USERS_V2: '/v2/leaderboard/users',
  RETRIEVE_LEADERBOARD_FOR_TABLE_V2: '/v2/leaderboard/active-game-table-lb',
  GET_USER_LEADERBOARD_EARNINGS: '/v3/leaderboard/user/earnings',
  GET_LEADERBOARD_WINNING_LEDGER: '/v2/leaderboard/user/winning-ledger',
  RETRIEVE_REFERRALCODE: '/user/referral/refer',
  RETRIEVE_REFERRALCODE_V2: '/v2/user/referral/refer',
  RETRIEVE_REFERRALTRANSACTON: '/user/referral/transaction',
  RETRIEVE_REFERRALTRANSACTON_V2: '/v2/user/referral/transaction',
  RETRIEVE_REFERRALLIST: '/user/referral/friends-invited',
  RETRIEVE_REFERRALLIST_V2: '/v2/user/referral/friends-invited',
  SEND_OTP: '/user/send-otp',
  USER_EXISTS: '/user/exists',
  USER_REGISTER: '/user/register',
  LOCKED_AMOUNT: '/user/locked-amount-breakup',
  TICKET_OFFERS_PATH: '/user/tickets',
  RETRIEVE_CHANGE_PASSWORD_STATUS: '/user/password-status',
  RETRIEVE_USER_NOTIFICATIONS: '/user/notification/get',
  RETRIEVE_USER_NOTIFICATIONS_STATUS: '/user/notification/status',
  RETRIEVE_APP_BANNER: `/v2/user/banner`,
  CLEAR_USER_NOTIFICATIONS: '/user/notification/clear',
  MARK_USER_NOTIFICATIONS_READ: '/user/notification/mark-read',
  RETRIEVE_TABLE_HISTORY: '/user/game/table-history',
  RETRIEVE_HAND_HISTORY: '/user/game/hand-history',
  RETRIEVE_HAND_HISTORY_DETAIL: '/user/game/hand-detail',
  CLAIM_PRACTICE_CHIPS: '/user/cashier/claim-practice-chips',
  PENDING_BONUS: '/user/cashier/pending-bonus',
  RETRIEVE_USER_TICKETS: '/user/tickets',
  RETRIEVE_WINNERS: '/tournament/winners',
  OFFLINE_IS_REBUY_ALLOWED: '/user/is-rebuy-allowed',
  RETRIEVE_WINNERS_DETAIL: '/v2/tournament/winner-detail',
  RETRIEVE_COINS_SUMMARY: '/user/coin',
  GET_COIN_SUMMARY_BB_LIST: 'user/coin/filters',
  RETRIEVE_TDS_CERTIFICATE: '/user/tds-certificate',
  RETRIEVE_AMOUNT_SUGGESTION: '/user/payment/deposit-amount-suggestion',
  REDEEM_GIFT_CARD: '/user/voucher/redeem',
  FANTASY_GAME_LOGIN: '/user/bb-pb-auth',
  USER_SIGNIN_CREDS: '/oauth/user/signin/creds',
  USER_SEND_OTP_PROTECTED: '/oauth/user/send-otp-protected',
  USER_SEND_OTP: '/oauth/user/send-otp',
  ACTIVATE_SEND_OTP: '/oauth/activate/send_otp',
  ACTIVATE_INIT: '/oauth/activate/init',
  UPDATE_LEGACY_USER: '/oauth/activate/update',
  CHANGE_PASSWORD: '/oauth/activate/change-password',
  UPDATE_PASSWORD: '/oauth/activate/update_pass',
  FORGET_PASSWORD: '/oauth/activate/forget-password',
  USER_SIGNIN_OTP: '/oauth/user/signin/otp',
  USER_SIGNUP_OTP: '/oauth/user/signup/otp',
  UPDATE_FIREBASE_DEVICE_TOKEN: '/oauth/activate/update-device-token',
  RETRIEVE_STATES_LIST: '/state',
  DELETE_DEBIT_CARD: '/user/payment/credential',
  FTD_BONUS_OVERVIEW: 'user/locked-bonus/overview',
  FTD_BONUS_LEDGER: '/user/locked-bonus/ledger',
  USER_SIGNIN_TRUECALLER: '/oauth/user/signin/truecaller',
  IS_USERNAME_AVAILABLE: '/user/is-username-available',
  POST_SIGNUP_BONUS_CODE: '/user/post-signup-bonus',
  USER_DISPLAY_SEGMENTS: '/user/display/segments',
  ACTIVE_LEADERBOARDS: '/v2/leaderboard/user/active-lobby-lb',

  /* Uses game api endpoint */
  GET_LOGIN_TOKEN: '/gameAuth/game-login',
  LOCATION_CHECK: '/lc/check-loc',
  GAME_LOGOUT: '/logout',

  /* Uses txn api endpoint */
  VALIDATE_DEPOSIT_AMOUNT: '/user/payment/check',
  WITHDRAW_AMOUNT: '/user/payment/withdraw',
  RETRIEVE_WITHDRAW_LIMITS: '/user/payment/withdraw-limits',
  REVERT_WALLET_TRANSACTION: '/user/payment/withdraw-revert',
  RETRIEVE_PAYMENT_GATEWAY: '/user/payment/gateway',
  DEPOSIT_PAYMENT: '/user/payment/deposit',
  CHANGE_WITHDRAW_CHECK: '/user/payment/withdraw-check',
  RETRIEVE_PAYMENT_STATUS: '/user/payment/status',
  INITIATE_KYC: '/user/kyc/invoid-init',
  USER_PROFILE: '/v2/user/profile',

  /* Poker school api endpoint */
  RETRIEVE_QUIZ: '/freequizzes',
  RETRIEVE_CHAPTER_QUIZ: '/chapters/quizzes',
  RETRIEVE_FREE_QUIZ: '/freequiz',
  SCHOOL_COURSES_CHAPTERS_DETAILS: '/courses/chapters',
  SCHOOL_COURSE_DETAILS: '/coursedetails',
  RETRIEVE_SCHOOL_DATA: '/userprogress',
  POST_SCHOOL_DATA: '/postuserprogress',
  SCHOOL_COURSES_LIST: '/courses',
  SCHOOL_CHAPTER_DETAILS: '/chapters',
  SCHOOL_HOME_SCREEN: '/homepage',
  SCHOOL_FREE_LESSONS: '/freevideos',
  SCHOOL_FEEDS_DETAILS: '/feeds',
  RETRIEVE_VIDEO_RATING: '/getuserfeedback',
  POST_VIDEO_RATING: '/postuserfeedback',
  RETRIEVE_LAST_SEEN_COURSE_COMPONENT: '/getlastseen',
  POST_LAST_SEEN_COURSE_COMPONENT: '/postlastseen',

  POKER_GAME_LISTING: '/lobby-list',
  POKER_GAME_JOINED_ROOMS: '/user-joined-rooms',
  SCHOOL_BADGE_HEADER: '/badgeheader',
  SCHOOL_EARNED_BADGE: '/badgedetail',
  SCHOOL_WELCOME_BADGE: '/welcomebadge',
  POKER_ALL_IN_FOLD_LISTING: '/all-in-fold-lobby-list',

  POKER_NEW_SERVER_LOBBY_LISTING: '/get-lobby-list',
  POKER_NEW_SERVER_TABLE_LISTING: '/get-table-list',
  POKER_NEW_SERVER_CASH_GAMES: '/get-cash-lobby-list',
  POKER_NEW_SERVER_CASH_TABLE_LISTING: '/get-cash-table-list',

  // Personalised targets endpoints
  RETRIEVE_USER_RECENT_CLAIMS: '/user/target/claim',
  RETRIEVE_USER_CLAIMED_DETAILS: '/user/target/coin-details',
  GET_USER_TARGET_SUMMARY: '/user/target',
  RETRIEVE_TARGET_DETAILS: '/user/target/details',
  TARGET_SEEN: '/user/target/seen',
  RETRIEVE_USER_EXPIRED_TARGETS: '/user/target/expired',
  CLAIM_TARGET_MILESTONE: '/user/target/claim',

  POKER_SHUFFLE: '/user/year-end-review',

  APP_ASSETS_CONFIG: '/app-assets-config.json'
}

// Axios config
export const API_DEFAULT_TIME_OUT = 10000
export const API_TIMEOUT = 10000
export const AUTH_API_TIMEOUT = 15000
export const KYC_INIT_API_TIMEOUT = 30000
export const LOCATION_CHECK_API_TIMEOUT = 20000

export const API_CONFIG = {
  timeout: API_DEFAULT_TIME_OUT,
  headers: {
    'Authorization': '',
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
}

export const MAX_RETRY = 2
// This time is in ms and decides how many ms before expiration token should be refreshed
// Keeping 59 minutes instead of 60 to handle few edge cases where token might expire just before reaching the server
export const REFRESH_TOKEN_TIME = 59 * 1000

export const RETRY_APIS = [
  // API_PATH.GET_LOGIN_TOKEN,
]
