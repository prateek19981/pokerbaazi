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
    statusLabel: 'Initiated',
    dropDownList: []
  },

  PENDING: {
    backgroundColor: colors.palette.orange,
    showDropDown: false,
    statusLabel: 'Pending',
    dropDownList: []
  },

  SUCCESS: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    statusLabel: 'Success',
    dropDownList: []
  },

  APPROVED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    statusLabel: 'Approved',
    dropDownList: []
  },

  CREDITED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    statusLabel: 'Credited',
    dropDownList: []
  },

  DEBITED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: false,
    statusLabel: 'Debited',
    dropDownList: []
  },

  FAILED: {
    backgroundColor: colors.palette.redC5,
    showDropDown: false,
    statusLabel: 'Failed',
    dropDownList: []
  },

  REJECTED: {
    backgroundColor: colors.palette.redC5,
    showDropDown: false,
    statusLabel: 'Rejected',
    dropDownList: []
  },

  REVERTED: {
    backgroundColor: colors.palette.redC5,
    showDropDown: false,
    statusLabel: 'Reverted',
    dropDownList: []
  },

  IN_PROCESS: {
    backgroundColor: colors.palette.orange,
    showDropDown: false,
    statusLabel: 'In-Process',
    dropDownList: []
  },

  SEMI_APPROVED: {
    backgroundColor: colors.palette.green0F,
    showDropDown: true,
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
        subLabel: '72 Hours'
      }
    ]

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
}

export type TransactionType = keyof typeof TransactionsConfig

export const getTransactionStatusConfig = (type:TransactionType, status:string) => {

  if (status) {
    // To convert the type and status in upper case and replace spaces and hyphens(-) to underscore(_)
    status = status.trim().toUpperCase().replaceAll(/[ -]/g, '_')
    return TransactionsConfig[type]?.[status] || {}
  }
  return {}
}
