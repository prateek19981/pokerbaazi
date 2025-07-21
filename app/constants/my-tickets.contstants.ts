import { TOURNEY_LISTING_STATUS } from './tourney.constants'

export enum MY_TICKETS_FILTER_TYPE  {
  SEARCH_TEXT = 'SEARCH_TEXT',
  BUY_IN = 'BUY_IN',
  SOURCE = 'SOURCE',
  DATE_RANGE = 'DATE_RANGE',
  TYPE = 'TYPE',
  SORT = 'SORT'
}

export enum MY_TICKETS_TICKET_SOURCE {
  TICKET_SOURCE_UNKNOWN = 'TICKET_SOURCE_UNKNOWN',
  MISSIONS = 'MISSIONS',
  BACK_OFFICE = 'BACK_OFFICE',
  DEPOSIT_CODE = 'DEPOSIT_CODE',
  NEW_GAME_ENGINE_SATELLITE = 'NEW_GAME_ENGINE_SATELLITE',
}

export enum MY_TICKETS_SECTION_TYPE {
  EXPIRE_SOON = 'EXPIRE_SOON',
  OTHER_TOURNEY = 'OTHER_TOURNEY'
}

export enum MY_TICKET_SORT_FILTER_OPTIONS {
  BUY_IN_LOW_TO_HIGH = 'BUY_IN_LOW_TO_HIGH',
  BUY_IN_HIGH_TO_LOW = 'BUY_IN_HIGH_TO_LOW',
  EXPIRY_NEWEST = 'EXPIRY_NEWEST',
  EXPIRY_OLDEST = 'EXPIRY_OLDEST'
}

export enum MY_TICKETS_TICKET_STATUS {
  USED = 'USED',
  REGISTERED = 'REGISTERED',
  REFUNDED = 'REFUNDED',
  EXPIRED = 'EXPIRED'
}

export enum TICKET_TYPE {
  TICKET_TYPE_PSL = 'TICKET_TYPE_PSL'
}

export const MY_TICKETS_SOURCE_LABEL = {
  TICKET_SOURCE_UNKNOWN: 'Giveaway',
  MISSIONS: 'Missions',
  BACK_OFFICE: 'Giveaway',
  DEPOSIT_CODE: 'Deposit',
  NEW_GAME_ENGINE_SATELLITE: 'Satellite'
}
interface TicketType {
  id: number
  canAvailRefund: boolean
  refundAmount: number
  processingFee: number
}

export enum MY_TICKETS_TICKET_TYPE {
  REFUNDABLE = 'REFUNDABLE',
  NON_REFUNDABLE = 'NON_REFUNDABLE',
  REFUNDED = 'REFUNDED',
  EXPIRED = 'EXPIRED',
  USED = 'USED'
}

export interface PostTicketRefundProps {
  ticketIds: string[]
  ticketList: TicketType[]
  tickerRefundCount: number
}

export interface ITicketHistory {
  status: MY_TICKETS_TICKET_STATUS
  timeStamp: number
  title?: string
  entryNumber?: number
  amount?: number
}

export interface MyTicketsGroupTicketType {
  ticketGroupId: number
  ticketList: TicketType[]
  title: string
  startTime: number
  refundAmount: number
  processingFee: number
  ticketAmount: number
  isRefundable: boolean
  isRegistered: boolean
  ticketType: TICKET_TYPE
  ticketExpiryTimestamp: number
  ticketStatus: string
  totalTicketCount: number
  usedTicketCount: number
  isGroupTicket: boolean
  ticketIconUrl: string
  isSameBuyinTournamentAvailable: boolean
  refundedTicketCount: number
  expiredTicketCount: number
  tournamentStatus: TOURNEY_LISTING_STATUS
  tournamentTimestamp: number
  source: MY_TICKETS_TICKET_SOURCE
  ticketIcon: string
  eligibleTournaments: TourneyType
  ticketHistory: ITicketHistory[]
}

export interface MyTicketsActiveTicketGroup extends MyTicketsGroupTicketType {
  toExpire: boolean
  type: MY_TICKETS_SECTION_TYPE
  isOtherTournamentPlayable: boolean
}

export enum MY_TICKETS_ACTIVE_TAB {
  CURRENT = 'CURRENT',
  PAST = 'PAST'
}

export type SelectedFilters = {
  [key: string]: string | number | Date | undefined
} & {
  fromDate?: Date | string | number | undefined
  toDate?: Date | string | number | undefined
}

export interface BuyInValueProps {
  min: number
  max: number
}

export const DEFAULT_BUY_IN: BuyInValueProps = {
  min: 0,
  max: 5000
}

interface Ticket {
  id: number
  canAvailRefund: boolean
  processingFee: number
  refundAmount: number
}

export enum MyTicketsResponseType {
  SUCCESS = 'success',
  FAILURE = 'failure'
}

export interface MyTicketsRefundModalParams {
  refundAmount: number
  ticketAmount: number
  processingFee: number
  usedTicketCount: number
  totalTicketCount: number
  isPfApplicable: boolean
  ticketList: Ticket[]
}

export interface MyTicketsRefundConfig {
  ticketData: MyTicketsRefundModalParams
  code: ResponseType | string
  numberOfTickets: number
  totalAmount: number | string
  showViewPastBtn: boolean
}

export interface TicketDetailsParams {
  title: string
  source: string
  eligibleTournaments: TourneyType[]
  isRefundable: boolean
  totalTicketCount: number
  usedTicketCount: number
  processingFee: number
  expiredTicketCount: number
  refundedTicketCount: number
  refundAmount: number
  ticketAmount: number
  ticketList: Ticket[]
}

export interface RefundModalRefProps {
  show: () => void
  hide: () => void
}

export interface RefundResponseModalRefProps {
  show: () => void
  hide: () => void
}

export interface MyTicketDetailsProps {
  route: {
    params: {
      ticketGroupId: number | string
    }
  }
}

export interface MyTicketsHistoryProp {
  status: MY_TICKETS_TICKET_STATUS
  timeStamp: number
  title?: string
  entryNumber?: number
  totalTicketAmount?: number
  totalRefundAmount?: number
  ticketCount?: number
}

type MyTicketFilterType = {
  key: string
  title: string
}

export enum MyTicketsOpenFilterType {
  ACTIVE = 'active',
  PAST = 'past'
}

export const InitialBuyIn: BuyInValueProps = {
  min: 0,
  max: 4100
}

export interface MyTicketsFilterOptionsProps {
  key: string
  title?: string
  label?: string
  filters: Array<
    | {
      key: string
      title: string
      getDates?: () => { fromDate?: Date; toDate?: Date }
    }
    | {
      key: string
      value: string
    }
    | {
      key: string
      title: string
    }
  >
}

export type MyTicketsFilterOptions = {
  [key in MY_TICKETS_FILTER_TYPE]?: MyTicketsFilterOptionsProps;
};

export const SOURCE_FILTER_TYPE: MyTicketFilterType[] = [
  {
    key: 'BACK_OFFICE',
    title: 'Giveaway'
  },
  {
    key: 'NEW_GAME_ENGINE_SATELLITE',
    title: 'Satellite'
  },
  {
    key: 'MISSIONS',
    title: 'Missions'
  },
  {
    key: 'DEPOSIT_CODE',
    title: 'Deposit Codes'
  }
]

export const MY_TICKETS_FILTER_TICKET_TYPE: MyTicketFilterType[] = [
  {
    key: MY_TICKETS_TICKET_TYPE.REFUNDABLE,
    title: 'Refundable'
  },
  {
    key: MY_TICKETS_TICKET_TYPE.NON_REFUNDABLE,
    title: 'Non-Refundable'
  }
]

export const PAST_TICKET_TYPE: MyTicketFilterType[] = [
  {
    key: MY_TICKETS_TICKET_TYPE.REFUNDED,
    title: 'Refunded'
  },
  {
    key: MY_TICKETS_TICKET_TYPE.USED,
    title: 'Used'
  },
  {
    key: MY_TICKETS_TICKET_TYPE.EXPIRED,
    title: 'Expired'
  }
]

export const MY_TICKETS_SORT_FILTER: MyTicketFilterType[] = [
  {
    key: MY_TICKET_SORT_FILTER_OPTIONS.BUY_IN_LOW_TO_HIGH,
    title: 'Buy In: Low to High'
  },
  {
    key: MY_TICKET_SORT_FILTER_OPTIONS.BUY_IN_HIGH_TO_LOW,
    title: 'Buy In: High to Low'
  },
  {
    key: MY_TICKET_SORT_FILTER_OPTIONS.EXPIRY_NEWEST,
    title: 'Expiring Soon'
  },
  {
    key: MY_TICKET_SORT_FILTER_OPTIONS.EXPIRY_OLDEST,
    title: 'Expiring Later'
  }
]

export const MY_TICKETS_PAST_SORT_FILTER: MyTicketFilterType[] = [
  {
    key: MY_TICKET_SORT_FILTER_OPTIONS.BUY_IN_LOW_TO_HIGH,
    title: 'Buy In: Low to High'
  },
  {
    key: MY_TICKET_SORT_FILTER_OPTIONS.BUY_IN_HIGH_TO_LOW,
    title: 'Buy In: High to Low'
  }
]

export interface DateProp {
  fromDate?: Date
  toDate?: Date
}

const getDateRangeByKey = (key: string): DateProp => {
  const now = new Date()

  const setTime = (date: Date, h: number, m: number, s: number = 0): Date => {
    date.setHours(h, m, s, 0)
    return date
  }

  const clone = (date: Date): Date => new Date(date.getTime())

  const strategies: Record<string, () => DateProp> = {
    today: () => {
      const from = setTime(clone(now), 0, 0)
      const to = setTime(clone(now), 23, 59, 59)
      return { fromDate: from, toDate: to }
    },
    tomorrow: () => {
      const from = setTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1), 0, 0)
      const to = setTime(clone(from), 23, 59, 59)
      return { fromDate: from, toDate: to }
    },
    nextWeek: () => {
      const day = now.getDay()
      const from = setTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - day + 7), 0, 0)
      const to = setTime(new Date(from.getFullYear(), from.getMonth(), from.getDate() + 6), 23, 59, 59)
      return { fromDate: from, toDate: to }
    },
    nextMonth: () => {
      const from = setTime(new Date(now.getFullYear(), now.getMonth() + 1, 1), 0, 0)
      const to = setTime(new Date(now.getFullYear(), now.getMonth() + 2, 0), 23, 59, 59)
      return { fromDate: from, toDate: to }
    },
    next6Months: () => {
      const from = setTime(new Date(now.getFullYear(), now.getMonth() + 1, 1), 0, 0)
      const to = setTime(new Date(now.getFullYear(), now.getMonth() + 7, 0), 23, 59, 59)
      return { fromDate: from, toDate: to }
    },
    yesterday: () => {
      const from = setTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1), 0, 0)
      const to = setTime(clone(from), 23, 59, 59)
      return { fromDate: from, toDate: to }
    },
    lastWeek: () => {
      const from = setTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - 6), 0, 0)
      const to = setTime(new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay()), 23, 59, 59)
      return { fromDate: from, toDate: to }
    },
    lastMonth: () => {
      const firstDayOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1)
      const lastDayOfLastMonth = new Date(firstDayOfCurrentMonth)
      lastDayOfLastMonth.setDate(0)
      const firstDayOfLastMonth = new Date(lastDayOfLastMonth.getFullYear(), lastDayOfLastMonth.getMonth(), 1)
      setTime(firstDayOfLastMonth, 0, 0)
      setTime(lastDayOfLastMonth, 23, 59, 59)
      return { fromDate: firstDayOfLastMonth, toDate: lastDayOfLastMonth }
    },
    last6Months: () => {
      const firstDayOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1)
      const from = new Date(firstDayOfCurrentMonth)
      from.setMonth(from.getMonth() - 6)
      setTime(from, 0, 0)
      const to = new Date(firstDayOfCurrentMonth)
      to.setDate(0)
      setTime(to, 23, 59, 59)
      return { fromDate: from, toDate: to }
    }
  }

  return strategies[key]?.() ?? {}
}

export const MY_TICKETS_FILTER_OPTIONS: MyTicketsFilterOptions = {
  [MY_TICKETS_FILTER_TYPE.BUY_IN]: {
    key: MY_TICKETS_FILTER_TYPE.BUY_IN,
    label: 'Buy-In',
    filters: []
  },
  [MY_TICKETS_FILTER_TYPE.SORT]: {
    key: MY_TICKETS_FILTER_TYPE.SORT,
    label: 'Sort',
    filters: MY_TICKETS_SORT_FILTER
  },
  [MY_TICKETS_FILTER_TYPE.SOURCE]: {
    key: MY_TICKETS_FILTER_TYPE.SOURCE,
    label: 'Source',
    filters: SOURCE_FILTER_TYPE
  },
  [MY_TICKETS_FILTER_TYPE.DATE_RANGE]: {
    key: MY_TICKETS_FILTER_TYPE.DATE_RANGE,
    label: 'Duration',
    filters: [
      {
        key: 'allTime',
        title: 'All Time',
        getDates: (): DateProp => ({})
      },
      {
        key: 'today',
        title: 'Today',
        getDates: (): DateProp => getDateRangeByKey('today')
      },
      {
        key: 'tomorrow',
        title: 'Tomorrow',
        getDates: (): DateProp => getDateRangeByKey('tomorrow')
      },
      {
        key: 'nextWeek',
        title: 'Next Week',
        getDates: (): DateProp => getDateRangeByKey('nextWeek')
      },
      {
        key: 'nextMonth',
        title: 'Next Month',
        getDates: (): DateProp => getDateRangeByKey('nextMonth')
      }
      ,
      {
        key: 'next6Months',
        title: 'Next 6 Months',
        getDates: (): DateProp => getDateRangeByKey('next6Months')
      },
      {
        key: 'customDate',
        title: 'Custom Date',
        getDates: () => ({})
      }
    ]
  },
  [MY_TICKETS_FILTER_TYPE.TYPE]: {
    key: MY_TICKETS_FILTER_TYPE.TYPE,
    label: 'Type',
    filters: MY_TICKETS_FILTER_TICKET_TYPE
  }
}

export const PAST_TICKETS_DATE_RANGE =  [
  {
    key: 'allTime',
    title: 'All Time',
    getDates: (): DateProp => ({})
  },
  {
    key: 'today',
    title: 'Today',
    getDates: (): DateProp => getDateRangeByKey('today')
  },
  {
    key: 'yesterday',
    title: 'Yesterday',
    getDates: (): DateProp => getDateRangeByKey('yesterday')
  },
  {
    key: 'lastWeek',
    title: 'Last Week',
    getDates: (): DateProp => getDateRangeByKey('lastWeek')
  },
  {
    key: 'lastMonth',
    title: 'Last Month',
    getDates: (): DateProp => getDateRangeByKey('lastMonth')
  },
  {
    key: 'last6Months',
    title: 'Last 6 Months',
    getDates: (): DateProp => getDateRangeByKey('last6Months')
  },
  {
    key: 'customDate',
    title: 'Custom Date',
    getDates: (): DateProp => ({})
  }
]

export interface MyTicketsDefaultFilterConfig {
  [MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]: string
  [MY_TICKETS_FILTER_TYPE.DATE_RANGE]?: string
  [MY_TICKETS_FILTER_TYPE.SOURCE]?: string
  fromDate?: number | string
  toDate?: number | string
  [MY_TICKETS_FILTER_TYPE.TYPE]?: string
  [MY_TICKETS_FILTER_TYPE.BUY_IN]?: BuyInValueProps
  [MY_TICKETS_FILTER_TYPE.SORT]: string
}

export const DEFAULT_ACTIVE_FILTERS: MyTicketsDefaultFilterConfig = {
  [MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]: '',
  [MY_TICKETS_FILTER_TYPE.DATE_RANGE]: '',
  [MY_TICKETS_FILTER_TYPE.SOURCE]: '',
  [MY_TICKETS_FILTER_TYPE.TYPE]: '',
  [MY_TICKETS_FILTER_TYPE.BUY_IN]: InitialBuyIn,
  [MY_TICKETS_FILTER_TYPE.SORT]: ''
}

export const DEFAULT_PAST_FILTERS: MyTicketsDefaultFilterConfig = {
  [MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]: '',
  [MY_TICKETS_FILTER_TYPE.DATE_RANGE]: '',
  [MY_TICKETS_FILTER_TYPE.SOURCE]: '',
  [MY_TICKETS_FILTER_TYPE.TYPE]: '',
  [MY_TICKETS_FILTER_TYPE.BUY_IN]: InitialBuyIn,
  [MY_TICKETS_FILTER_TYPE.SORT]: ''
}
