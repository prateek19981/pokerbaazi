import { colors } from '@theme'
import { getDateDiffInMilliseconds } from '@utils'

// constants for different Limit and Offset
export const WALLET_TRANSACTION_CONSTANTS = {
  DEFAULT_OFFSET: 0,
  DEFAULT_LIMIT: 20
}

export const FEE_SAVED_REASON = {
  AIC: 'AIC'
}

const DefaultConfig = {
  INITIATED: {
    backgroundColor: colors.palette.orange,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Initiated',
    dropDownList: []
  },

  PENDING: {
    backgroundColor: colors.palette.orange,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Pending',
    dropDownList: []
  },

  SUCCESS: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Successful',
    dropDownList: []
  },

  APPROVED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Successful',
    dropDownList: []
  },

  CREDITED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Successful',
    dropDownList: []
  },

  DEBITED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Successful',
    dropDownList: []
  },

  FAILED: {
    backgroundColor: colors.palette.redC5,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Failed',
    dropDownList: []
  },

  REJECTED: {
    backgroundColor: colors.palette.redC5,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Failed',
    dropDownList: []
  },

  REVERTED: {
    backgroundColor: colors.palette.redC5,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Reverted',
    dropDownList: []
  },

  IN_PROCESS: {
    backgroundColor: colors.palette.orange,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Inprogress',
    dropDownList: []
  },

  SEMI_APPROVED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: true,
    dropDownLabel: 'View Details',
    statusLabel: 'Partially Approved',
    showAmount: true,
    dropDownList: []
  }
}

export const WithdrawDropdownType = {
  NORMAL: 'NORMAL',
  PENDING: 'PENDING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED'
}

export const TransactionStatus = {
  NORMAL: 'NORMAL',
  PENDING: 'PENDING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  APPROVED: 'APPROVED',
  REVERTED: 'REVERTED',
  REJECTED: 'REJECTED',
  IN_PROCESS: 'IN_PROCESS',
  IN_PROCESS1: 'IN-PROCESS',
  INITIATED: 'INITIATED'
}

const WithdrawalConfig = {
  ...DefaultConfig,

  INITIATED: {
    ...DefaultConfig.INITIATED,
    // statusLabel: 'Processing',
    showDropDown: false,
    showBreakup: true,
    dropDownList: [
      {
        label: 'Withdrawal Type',
        subLabel: '__WITHDRAWAL_TYPE__',
        type: WithdrawDropdownType.PENDING
        // active: true
      },
      {
        label: 'Processing Time',
        subLabel: '12-36 hours',
        type: WithdrawDropdownType.NORMAL
      }
    ]
  },

  IN_PROCESS: {
    ...DefaultConfig.IN_PROCESS,
    // statusLabel: 'Processing',
    showDropDown: false,
    showBreakup: true,
    dropDownList: [
      {
        label: 'Withdrawal Type',
        subLabel: '__WITHDRAWAL_TYPE__',
        type: WithdrawDropdownType.PENDING
        // active: true
      },
      {
        label: 'Processing Time',
        subLabel: '12-36 hours',
        type: WithdrawDropdownType.NORMAL
      }
    ]
  },

  PENDING: {
    ...DefaultConfig.PENDING,
    showDropDown: false,
    showBreakup: true,
    isStatusTouchable: true,
    showRevert: true,
    dropDownList: [
      {
        label: 'Instant Withdraw',
        subLabel: 'Withdrawal has been approved and is under process from bank\'s end',
        type: WithdrawDropdownType.PENDING,
        // active: true,
        transType: 'instant'
      },
      {
        label: 'Normal Withdraw',
        subLabel: 'Estimated resolution time',
        type: WithdrawDropdownType.NORMAL,
        transType: 'normal'
      }
    ]
  },

  SUCCESS: {
    ...DefaultConfig.SUCCESS,
    showBreakup: true
  },

  APPROVED: {
    ...DefaultConfig.APPROVED,
    showBreakup: true
  },

  REJECTED: {
    ...DefaultConfig.REJECTED,
    // statusLabel: 'Failed',
    showDropDown: false,
    dropDownList: [
      {
        label: 'Instant Withdraw',
        subLabel: 'Amount has been refunded to your PokerBaazi wallet',
        // active: true,
        type: WithdrawDropdownType.FAILED,
        transType: 'instant'
      },
      {
        label: 'Amount Reverted',
        subLabel: 'Amount has been refunded to your PokerBaazi wallet',
        type: WithdrawDropdownType.SUCCESS,
        transType: 'normal'
      }
    ]
  },

  FAILED: {
    ...DefaultConfig.FAILED,
    showDropDown: false,
    dropDownList: [
      {
        label: 'Bank Error',
        subLabel: 'Bank server unresponsive',
        // active: true,
        type: WithdrawDropdownType.FAILED
      },
      {
        label: 'Amount Reverted',
        subLabel: 'Amount reverted to your PokerBaazi wallet',
        type: WithdrawDropdownType.SUCCESS
      }
    ]
  }
}

const TourneyWinRefundConfig = {
  ...DefaultConfig,
  SUCCESS: {
    ...DefaultConfig.SUCCESS,
    showDropDown: true,
    dropDownLabel: 'View Details',
    dropDownList: [
      {
        label: 'Multiple Ticket',
        subLabel: 'Multiple ticket refund of __TOURNAMENT__ has been credited to your PokerBaazi wallet',
        active: true,
        transType: 'multiple_refund'
      },
      {
        label: 'Satty Ticket',
        subLabel: 'Satty refund of __TOURNAMENT__ has been credited to your PokerBaazi wallet',
        active: true,
        transType: 'satty_refund'
      },
      {
        label: 'Tournament Cancelled',
        subLabel: 'Refund amount of __TOURNAMENT__ has been credited to your PokerBaazi wallet',
        active: true,
        transType: 'cancel_refund'
      },
      {
        label: 'Tournament Win',
        subLabel: 'Congratulations! You have cashed __TOURNAMENT__',
        active: true,
        transType: 'win'
      },
      {
        label: 'Tournament Bounty Win',
        subLabel: 'Congratulations! You have won Bounty in __TOURNAMENT__',
        active: true,
        transType: 'bounty_win'
      },
      {
        label: 'Unused Ticket Refund',
        subLabel: 'Refund amount of __TOURNAMENT__ has been credited to your PokerBaazi wallet',
        active: true,
        transType: 'unused_refund'
      },
      {
        label: 'Buy In',
        subLabel: 'Tournament name __TOURNAMENT__',
        active: true,
        transType: 'buy_in'
      },
      {
        label: 'Bubble Refund',
        subLabel: 'Tournament name __TOURNAMENT__',
        active: true,
        transType: 'bubble_refund'
      },
      {
        label: 'Re-buy/Re-entry',
        subLabel: 'Tournament name __TOURNAMENT__',
        active: true,
        transType: 'rebuy_in'
      },
      {
        label: 'Buy In Fee',
        subLabel: 'Tournament name __TOURNAMENT__',
        active: true,
        transType: 'buy_in_fee'
      },
      {
        label: 'Re Buy Fee',
        subLabel: 'Tournament name __TOURNAMENT__',
        active: true,
        transType: 'rebuy_fee'
      },
      {
        label: 'Bounty',
        subLabel: 'Tournament name __TOURNAMENT__',
        active: true,
        transType: 'bounty'
      },
      {
        label: 'Bounty Fee',
        subLabel: 'Tournament name __TOURNAMENT__',
        active: true,
        transType: 'bounty_fee'
      }
    ]
  }
}

export enum TOURNAMENT_SUB_TYPES {
  WIN = 'win',
  MULTIPLE_REFUND = 'multiple_refund',
  SATTY_REFUND = 'satty_refund',
  CANCEL_REFUND = 'cancel_refund',
  BOUNTY_WIN = 'bounty_win',
  UNUSED_REFUND = 'unused_refund',
  BUY_IN = 'buy_in',
  REBUY_IN = 'rebuy_in',
  BUY_IN_FEE = 'buy_in_fee',
  REBUY_FEE = 'rebuy_fee',
  BOUNTY = 'bounty',
  BOUNTY_FEE = 'bounty_fee',
  BUBBLE_REFUND = 'bubble_refund'
}

export const TOURNAMENT_BUY_IN_KEYS = ['buy_in', 'buy_in_fee', 'rebuy_in', 'rebuy_fee', 'bounty', 'bounty_fee']

export enum BONUS_REWARD_SUB_TYPES {
  DEPOSIT = 'deposit',
  MISSION = 'mission',
  PERSONAL = 'personal',
  VOUCHER = 'voucher',
  TOURNAMENT = 'tournament',
  AIC_RAKEBACK = 'aic_rakeback',
  SPLASH_PAYOUT= 'splash_payout'
}

const BonusConfig = {
  ...DefaultConfig,
  SUCCESS: {
    ...DefaultConfig.SUCCESS,
    showDropDown: true,
    dropDownLabel: 'View Details',
    dropDownList: [
      {
        label: 'Deposit',
        subLabel: 'Promo Code __BOUNS_SOURCE__',
        active: true,
        transType: 'deposit'
      },
      {
        label: 'Mission',
        subLabel: 'Mission name __BOUNS_SOURCE__',
        active: true,
        transType: 'mission'
      },
      {
        label: 'Missions & Rewards',
        subLabel: 'Target name __BOUNS_SOURCE__',
        active: true,
        transType: 'personal'
      },
      {
        label: 'Voucher',
        subLabel: 'Bonus Voucher',
        active: true,
        transType: 'voucher'
      },
      {
        label: 'Tournament Win',
        subLabel: 'Congratulations! You have cashed __TOURNAMENT__',
        active: true,
        transType: 'tournament'
      }
    ]
  }
}

const RewardConfig = {
  ...DefaultConfig,
  SUCCESS: {
    ...DefaultConfig.SUCCESS,
    showDropDown: true,
    dropDownLabel: 'View Details',
    dropDownList: [
      {
        label: 'Mission',
        subLabel: 'Mission name __BOUNS_SOURCE__',
        active: true,
        transType: 'mission'
      },
      {
        label: 'Missions & Rewards',
        subLabel: 'Target name __BOUNS_SOURCE__',
        active: true,
        transType: 'personal'
      },
      {
        label: 'Voucher',
        subLabel: 'Bonus Voucher',
        active: true,
        transType: 'voucher'
      }
    ]
  }
}

const CashBackConfig = {
  ...DefaultConfig,
  SUCCESS: {
    ...DefaultConfig.SUCCESS,
    showDropDown: false,
    dropDownLabel: 'View Details',
    showCashBreakup: true
  }
}

const LeaderboardConfig = {
  ...DefaultConfig,
  CREDITED: {
    ...DefaultConfig.SUCCESS,
    showDropDown: false,
    dropDownList: [
      {
        label: 'Winnings',
        subLabel: 'Your Leaderboard Prize has been added to your Winnings in the form of Real Cash',
        active: true,
        transType: 'rcc'
      },
      {
        label: 'Promo Balance',
        subLabel: 'Your Leaderboard Prize has been added to your Promo Balance',
        active: true,
        transType: 'rcb'
      },
      {
        label: 'Reward',
        subLabel: 'Your Leaderboard Prize has been added to your Reward',
        active: true,
        transType: 'commission'
      }
    ]
  }
}

export enum TransactionType {
  ALL = 'All',
  DEPOSIT = 'deposit',
  WITHDRAWALS = 'withdraw',
  REWARDS = 'reward',
  COMMISSION = 'comission',
  RCC = 'RCC',
  TDS = 'tds',
  BONUS = 'bonus',
  FANTASY_CRICKET = 'fantasy',
  TOURNEY_WIN_REFUND = 'tournament',
  CASHBACK = 'cashback',
  LEADERBOARD = 'leaderboard',
  GAMEPLAY = 'game_play',
  PERSONALISED_TARGET = 'personal',
  AIC = 'aic'
}
export enum TransactionSubType {
  DEPOSIT = 'Deposit',
  ADJUSTMENT = 'Adjustment',
  WINNINGS = 'Winnings',
  WITHDRAW = 'Withdraw',
  WITHDRAW_FEE_REFUND = 'Withdraw_Fee_Refund',
  OFC = 'ofc'
}
export const TransactionsConfig = {
  [TransactionType.ALL]: {
    title: 'All',
    // requestType: 'real',
    requestType: 'all_txn',
    requestSubType: 'all',
    amountType: '+',
    ...DefaultConfig
  },
  [TransactionType.DEPOSIT]: {
    title: 'Deposits',
    // requestType: 'real',
    requestType: 'deposit',
    requestSubType: 'purchase',
    amountType: '+',
    ...DefaultConfig
  },
  [TransactionType.WITHDRAWALS]: {
    title: 'Withdrawals',
    // requestType: 'real',
    requestType: 'withdraw',
    requestSubType: 'withdrawals',
    amountType: '-',
    ...WithdrawalConfig
  },
  [TransactionType.REWARDS]: {
    title: 'Rewards',
    requestType: 'reward',
    requestSubType: 'all',
    amountType: '+',
    ...RewardConfig
  },
  [TransactionType.COMMISSION]: {
    title: 'Rewards',
    requestType: 'commission',
    requestSubType: 'all',
    amountType: '+',
    ...DefaultConfig
  },
  [TransactionType.RCC]: {
    title: 'RCC',
    requestType: 'personalised_target',
    requestSubType: 'rcc',
    amountType: '+',
    ...DefaultConfig
  },
  [TransactionType.TDS]: {
    title: 'TDS',
    requestType: 'tds',
    requestSubType: 'all',
    amountType: '+',
    ...DefaultConfig
  },
  [TransactionType.BONUS]: {
    title: 'Bonus',
    requestType: 'bonus',
    requestSubType: 'all',
    amountType: '+',
    ...BonusConfig
  },
  [TransactionType.FANTASY_CRICKET]: {
    title: 'Fantasy Cricket',
    requestType: 'fantasy',
    requestSubType: 'all',
    amountType: '+',
    ...DefaultConfig
  },
  [TransactionType.TOURNEY_WIN_REFUND]: {
    title: 'Tournament Figures',
    requestType: 'tournament',
    requestSubType: 'all',
    amountType: '+',
    ...TourneyWinRefundConfig
  },
  [TransactionType.CASHBACK]: {
    title: 'Cashback',
    requestType: 'cashback',
    requestSubType: 'all',
    amountType: '+',
    ...CashBackConfig
  },
  [TransactionType.LEADERBOARD]: {
    title: 'Leaderboards',
    requestType: 'leaderboard',
    requestSubType: 'all',
    amountType: '+',
    ...LeaderboardConfig
  },
  [TransactionType.GAMEPLAY]: {
    title: 'Cash Games',
    requestType: 'game_play',
    requestSubType: 'all',
    amountType: '+',
    ...DefaultConfig
  },
  [TransactionType.PERSONALISED_TARGET]: {
    title: 'Missions & Rewards',
    requestType: 'personal',
    requestSubType: 'all',
    amountType: '+',
    ...DefaultConfig
  },
  [TransactionType.AIC]: {
    title: 'AIC',
    // requestType: 'real',
    requestType: 'aic',
    // requestSubType: 'membership',
    amountType: '-',
    ...DefaultConfig
  }
}

export const getTransactionStatusConfig = (type: TransactionType, status: string, transType: string) => {
  if (status) {
    // To convert the type and status in upper case and replace spaces and hyphens(-) to underscore(_)
    status = status.trim().toUpperCase().replaceAll(/[ -]/g, '_')
    const config = TransactionsConfig[type]?.[status] || {}
    if (config && transType) {
      return {
        ...config,
        dropDownList: config.dropDownList?.filter((item) => item.transType === transType) || []
      }
    }
    return config
  }

  return {}
}

export const getTransactionDetailIconType = (status) => {
  switch (status) {
    case 'INITIATED':
    case 'PENDING':
    case 'IN_PROCESS':
    case 'IN-PROCESS':
      return TransactionStatus.PENDING
    case 'SUCCESS':
    case 'APPROVED':
    case 'CREDITED':
    case 'DEBITED':
    case 'SEMI_APPROVED':
      return TransactionStatus.SUCCESS
    case 'FAILED':
    case 'REJECTED':
      return TransactionStatus.FAILED
    case 'REVERTED':
      return TransactionStatus.REVERTED
    default:
      return null
  }
}

export const CASHIER_TRANSACTIONS_FILTERS = [
  { title: TransactionsConfig[TransactionType.ALL].title, key: TransactionType.ALL, enabled: true, order: 1, width: 39 },
  { title: TransactionsConfig[TransactionType.DEPOSIT].title, key: TransactionType.DEPOSIT, enabled: true, order: 2, width: 72 },
  { title: TransactionsConfig[TransactionType.WITHDRAWALS].title, key: TransactionType.WITHDRAWALS, enabled: true, order: 3, width: 92 },
  { title: TransactionsConfig[TransactionType.GAMEPLAY].title, key: TransactionType.GAMEPLAY, enabled: true, order: 4, width: 78 },
  { title: TransactionsConfig[TransactionType.BONUS].title, key: TransactionType.BONUS, enabled: true, order: 5, width: 58 },
  { title: TransactionsConfig[TransactionType.CASHBACK].title, key: TransactionType.CASHBACK, enabled: true, order: 6, width: 76 },
  // { title: TransactionsConfig[TransactionType.TDS].title, key: TransactionType.TDS, enabled: true, order: 6 },
  { title: TransactionsConfig[TransactionType.LEADERBOARD].title, key: TransactionType.LEADERBOARD, enabled: true, order: 7, width: 94 },
  { title: TransactionsConfig[TransactionType.REWARDS].title, key: TransactionType.REWARDS, enabled: true, order: 8, width: 71 },
  {
    title: TransactionsConfig[TransactionType.TOURNEY_WIN_REFUND].title,
    key: TransactionType.TOURNEY_WIN_REFUND,
    enabled: true,
    order: 9,
    width: 130
  },
  {
    title: TransactionsConfig[TransactionType.PERSONALISED_TARGET].title,
    key: TransactionType.PERSONALISED_TARGET,
    enabled: true,
    order: 11,
    width: 131
  }
]

export const isTransactionFailed = (status) => status === TransactionStatus.FAILED || status === TransactionStatus.REJECTED

export const isTransactionSuccess = (status) => status === TransactionStatus.SUCCESS || status === TransactionStatus.APPROVED

export const isTransactionInProgress = (status) => (
  status === TransactionStatus.IN_PROCESS ||
    status === TransactionStatus.IN_PROCESS1 ||
    status === TransactionStatus.PENDING ||
    status === TransactionStatus.INITIATED
)
export const isTdsDeducted = (statusLower) => {
  const status = (statusLower || '').toUpperCase()
  return (
    status === TransactionStatus.IN_PROCESS ||
    status === TransactionStatus.IN_PROCESS1 ||
    status === TransactionStatus.APPROVED ||
    status === TransactionStatus.SUCCESS
  )
}
export const isTatBreached = (processingDate) => {
  const inputDate = new Date(processingDate)
  const currentDate = new Date()
  const differenceInMilliseconds = currentDate.getTime() - inputDate.getTime()
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24)
  return differenceInDays > 3
}
export const isInstantWithdrawDelayed = (date) => {
  const feeRefundDate = new Date(date)
  const currentDate = new Date()
  return feeRefundDate.getTime() < currentDate.getTime()
}
export const TRANSACTIONS_FILTER_TYPE = {
  SORT: 'SORT',
  CATEGORY: 'CATEGORY',
  DURATION: 'DURATION'
}

export const TRANSACTIONS_FILTERS = {
  [TRANSACTIONS_FILTER_TYPE.SORT]: {
    key: TRANSACTIONS_FILTER_TYPE.SORT,
    label: 'Sort',
    filters: [
      {
        key: 'dateDesc',
        title: 'Latest to Oldest',
        orderColumn: 'date',
        orderType: 'desc'
      },
      {
        key: 'amountDesc',
        title: 'Max to Min Amount',
        orderColumn: 'amount',
        orderType: 'desc'
      },
      {
        key: 'amountAsc',
        title: 'Min to Max Amount',
        orderColumn: 'amount',
        orderType: 'asc'
      }
    ]
  },
  [TRANSACTIONS_FILTER_TYPE.CATEGORY]: {
    key: TRANSACTIONS_FILTER_TYPE.CATEGORY,
    label: 'Category',
    filters: CASHIER_TRANSACTIONS_FILTERS
  },
  [TRANSACTIONS_FILTER_TYPE.DURATION]: {
    key: TRANSACTIONS_FILTER_TYPE.DURATION,
    label: 'Duration',
    filters: [
      {
        key: 'allTime',
        title: 'All Time',
        getDates: () => ({})
      },
      {
        key: 'today',
        title: 'Today',
        getDates: () => {
          const fromDate = new Date()
          const toDate = new Date(fromDate)
          fromDate.setHours(0, 0, 0)
          toDate.setHours(23, 59, 59)
          return { fromDate, toDate }
        }
      },
      {
        key: 'yesterday',
        title: 'Yesterday',
        getDates: () => {
          const today = new Date()
          const yesterdayStart = new Date(today)
          yesterdayStart.setDate(today.getDate() - 1)
          const yesterdayEnd = new Date(yesterdayStart)
          yesterdayStart.setHours(0, 0, 0)
          yesterdayEnd.setHours(23, 59, 59)

          return { fromDate: yesterdayStart, toDate: yesterdayEnd }
        }
      },
      {
        key: 'lastWeek',
        title: 'Last Week',
        getDates: () => {
          const today = new Date()
          const lastWeekStart = new Date(today)
          lastWeekStart.setDate(today.getDate() - today.getDay() - 6)

          const lastWeekEnd = new Date(today)
          lastWeekEnd.setDate(today.getDate() - today.getDay())

          lastWeekStart.setHours(0, 0, 0)
          lastWeekEnd.setHours(23, 59, 59)

          return {
            fromDate: lastWeekStart,
            toDate: lastWeekEnd
          }
        }
      },
      {
        key: 'lastMonth',
        title: 'Last Month',
        getDates: () => {
          const today = new Date()
          // Set the current date to the first day of the current month
          const firstDayOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1)

          // Set the current date to the last day of the previous month
          const lastDayOfLastMonth = new Date(firstDayOfCurrentMonth)
          lastDayOfLastMonth.setDate(firstDayOfCurrentMonth.getDate() - 1)
          // Set the current date to the first day of the previous month
          const firstDayOfLastMonth = new Date(lastDayOfLastMonth)
          firstDayOfLastMonth.setDate(1)

          firstDayOfLastMonth.setHours(0, 0, 0)
          lastDayOfLastMonth.setHours(23, 59, 59)

          return {
            fromDate: firstDayOfLastMonth,
            toDate: lastDayOfLastMonth
          }
        }
      },
      {
        key: 'last6Months',
        title: 'Last 6 Months',
        getDates: () => {
          const today = new Date()
          const firstDayOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1)

          // Calculate the first day of the month 6 months ago
          const firstDayOfLastSixMonths = new Date(firstDayOfCurrentMonth)
          firstDayOfLastSixMonths.setMonth(firstDayOfLastSixMonths.getMonth() - 6)

          // Calculate the last day of the month 6 months ago
          const lastDayOfLastSixMonths = new Date(firstDayOfCurrentMonth)
          lastDayOfLastSixMonths.setDate(0)

          firstDayOfLastSixMonths.setHours(0, 0, 0)
          lastDayOfLastSixMonths.setHours(23, 59, 59)

          return {
            fromDate: firstDayOfLastSixMonths,
            toDate: lastDayOfLastSixMonths
          }
        }
      },
      {
        key: 'customDate',
        title: 'Custom Date',
        getDates: () => ({})
      }
    ]
  }
}

export const TRANSACTIONS_FILTERS_DEFAULT_STATE = {
  [TRANSACTIONS_FILTER_TYPE.SORT]: 'dateDesc',
  [TRANSACTIONS_FILTER_TYPE.DURATION]: 'allTime',
  [TRANSACTIONS_FILTER_TYPE.CATEGORY]: TransactionType.ALL
}

export const WITHDRAW_MESSAGES = {
  instant: {
    noFee: 'Please wait, we will update the final status of your withdrawal within 10 minutes.',
    noFeeAfter10min: 'Amount should get credited to your bank account within 3 banking days.',
    noFeeAfter10minDetail: 'Apologies for the delay! The withdrawal amount should get credited to your bank account within 3 banking days.',
    fee: 'If money doesn\'t get credited to your account in 10 min, we\'ll refund the fee to your PB wallet.',
    feeRefunded: 'Instant withdrawal fee refunded to your PB wallet.',
    feeRefundedDetail:
      'Instant withdrawal fee refunded to your PB wallet as transaction took longer than 10 min. The instant withdrawal amount should get credited to your bank account within 3 banking days.',
    tatBreached: 'Instant withdrawal pending from your bank\'s end.',
    fraudProcessing: 'Your instant withdrawal is under internal verification.',
    fraudProcessingDetail: 'Your instant withdrawal is under internal verification and should be processed by hh_mm_A_DD_MMM_YY.',
    failed: 'Withdrawal declined and amount refunded to PB Wallet.',
    failedDetail:
      'Your withdrawal was declined and amount has been refunded to your PB Wallet. Please try placing another withdrawal or Report Issue below.',
    tatBreachedDetail:
      'Instant withdrawal pending from your bank\'s end. Please contact us at playerrelations@pokerbaazi.com with your updated bank statement till date.'
  },
  standard: {
    placed: 'Standard withdrawal will be processed by hh_mm_A_DD_MMM_YY.',
    initiated: 'Your standard withdrawal has been approved by us.',
    initiatedDetail:
      'Your standard withdrawal has been approved by us. The amount should get credited to your bank account within 3 banking days.',
    initiatedTatBreached: 'Standard withdrawal pending from your bank\'s end.',
    initiatedTatBreachedDetail:
      'Standard withdrawal pending from your bank\'s end. Please contact us at playerrelations@pokerbaazi.com with your updated bank statement till date.',
    placedTatBreached: 'Your standard withdrawal has been initiated.',
    placedTatBreachedDetail:
      'Your standard withdrawal has been initiated. The amount should get credited to your bank account within 3 banking days.',
    reversedFromBank: 'Amount has been refunded to your PB Wallet.',
    reversedFromBankDetail:
      'Transaction declined due to some technical issue from your bank server\'s end. Amount has been refunded to your PB wallet. Please try placing another withdrawal.',
    rejected: 'Withdrawal declined and amount refunded to PB Wallet.',
    rejectedDetail:
      'Your withdrawal was declined and amount has been refunded to your PB Wallet. Please try placing another withdrawal or Report Issue below.',
    desc: 'Processed by the end of next calendar day',
    fraudProcessing: 'Your standard withdrawal is under internal verification.',
    fraudProcessingDetail: 'Your standard withdrawal is under internal verification and should be processed by hh_mm_A_DD_MMM_YY.'
  }
}

export const DEPOSIT_FETCH_TIMEOUT = 10 * 60 * 1000

export const WITHDRAW_FETCH_TIMEOUT = 30 * 60 * 1000

export const shouldFetchTransactionStatus = (transaction) => {
  const { status, date, txnType, withdrawType, feeRefundTime, feeDeducted } = transaction
  if (
    !isTransactionInProgress(status) ||
    !(txnType === TransactionType.DEPOSIT || (txnType === TransactionType.WITHDRAWALS && withdrawType === 'instant' && feeDeducted > 0))
  ) {
    return false
  }
  const timeout =
    txnType === TransactionType.DEPOSIT
      ? DEPOSIT_FETCH_TIMEOUT
      : feeRefundTime
        ? getDateDiffInMilliseconds(date, feeRefundTime)
        : WITHDRAW_FETCH_TIMEOUT
  return getDateDiffInMilliseconds(date, Date.now()) < timeout
}

export const DYNAMIC_CATEGORIES = [
  TransactionType.BONUS,
  TransactionType.CASHBACK,
  TransactionType.PERSONALISED_TARGET,
  TransactionType.REWARDS
]
