import { colors } from '@theme'

// constants for different Limit and Offset
export const WALLET_TRANSACTION_CONSTANTS = {
  DEFAULT_OFFSET: 0,
  DEFAULT_LIMIT: 20,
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
    statusLabel: 'Success',
    dropDownList: []
  },

  APPROVED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Approved',
    dropDownList: []
  },

  CREDITED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Credited',
    dropDownList: []
  },

  DEBITED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    dropDownLabel: 'View Details',
    statusLabel: 'Debited',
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
    statusLabel: 'Rejected',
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
    statusLabel: 'In-Process',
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
  APPROVED: 'APPROVED'
}

const WithdrawalConfig = {

  ...DefaultConfig,

  INITIATED: {
    ...DefaultConfig.INITIATED,
    statusLabel: 'Processing',
    showDropDown: true,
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
    statusLabel: 'Processing',
    showDropDown: true,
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
    showDropDown: true,
    showBreakup: true,
    isStatusTouchable: true,
    showRevert: true,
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

  SUCCESS: {
    ...DefaultConfig.SUCCESS,
    showBreakup: true,
  },

  APPROVED: {
    ...DefaultConfig.APPROVED,
    showBreakup: true,
  },

  REJECTED: {
    ...DefaultConfig.REJECTED,
    statusLabel: 'Failed',
    showDropDown: true,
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
  },

  FAILED: {
    ...DefaultConfig.FAILED,
    showDropDown: true,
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
  },
}

const TourneyWinRefundConfig = {
  ...DefaultConfig,
  SUCCESS: {
    ...DefaultConfig.SUCCESS,
    showDropDown: true,
    dropDownLabel: 'View Details',
    dropDownList: [
      {
        label: 'Satty Ticket',
        subLabel: 'Refund for multiple tickets to __TOURNAMENT__ received through __SOURCE__ ',
        active: true,
        transType: 'satty_refund'
      },
      {
        label: 'Tournament Cancelled',
        subLabel: 'Your ticket to __TOURNAMENT__ through __SOURCE__ was cancelled. ',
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
        label: 'Unused Ticket Refund',
        subLabel: 'Refund for an unused ticket to __TOURNAMENT__ received through __SOURCE__',
        active: true,
        transType: 'unused_refund'
      }
    ]
  }
}

const CashBackConfig = {
  ...DefaultConfig,
  SUCCESS: {
    ...DefaultConfig.SUCCESS,
    showDropDown: true,
    dropDownLabel: 'View Details',
    showCashBreakup: true
  }
}

const LeaderboardConfig = {
  ...DefaultConfig,
  CREDITED: {
    ...DefaultConfig.SUCCESS,
    showDropDown: true,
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
        label: 'Commission Balance',
        subLabel: 'Your Leaderboard Prize has been added to your Commission Balance',
        active: true,
        transType: 'commission'
      },
    ]
  },

}

export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWALS = 'WITHDRAWALS',
  REWARDS = 'REWARDS',
  COMMISSION = 'COMMISSION',
  RCC = 'RCC',
  TDS = 'TDS',
  BONUS = 'BONUS',
  FANTASY_CRICKET = 'FANTASY_CRICKET',
  TOURNEY_WIN_REFUND = 'TOURNEY_WIN_REFUND',
  CASHBACK = 'CASHBACK',
  LEADERBOARD = 'LEADERBOARD',
}
export enum TransactionSubType{
  DEPOSIT = 'Deposit',
  ADJUSTMENT ='Adjustment',
  WINNINGS ='Winnings'
}
export const TransactionsConfig = {
  [TransactionType.DEPOSIT]: {
    title: 'Deposits',
    requestType: 'real',
    requestSubType: 'purchase',
    ...DefaultConfig
  },
  [TransactionType.WITHDRAWALS]: {
    title: 'Withdrawals',
    requestType: 'real',
    requestSubType: 'withdrawals',
    ...WithdrawalConfig
  },
  [TransactionType.REWARDS]: {
    title: 'Rewards',
    requestType: 'reward',
    requestSubType: 'all',
    ...DefaultConfig
  },
  [TransactionType.COMMISSION]: {
    title: 'Commission',
    requestType: 'commission',
    requestSubType: 'all',
    ...DefaultConfig
  },
  [TransactionType.RCC]: {
    title: 'RCC',
    requestType: 'personalised_target',
    requestSubType: 'rcc',
    ...DefaultConfig
  },
  [TransactionType.TDS]: {
    title: 'TDS',
    requestType: 'tds',
    requestSubType: 'all',
    ...DefaultConfig
  },
  [TransactionType.BONUS]: {
    title: 'Bonus',
    requestType: 'bonus',
    requestSubType: 'all',
    ...DefaultConfig
  },
  [TransactionType.FANTASY_CRICKET]: {
    title: 'Fantasy Cricket',
    requestType: 'fantasy',
    requestSubType: 'all',
    ...DefaultConfig
  },
  [TransactionType.TOURNEY_WIN_REFUND]: {
    title: 'Tournament Figures',
    requestType: 'tournament',
    requestSubType: 'all',
    ...TourneyWinRefundConfig
  },
  [TransactionType.CASHBACK]: {
    title: 'Cashback',
    requestType: 'cashback',
    requestSubType: 'all',
    ...CashBackConfig
  },
  [TransactionType.LEADERBOARD]: {
    title: 'Leaderboards',
    requestType: 'leaderboard',
    requestSubType: 'all',
    ...LeaderboardConfig
  }
}

export const getTransactionStatusConfig = (type:TransactionType, status:string, transType:string) => {

  if (status) {
    // To convert the type and status in upper case and replace spaces and hyphens(-) to underscore(_)
    status = status.trim().toUpperCase().replaceAll(/[ -]/g, '_')
    const config = TransactionsConfig[type]?.[status] || {}
    if (config && transType) {
      return {
        ...config,
        dropDownList: config.dropDownList?.filter(item => item.transType === transType) || []
      }
    }
    return config
  }

  return {}
}
