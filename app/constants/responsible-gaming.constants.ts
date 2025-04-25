import { ERROR_CODES } from '@baazi-games/js-api-services'

export const PLAYER_CATEGORY = {
  A: 'A',
  B: 'B',
  C: 'C',
  preKyc: 'PRE-KYC'
}
export const PLAYER_CATEGORY_MAP = {
  [PLAYER_CATEGORY.A]: 'catA',
  [PLAYER_CATEGORY.B]: 'catB',
  [PLAYER_CATEGORY.C]: 'catC',
  [PLAYER_CATEGORY.preKyc]: 'preKyc'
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
    rgtabs: 'tDepositLimits'
  },
  tableLimit: {
    slideNum: 2,
    rgtabs: 'tTableLimit'
  },
  pokerBreak: {
    slideNum: 3,
    rgtabs: 'tPokerBreak'
  }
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

export const RESPONSIBLE_TIPS_CONTENT = [
  {
    id: 1,
    title: 'Bankroll Management',
    detail: 'Smart bankroll management leads to long-term success.',
    image: 'bank_roll'
  },
  {
    id: 2,
    title: 'Game Selection',
    detail: 'Choose the right game type to align with your bankroll.',
    image: 'select_game'
  },
  {
    id: 3,
    title: 'Analyze Gameplay',
    detail: 'Analyze hands from game history & improve future gameplay',
    image: 'analyse_game'
  },
  {
    id: 4,
    title: 'Be Responsible',
    detail: 'Maintain your gaming well-being on and off the felts.',
    image: 'be_responsible'
  }
]
export const RESPONSIBLE_GAMING_FAQ = [
  {
    id: 0,
    title: 'Unable to increase deposit limit?',
    content:
      'To increase your deposit limit, ensure you\'re not in the cooling period, KYC is submitted. Also note that limits can only be increased up to 10 LAC of your current daily deposit limit. Clear cache/cookies and re-login if the issue persists.'
  },
  {
    id: 1,
    title: 'Why was my request to increase deposit limit rejected?',
    content:
      'Your request was rejected after an analysis of your profile, patterns of gameplay, deposits and stake levels by our team of experts.'
  },
  {
    id: 2,
    title: 'How long will it take for my limit request to be approved?',
    content:
      'Once the request is submitted, you will be updated in the next 3 working hours (Monday to Sunday 11 AM to 8 PM). However, approval to increase the limit will depend on your patterns of gameplay, deposits and stake levels.'
  },
  {
    id: 3,
    title: 'Have more questions about Responsible Gaming',
    content: 'Our support team is always here to help you with all your queries. You can reach out to them at baazicare@pokerbaazi.com'
  }
]

export const RESPONSIBLE_TOOLS_OPTIONS = [
  {
    id: 1,
    title: 'Deposit Limits',
    description: 'Set limits on Deposits',
    image: 'deposit_limit_logo',
    route: 'DepositLimits'
  },
  {
    id: 2,
    title: 'Cash Table Limits',
    description: 'Set limits on Cash Tables',
    image: 'cash_limit_logo',
    route: 'RgGameLimits'
  },
  {
    id: 3,
    title: 'Poker Break',
    description: 'Take a break from Poker',
    image: 'poker_break_logo',
    route: 'PokerBreak'
  }
]
export const BAAZI_CARE_TIPS = [
  {
    id: 1,
    description: 'Get personalized guidance',
    image: 'baazi_care_guidance'
  },
  {
    id: 2,
    description: 'Master mindful gaming habits',
    image: 'baazi_care_learn'
  },
  {
    id: 3,
    description: 'Expert help for overall well-being',
    image: 'baazi_care_expert'
  }
]

export const MIN_PER_DAY_AMOUNT = 50

export const otpErrorMappingRg = {
  [ERROR_CODES.OTP_INCORRECT_V1]: 'Please enter the correct OTP sent to your device.',
  [ERROR_CODES.OTP_EXPIRED_V1]: 'This OTP has expired. Please request a new OTP.',
  [ERROR_CODES.OTP_LIMIT_EXCEED_V1]: 'You have exceeded the maximum no. of retries to verify OTP. Please try again after sometime.'
}

export const TABLE_LIMIT_TYPE = {
  CASH: 'cash',
  OFC: 'ofc'
}
export const POKER_BREAK_DEFAULT_OPTION = { label: 'Select', value: '' }

export const CUSTOM = 'custom'
