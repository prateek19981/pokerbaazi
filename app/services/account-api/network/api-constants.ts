// API status
export const API_ERROR = 'error'
export const API_FAIL = 'fail'
export const API_OK = 'ok'
export const API_SUCCESS = 'success'
export const API_UPDATED = 'updated'

export const API_RESPONSE_TYPE = 'json'
export type API_TYPE_OK = 'ok';
// auth token expired code
export const TOKEN_ERROR_CODES = [401000, 401001, 401002, 401003, 401004, 401005, 401006, 401007]

// API name constant
export const API_PATH = {
  ALL_PROMO_CARDS: '/all-promo-cards.json',
  BAAZI_REWARDS_PATH: '/baaziReward.json',
  GAMING_HISTORY_SUMMARY: '/gaming-history-summary.json',
  GET_DASHBOARD_DATA: '/dashboard-data.json',
  GET_POKER_INSURANCE: '/poker-insurance.json',
  GET_TASKS_PATH: '/tasks',
  GET_USER_CREDENTIALS: '/forgot-password-success.json',
  GET_USER_PATH: '/user-details.json',
  MY_REWARDS_PATH: 'myRewards.json',
  USER_BALANCES: '/user-balances.json',
  RETRIEVE_WITHDRAWABLE_BREAKUP: '/user/withdrawable-breakup',
  POST_PAYMENT_DEPOSIT: '/payment-deposit.json',

  // account-api-invokes integration completed
  CASHIER_BALANCES: '/user/cashier/balances',
  CHANGE_DEPOSIT_LIMIT: '/user/responsible-gaming/deposit-limit',
  CHANGE_POKER_BREAK: '/user/responsible-gaming',
  CHANGE_TWO_STEP_VERIFICATION: '/user/change-two-step',
  CHANGE_WITHDRAW_CHECK: '/user/payment/withdraw-check',
  LOGIN: '/user/login',
  RETRIEVE_CHANGE_PASSWORD: '/user/change-password',
  RETRIEVE_DEPOSIT_CODE: '/offer/deposit-code',
  RETRIEVE_DEPOSIT_LIMIT: '/user/responsible-gaming/deposit-limit',
  RETRIEVE_KYC_STATUS: '/user/kyc/status',
  RETRIEVE_POKER_BREAK: '/user/responsible-gaming',
  RETRIEVE_PROFILE: '/user/profile',
  RETRIEVE_STATIC_CONTENT: '/static/block',
  RETRIEVE_TABLE_LIMIT_DATA: '/user/responsible-gaming',
  RETRIEVE_TWO_STEP_VERIFICATION: '/user/two-step-status',
  RETRIEVE_WALLET_TRANSACTION: '/user/wallet/transaction',
  RETRIEVE_LEADERBOARD: '/leaderboard',
  RETRIEVE_LEADERBOARD_USERS: '/leaderboard/users',
  RETRIEVE_REFERRALCODE: '/user/referral/refer',
  RETRIEVE_REFERRALTRANSACTON: '/user/referral/transaction',
  RETRIEVE_REFERRALLIST: '/user/referral/friends-invited',
  REVERT_WALLET_TRANSACTION: '/user/payment/withdraw-revert',
  SEND_OTP: '/user/send-otp',
  VALIDATE_DEPOSIT_AMOUNT: '/user/payment/check',
  USER_EXISTS: '/user/exists',
  USER_REGISTER: '/user/register',
  WITHDRAW_AMOUNT: '/user/payment/withdraw',
  LOCKED_AMOUNT: '/user/locked-amount-breakup',
  TICKET_OFFERS_PATH: '/user/tickets',
  RETRIEVE_PAYMENT_GATEWAY: '/user/payment/gateway',
  RETRIEVE_CHANGE_PASSWORD_STATUS: '/user/password-status',
  RETRIEVE_USER_NOTIFICATIONS: '/user/notification/get',
  RETRIEVE_USER_NOTIFICATIONS_STATUS: '/user/notification/status',
  CLEAR_USER_NOTIFICATIONS: '/user/notification/clear',
  MARK_USER_NOTIFICATIONS_READ: '/user/notification/mark-read',
  RETRIEVE_TABLE_HISTORY: '/user/game/table-history',
  RETRIEVE_HAND_HISTORY: '/user/game/hand-history',
  RETRIEVE_HAND_HISTORY_DETAIL: '/user/game/hand-detail',
  DEPOSIT_PAYMENT: '/user/payment/deposit',
  CLAIM_PRACTICE_CHIPS: '/user/cashier/claim-practice-chips',
  RETRIEVE_PAYMENT_STATUS: '/user/payment/status',
  RETRIEVE_USER_TICKETS: '/user/tickets',
  RETRIEVE_WINNERS: '/tournament/winners',
  RETRIEVE_WINNERS_DETAIL: '/tournament/winner-detail'
}

// Axios config
export const API_CONFIG = {
  baseURL: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',
  headers: {
    common: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  },
}

export const API_ENDPOINTS = {
  // PB_API_ENDPOINT: 'http://newdevapi.alphabetabox.com//v2.0.0',
  PB_API_ENDPOINT: 'https://newqaapi.alphabetabox.com/v2.0.0',
  MOCK_API_ENDPOINT: 'https://vs-pokerbazzi-api-json.s3.ap-south-1.amazonaws.com',
}
