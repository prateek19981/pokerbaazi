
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
  RAKEBACK = 'rakeback'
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
    title: 'Powerups',
    requestType: 'powerup'
  },
  [AICActionHistoryType.WITHDRAWALS]: {
    title: 'Withdrawals',
    requestType: 'withdrawal'
  },
  [AICActionHistoryType.DISCOUNTED_TICKETS]: {
    title: 'Discounted Tickets',
    requestType: 'discounted_tickets'
  },
  [AICActionHistoryType.RAKEBACK]: {
    title: 'Rakeback',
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

export const AIC_FAQ = [
  {
    id: 0,
    title: 'How do I join the ALL-IN CLUB?',
    content:
      'The ALL-IN CLUB is an invite-only membership. You can join by receiving an invitation from an existing member. Once invited, you’ll automatically get 1 month of free access to premium privileges.'
  },
  {
    id: 1,
    title: 'What’s the renewal fee for ALL-IN CLUB?',
    content:
      'Post 1 month of free access, renew by choosing a monthly (₹1,999) or quarterly (₹4,999) plan. Validity for the renewed plan starts when the current plan ends (30 days for monthly, 90 days for quarterly).'
  },
  {
    id: 2,
    title: 'What are the benefits of joining the ALL-IN CLUB?',
    content:
      'The benefits of joining ALL-IN CLUB include:\n· Upto 10% rakeback on cash games (credited weekly).\n· 3 Power-Ups per month to boost cashback upto 2X for 12 hours.\n· 3 Free standard withdrawals per month.\n· Discounted tournament tickets\n· Exclusive avatars, emojis, throwables and app icon.'
  },
  {
    id: 3,
    title: 'How do Power-Ups work, and what happens after they expire?',
    content: 'Power-Ups boost your cashback to 2X (up to 10%) for 12 hours. You get 3 Power-Ups per month, that can be activated anytime from the side drawer. Once activated, they cannot be paused or reused. After expiration, you’ll earn the standard cashback applicable for ALL-IN CLUB members.'
  },
  {
    id: 4,
    title: 'Can I share my ALL-IN CLUB membership with friends?',
    content: 'Yes, as an ALL-IN CLUB member, you can share 1 free invite with a friend each month by entering their username or mobile number. Once shared, they’ll instantly get 1 month of free ALL-IN CLUB access to enjoy all the exclusive benefits.'
  },
  {
    id: 5,
    title: 'What happens if I don’t use all my free withdrawals in a month?',
    content: 'Unused free withdrawals are not prorated or carried over to the next month. The withdrawal count will reset at the start of your new membership cycle. For a quarterly plan, the quota of power-ups gets replenished after a 30-day cycle.'
  },
  {
    id: 6,
    title: 'What happens if I don’t use all my power-ups in a month?',
    content: 'Unused Power-Ups are not prorated or carried over to the next month. Your quota of 3 Power-Ups resets at the start of your new membership cycle. For a quarterly plan, the quota of power-ups gets replenished after a 30-day cycle.'
  },
  {
    id: 7,
    title: 'What happens if I don’t use my FREE Invite in a month?',
    content: 'Unused free invite is not prorated or carried over to the next month. The invite count will reset at the start of your new membership cycle. For a quarterly plan, the quota of power-ups gets replenished after a 30-day cycle.'
  }
]
