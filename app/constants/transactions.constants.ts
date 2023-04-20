import { colors } from '@theme'

// constants for different Limit and Offset
export const WALLET_TRANSACTION_CONSTANTS = {
  DEFAULT_OFFSET: 0,
  INCREASED_OFFSET: 50,
  DEFAULT_LIMIT: 10,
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

const WithdrawalConfig = {

  ...DefaultConfig,

  INITIATED: {
    ...DefaultConfig.INITIATED,
    showDropDown: true,
    showBreakup: true,
    dropDownList: [
      {
        label: 'Gateway Response Awaited',
        subLabel: 'Withdrawal process may be stuck at gateway or bank',
        active: true
      },
      {
        label: 'Estimated Resolution Time',
        subLabel: 'Next Banking Day'
      }
    ]
  },

  IN_PROCESS: {
    ...DefaultConfig.IN_PROCESS,
    showDropDown: true,
    showBreakup: true,
    dropDownList: [
      {
        label: 'Gateway Response Awaited',
        subLabel: 'Withdrawal process may be stuck at gateway or bank',
        active: true
      },
      {
        label: 'Estimated Resolution Time',
        subLabel: 'Next Banking Day'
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
        label: 'Internal Verification Pending',
        subLabel: 'Withdrawal subject to internal checks',
        active: true
      },
      {
        label: 'Estimated Resolution Time',
        subLabel: 'Next calendar day'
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
    showDropDown: true,
    dropDownList: [
      {
        label: 'Withdrawal Request Rejected',
        subLabel: 'The amount is still in your wallet',
        active: true
      }
    ]
  },

  FAILED: {
    ...DefaultConfig.FAILED,
    showDropDown: true,
    dropDownList: [
      {
        label: 'Third Party Error',
        subLabel: 'The system will try to process withdrawal again',
        active: true
      },
      {
        label: 'Estimated Resolution Time',
        subLabel: 'Next Calendar Day',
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

export const TransactionsConfig = {
  DEPOSIT: {
    requestType: 'real',
    requestSubType: 'purchase',
    ...DefaultConfig
  },
  WITHDRAWALS: {
    requestType: 'real',
    requestSubType: 'withdrawals',
    ...WithdrawalConfig
  },
  REWARDS: {
    requestType: 'reward',
    requestSubType: 'all',
    ...DefaultConfig
  },
  COMMISSION: {
    requestType: 'commission',
    requestSubType: 'all',
    ...DefaultConfig
  },
  RCC: {
    requestType: 'personalised_target',
    requestSubType: 'rcc',
    ...DefaultConfig
  },
  TDS: {
    requestType: 'tds',
    requestSubType: 'all',
    ...DefaultConfig
  },
  BONUS: {
    requestType: 'bonus',
    requestSubType: 'all',
    ...DefaultConfig
  },
  FANTASY_CRICKET: {
    requestType: 'fantasy',
    requestSubType: 'all',
    ...DefaultConfig
  },
  TOURNEY_WIN_REFUND: {
    requestType: 'tournament',
    requestSubType: 'all',
    ...TourneyWinRefundConfig
  },
  CASHBACK: {
    requestType: 'cashback',
    requestSubType: 'all',
    ...CashBackConfig
  }
}

export type TransactionType = keyof typeof TransactionsConfig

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

export enum PAYMENT_STATUS {
  SUCCESS = 'Success',
  PENDING = 'Pending',
  FAILED = 'Failed'
}
