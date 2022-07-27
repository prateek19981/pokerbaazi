export const responsibleGamingConfig = {
  catA: {
    maxLimitPerDay: 500000,
    maxLimitPerMonth: 500000 * 30,
    maxLimitPerWeek: 500000 * 7,
    numberOfTransactions: {
      NUMBER_OF_DAY_IN_WEEK: 7,
      NUMBER_OF_DAY_IN_MONTH: 30,
      NUMBER_OF_WEEK_IN_MONTH: 3,
      maxValue: 13
    },
    depositLimitAmount: {
      NUMBER_OF_DAY_IN_WEEK: 7,
      NUMBER_OF_DAY_IN_MONTH: 30,
      NUMBER_OF_WEEK_IN_MONTH: 4,
      maxValue: 1000000
    },
  },
  catB: {
    maxLimitPerDay: 150000,
    maxLimitPerMonth: 150000 * 30,
    maxLimitPerWeek: 150000 * 7,
    numberOfTransactions: {
      NUMBER_OF_DAY_IN_WEEK: 7,
      NUMBER_OF_DAY_IN_MONTH: 30,
      NUMBER_OF_WEEK_IN_MONTH: 3,
      maxValue: 13
    },
    depositLimitAmount: {
      NUMBER_OF_DAY_IN_WEEK: 7,
      NUMBER_OF_DAY_IN_MONTH: 30,
      NUMBER_OF_WEEK_IN_MONTH: 4,
      maxValue: 1000000
    },
  },
  catC: {
    numberOfTransactions: {
      NUMBER_OF_DAY_IN_WEEK: 6,
      NUMBER_OF_DAY_IN_MONTH: 24,
      NUMBER_OF_WEEK_IN_MONTH: 3,
      maxValue: 13
    },
    depositLimitAmount: {
      NUMBER_OF_DAY_IN_WEEK: 6,
      NUMBER_OF_DAY_IN_MONTH: 24,
      NUMBER_OF_WEEK_IN_MONTH: 4,
      maxValue: 1000000
    },
  }
}
