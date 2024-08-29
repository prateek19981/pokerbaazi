export const responsibleGamingConfig = {
  catA: {
    depositLimitAmount: {
      maxValue: 1000000,
      numberOfDaysInMonth: 30,
      numberOfDaysInWeek: 7,
      numberOfWeeksInMonth: 4
    },
    maxLimitPerDay: 500000,
    maxLimitPerMonth: 15000000,
    maxLimitPerWeek: 3500000,
    numberOfTransactions: {
      maxValue: 13,
      numberOfDaysInMonth: 30,
      numberOfDaysInWeek: 7,
      numberOfWeeksInMonth: 3
    }
  },
  catB: {
    maxLimitPerDayV3: 250000,
    maxLimitPerMonthV3: 7500000,
    maxLimitPerWeekV3: 1750000,
    depositLimitAmount: {
      maxValue: 1000000,
      numberOfDaysInMonth: 30,
      numberOfDaysInWeek: 7,
      numberOfWeeksInMonth: 4
    },
    maxLimitPerDay: 150000,
    maxLimitPerMonth: 4500000,
    maxLimitPerWeek: 1050000,
    numberOfTransactions: {
      maxValue: 13,
      numberOfDaysInMonth: 30,
      numberOfDaysInWeek: 7,
      numberOfWeeksInMonth: 3
    }
  },
  catC: {
    maxLimitPerDay: 250000,
    maxLimitPerMonth: 7500000,
    maxLimitPerWeek: 1750000,
    depositLimitAmount: {
      maxValue: 1000000,
      numberOfDaysInMonth: 24,
      numberOfDaysInWeek: 6,
      numberOfWeeksInMonth: 4
    },
    numberOfTransactions: {
      maxValue: 13,
      numberOfDaysInMonth: 24,
      numberOfDaysInWeek: 6,
      numberOfWeeksInMonth: 3
    }
  }
}
