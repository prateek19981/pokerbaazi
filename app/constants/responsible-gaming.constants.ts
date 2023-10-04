export const PLAYER_CATEGORY = {
  A: 'CAT_A',
  B: 'CAT_B',
  C: 'CAT_C',
}

export const DEPOSIT_LIMIT_TYPES = {
  LIMIT_PER_TRANSACTION: 'limitPerTransaction',
  LIMIT_PER_DAY: 'limitPerDay',
  LIMIT_PER_WEEK: 'limitPerWeek',
  LIMIT_PER_MONTH: 'limitPerMonth'
}

export const DEPOSIT_LIMIT_KEYS = {
  DEPOSIT_LIMIT_AMOUNT: 'depositLimitAmount',
  NUMBER_OF_TRANSACTION: 'numberOfTransactions'
}

export const DEPOSIT_LIMIT_ERRORS = {
  DAY_LOWER_THAN_PER_TRANSACTION: 'dayLowerThanPerTransaction',
  WEEK_LOWER_THAN_PER_DAY: 'weekLowerThanPerDay',
  MONTH_LOWER_THAN_WEEK: 'monthLowerThanWeek',
  LIMIT_PER_TRANSACTION: 'limitPerTransaction'
}

export const DEPOSIT_LIMIT_ERROR_MODES = {
  INCREASE_MODE: 'increaseMode',
  DECREASE_MODE: 'decreaseMode'
}

export const DEPOSIT_LIMIT_DEFAULT_EDIT_STATE = {
  countLimits: false,
  transactionsLimits: false
}

export const DEPOSIT_LIMIT_FIELD_ERRORS = {
  depositLimitAmount: {
    limitPerTransaction: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: ''
    },
    dayLowerThanPerTransaction: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per day transaction cannot be less than per transaction amount'
    },
    weekLowerThanPerDay: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per week transaction cannot be less than per day transaction amount'
    },
    monthLowerThanWeek: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per month transaction cannot be less than per week transaction amount'
    }
  },
  numberOfTransactions: {
    limitPerTransaction: {
      increaseMode: '',
      decreaseMode: ''
    },
    dayLowerThanPerTransaction: {
      increaseMode: '',
      decreaseMode: 'Day transaction count must be 1'
    },
    weekLowerThanPerDay: {
      increaseMode: '',
      decreaseMode: 'Weekly count cannot be less than per day transaction count'
    },
    monthLowerThanWeek: {
      increaseMode: '',
      decreaseMode: 'Monthly count cannot be less than per week transaction count'
    }
  }
}

export const RESPONSIBLE_GAMING_URL_CONSTANTS = {
  depositLimit: {
    slideNum: 1,
    rgtabs: "tDepositLimits"
  },
  tableLimit: {
    slideNum: 2,
    rgtabs: "tTableLimit"
  },
  pokerBreak: {
    slideNum: 3,
    rgtabs: "tPokerBreak"
  },
}

export const LimitType = {
  monthly: 'Monthly',
  daily: 'Daily',
  weekly: 'Weekly',
  perTxnLimit: 'Per Transaction'
}

export const LimitToOriginalStoreType = {
  monthly: DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH,
  daily: DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY,
  weekly: DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK,
  perTxnLimit: DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION
}
