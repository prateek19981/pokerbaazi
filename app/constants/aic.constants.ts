
export enum AICActionHistoryType {
  ALL = 'All',
  POWERUPS = 'Powerups',
  WITHDRAWALS = 'withdraw',
  DISCOUNTED_TICKETS = 'discounted_tickets',
  RAKEBACK = 'rakeback'
}

export enum ActionHistoryListType {
  MEMBERSHIP = 'membership',
  POWER_UP = 'powerup',
  DISCOUNTED_TICKETS = 'discounted_tickets',
  WITHDRAWAL = 'withdrawal',
  RAKEBACK = 'rakeback',
  PROMO_DEDUCT = 'promo_deduct'
}

export enum AicBenefitsModalType {
  POWER_UP = 'POWER_UP',
  DISCOUNTED_TICKETS = 'DISCOUNTED_TICKETS',
  WITHDRAWALS = 'WITHDRAWALS',
  RAKEBACK = 'RAKEBACK',
  SUPPORT = 'SUPPORT',
  ACTIVATE_POWER_UP = 'ACTIVATE_POWER_UP',
  POWER_UP_MEMBER = 'POWER_UP_MEMBER'
}

export const AICActionHistoryConfig = {
  [AICActionHistoryType.ALL]: {
    title: 'All',
    requestType: 'all'
  },
  [AICActionHistoryType.POWERUPS]: {
    title: 'Power-Ups',
    requestType: 'powerup'
  },
  [AICActionHistoryType.WITHDRAWALS]: {
    title: 'Free Withdrawals',
    requestType: 'withdrawal'
  },
  [AICActionHistoryType.DISCOUNTED_TICKETS]: {
    title: 'Discounted Tournaments',
    requestType: 'discounted_tickets'
  },
  [AICActionHistoryType.RAKEBACK]: {
    title: 'Cashback',
    requestType: 'rakeback'
  }
}

export const AIC_ACTION_HISTORY_FILTERS = [
  { title: AICActionHistoryConfig[AICActionHistoryType.ALL].title, key: AICActionHistoryType.ALL, enabled: true, order: 1, width: 39 },
  { title: AICActionHistoryConfig[AICActionHistoryType.POWERUPS].title, key: AICActionHistoryType.POWERUPS, enabled: true, order: 2, width: 80 },
  { title: AICActionHistoryConfig[AICActionHistoryType.WITHDRAWALS].title, key: AICActionHistoryType.WITHDRAWALS, enabled: true, order: 3, width: 92 },
  { title: AICActionHistoryConfig[AICActionHistoryType.RAKEBACK].title, key: AICActionHistoryType.RAKEBACK, enabled: true, order: 4, width: 80 },
  { title: AICActionHistoryConfig[AICActionHistoryType.DISCOUNTED_TICKETS].title, key: AICActionHistoryType.DISCOUNTED_TICKETS, enabled: true, order: 5, width: 134 }
]

export const ACTION_HISTORY_FILTER_TYPE = {
  CATEGORY: 'CATEGORY',
  DURATION: 'DURATION'
}

export const ACTION_HISTORY_FILTERS = {
  [ACTION_HISTORY_FILTER_TYPE.CATEGORY]: {
    key: ACTION_HISTORY_FILTER_TYPE.CATEGORY,
    label: 'Category',
    filters: AIC_ACTION_HISTORY_FILTERS
  },
  [ACTION_HISTORY_FILTER_TYPE.DURATION]: {
    key: ACTION_HISTORY_FILTER_TYPE.DURATION,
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
            toDate: lastWeekEnd,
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
            toDate: lastDayOfLastMonth,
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
            toDate: lastDayOfLastSixMonths,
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

export const ACTION_HISTORY_FILTERS_DEFAULT_STATE = {
  [ACTION_HISTORY_FILTER_TYPE.DURATION]: 'allTime',
  [ACTION_HISTORY_FILTER_TYPE.CATEGORY]: AICActionHistoryType.ALL
}

export interface AicPackageType {
  packageName: string
  price: number
  discountedPrice: number
  savingPercent: number
  validUpto: string
  isRecommended: boolean
  packageId: number
  settingId: number
}
