export const responsibleGamingConfig = {
  catA: {
    maxLimitPerDay: 500000,
    maxLimitPerMonth: 500000 * 30,
    maxLimitPerWeek: 500000 * 7,
    numberOfTransactions: {
      numberOfDaysInWeek: 7,
      numberOfDaysInMonth: 30,
      numberOfWeeksInMonth: 3,
      maxValue: 13
    },
    depositLimitAmount: {
      numberOfDaysInWeek: 7,
      numberOfDaysInMonth: 30,
      numberOfWeeksInMonth: 4,
      maxValue: 1000000
    },
  },
  catB: {
    maxLimitPerDay: 150000,
    maxLimitPerMonth: 150000 * 30,
    maxLimitPerWeek: 150000 * 7,
    numberOfTransactions: {
      numberOfDaysInWeek: 7,
      numberOfDaysInMonth: 30,
      numberOfWeeksInMonth: 3,
      maxValue: 13
    },
    depositLimitAmount: {
      numberOfDaysInWeek: 7,
      numberOfDaysInMonth: 30,
      numberOfWeeksInMonth: 4,
      maxValue: 1000000
    },
  },
  catC: {
    numberOfTransactions: {
      numberOfDaysInWeek: 6,
      numberOfDaysInMonth: 24,
      numberOfWeeksInMonth: 3,
      maxValue: 13
    },
    depositLimitAmount: {
      numberOfDaysInWeek: 6,
      numberOfDaysInMonth: 24,
      numberOfWeeksInMonth: 4,
      maxValue: 1000000
    },
  }
}
