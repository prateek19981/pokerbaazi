import { flow } from 'mobx'
import { types } from 'mobx-state-tree'
import { Api, Logger, TicketListType } from '@services'
import { withRootStore } from '../extensions'
import {
  MY_TICKETS_ACTIVE_TAB,
  MyTicketsActiveTicketGroup,
  BuyInValueProps,
  DEFAULT_BUY_IN,
  DEFAULT_ACTIVE_FILTERS,
  DEFAULT_PAST_FILTERS,
  MyTicketsGroupTicketType,
  MY_TICKET_SORT_FILTER_OPTIONS,
  MY_TICKETS_FILTER_TYPE,
  MY_TICKETS_TICKET_TYPE,
  PostTicketRefundProps,
  SelectedFilters
} from '@constants'
import { cloneDeep } from 'lodash'
import { Device } from '@utils'

interface UserStoreDataProps {
  activeTickets: MyTicketsActiveTicketGroup[]
  pastTickets: MyTicketsGroupTicketType[]
  searchTerm: string
  showExpiringTicketNudge: boolean
  showNewTicketNudge: boolean
  activeTab: MY_TICKETS_ACTIVE_TAB
  activeFilters: object
  pastFilters: object
  refundableInfoCount: number
  ticketHistoryNudgeCount: number
  activeTicketDetailId: boolean
  showPastTicketButton: boolean
  activeBuyInValues: BuyInValueProps
  pastBuyInValues: BuyInValueProps
  lastExpiredNudgeId: number
  activeFilterCount: number
  pastFilterCount: number
}

enum BuildType {
  STAGE_PROD = 'STAGE-PROD',
  STAGE_QA = 'QA',
}

const sortComparators: Record<string, (a: MyTicketsGroupTicketType, b: MyTicketsGroupTicketType) => number> = {
  [MY_TICKET_SORT_FILTER_OPTIONS.BUY_IN_LOW_TO_HIGH]: (a, b) => (a?.ticketAmount ?? 0) - (b?.ticketAmount ?? 0),

  [MY_TICKET_SORT_FILTER_OPTIONS.BUY_IN_HIGH_TO_LOW]: (a, b) => (b?.ticketAmount ?? 0) - (a?.ticketAmount ?? 0),

  [MY_TICKET_SORT_FILTER_OPTIONS.EXPIRY_NEWEST]: (a, b) => (a?.ticketExpiryTimestamp ?? 0) - (b?.ticketExpiryTimestamp ?? 0),

  [MY_TICKET_SORT_FILTER_OPTIONS.EXPIRY_OLDEST]: (a, b) => (b?.ticketExpiryTimestamp ?? 0) - (a?.ticketExpiryTimestamp ?? 0)
}

export const initialData: UserStoreDataProps = {
  activeTickets: [] as MyTicketsActiveTicketGroup[],
  pastTickets: [] as MyTicketsGroupTicketType[],
  showExpiringTicketNudge: false,
  showNewTicketNudge: false,
  activeTab: MY_TICKETS_ACTIVE_TAB.CURRENT,
  activeFilters: DEFAULT_ACTIVE_FILTERS,
  pastFilters: DEFAULT_PAST_FILTERS,
  refundableInfoCount: 0,
  ticketHistoryNudgeCount: 0,
  searchTerm: '',
  activeTicketDetailId: false,
  showPastTicketButton: false,
  activeBuyInValues: cloneDeep(DEFAULT_BUY_IN),
  pastBuyInValues: cloneDeep(DEFAULT_BUY_IN),
  lastExpiredNudgeId: 0,
  activeFilterCount: 0,
  pastFilterCount: 0
}

const getBuildType = (): string => {
  if (!Device.isRelease) {
    return Device.isProd ? BuildType.STAGE_PROD : BuildType.STAGE_QA
  }
  return ''
}

const ticketActions = (self) => ({
  getActiveTickets: flow(function *() {
    try {
      const payload = { status: TicketListType.ACTIVE, buildType: getBuildType() }
      const response = yield Api.getMyTicketList(payload)
      const data = response?.msg?.data
      const isValidArray = Array.isArray(data)
      self.setActiveTickets(isValidArray ? data : [])

      if (isValidArray && data.length > 0) {
        const firstTicket = data[0]
        if (firstTicket.toExpire && firstTicket.ticketGroupId !== self.lastExpiredNudgeId) {
          self.updateExpiringTicketNudge(true)
          self.setExpiredNudgeId(firstTicket.ticketGroupId)
        }

        const maxTicketAmount = data.reduce((max, obj) => (obj.ticketAmount > max ? obj.ticketAmount : max), 0)
        const buyInPayload = {
          min: 0,
          max: maxTicketAmount
        }
        self.setActiveBuyInValues(buyInPayload)

        const filterPayload = {
          ...self.activeFilters,
          [MY_TICKETS_FILTER_TYPE.BUY_IN]: buyInPayload
        }

        self.setActiveFilters(filterPayload)
      }
    } catch (error) {
      Logger.error(`MyTicketsV2Store::getActiveTickets - Error in fetching Active Tickets: ${error}`, error)
      self.setActiveTickets([])
    }
  }),

  getPastTickets: flow(function *() {
    try {
      const payload = { status: TicketListType.PAST, buildType: getBuildType() }
      const response = yield Api.getMyTicketList(payload)
      const data = response?.msg?.data
      self.setPastTickets(data || [])
      const maxTicketAmount = data.reduce((max, obj) => (obj.ticketAmount > max ? obj.ticketAmount : max), 0)

      const buyInPayload = {
        min: 0,
        max: maxTicketAmount
      }
      self.setPastBuyInValues(buyInPayload)
      const filterPayload = { ...self.pastFilters, [MY_TICKETS_FILTER_TYPE.BUY_IN]: buyInPayload }
      self.setPastFilters(filterPayload)
    } catch (error) {
      Logger.error(`MyTicketsV2Store::getPastTickets - Error in fetching Past Tickets: ${error}`, error)
    }
  }),

  updateTicketRefundStatus: flow(function *(payload: PostTicketRefundProps) {
    try {
      const response = yield Api.postTicketRefundV2(payload)
      const data = (
        response?.msg && typeof response?.msg === 'object' ? Object.values(response?.msg)[0] : null
      ) as MyTicketsGroupTicketType | null

      if (!data) {
        throw new Error('Invalid ticket data in response')
      }

      const ticketIndex = self.activeTickets.findIndex((ticket: MyTicketsGroupTicketType) => ticket.ticketGroupId === data.ticketGroupId)

      if (ticketIndex !== -1) {
        const updatedTickets = [...self.activeTickets]
        updatedTickets[ticketIndex] = data
        self.setActiveTickets(updatedTickets)
      }

      return { status: 'success', ticketData: data }
    } catch (error) {
      Logger.error(`MyTicketsV2Store::updateTicketRefundStatus - Error in updating Refund Data: ${error}`, error)
      return { status: 'failure', ticketData: {} as MyTicketsGroupTicketType }
    }
  }),

  getOtherTourneyList: flow(function *(ticketAmount: number) {
    try {
      const payload = { ticketAmount, buildType: getBuildType() }
      const response = yield Api.getTicketOtherTourneyList(payload)
      return response?.msg.tournamentList
    } catch (error) {
      Logger.error(`MyTicketsV2Store::getOtherTourneyList - Error in fetching Other Tournaments: ${error}`, error)
      return []
    }
  })
})

const filterActions = (self) => ({
  setPastTicketsFilter: (filters: SelectedFilters): void => {
    self.setPastFilters(filters)
  },
  setActiveTicketsFilter: (filters: SelectedFilters): void => {
    self.setActiveFilters(filters)
  },
  resetActiveTicketsFilter: (): void => {
    const filterPayload = { ...DEFAULT_ACTIVE_FILTERS, [MY_TICKETS_FILTER_TYPE.BUY_IN]: { ...self.activeBuyInValues } }
    self.setActiveFilters(filterPayload)
  },
  resetPastTicketsFilter: (): void => {
    const filterPayload = { ...DEFAULT_PAST_FILTERS, [MY_TICKETS_FILTER_TYPE.BUY_IN]: { ...self.pastBuyInValues } }
    self.setPastFilters(filterPayload)
  }
})

const updateActions = (self) => ({
  setError: (error: string): void => {
    self.error = error
  },
  setExpiredNudgeId: (val: number): void => {
    self.lastExpiredNudgeId = val
  },
  setActiveTickets: (tickets: MyTicketsActiveTicketGroup[]): void => {
    self.activeTickets = [...tickets]
  },
  setPastTickets: (tickets: MyTicketsGroupTicketType[]): void => {
    self.pastTickets = [...tickets]
  },
  setActiveFilters: (filters: SelectedFilters): void => {
    self.activeFilters = { ...self.activeFilters, ...filters }
  },
  setPastFilters: (filters: SelectedFilters): void => {
    self.pastFilters = { ...self.pastFilters, ...filters }
  },
  setActiveTicketDetailId: (val: boolean): void => {
    self.activeTicketDetailId = val
  },
  updateExpiringTicketNudge: (val: boolean): void => {
    self.showExpiringTicketNudge = val
  },
  updateNewTicketNudge: (val: boolean): void => {
    self.showNewTicketNudge = val
  },
  setActiveTab: (tab: MY_TICKETS_ACTIVE_TAB): void => {
    self.activeTab = tab
  },
  updateRefundableInfoCount: (): void => {
    self.refundableInfoCount += 1
  },
  reset: (): void => {
    self.activeTickets = []
    self.pastTickets = []
    self.showExpiringTicketNudge = false
    self.showNewTicketNudge = false
    self.activeTab = MY_TICKETS_ACTIVE_TAB.CURRENT
    self.error = null
    self.activeFilters = cloneDeep(DEFAULT_ACTIVE_FILTERS)
    self.pastFilters = cloneDeep(DEFAULT_PAST_FILTERS)
    self.refundableInfoCount = 0
    self.ticketHistoryNudgeCount = 0
    self.searchTerm = ''
    self.activeTicketDetailId = false
    self.showPastTicketButton = false
    self.activeBuyInValues = cloneDeep(DEFAULT_BUY_IN)
    self.pastBuyInValues = cloneDeep(DEFAULT_BUY_IN)
    self.lastExpiredNudgeId = 0
  },
  updateTicketHistoryNudgeCount: (): void => {
    self.ticketHistoryNudgeCount += 1
  },
  updateTicketHistoryBadge: (val: boolean): void => {
    self.showTicketHistoryBadge = val
  },
  updateTicketHistoryNudge: (val: boolean): void => {
    self.showTicketHistoryNudge = val
  },
  setSearchTerm: (value: string): void => {
    self.searchTerm = value
  },
  updatePastTicketButton: (val: boolean): void => {
    self.showPastTicketButton = val
  },

  setActiveBuyInValues: (val: BuyInValueProps): void => {
    self.activeBuyInValues = { ...val }
  },
  setPastBuyInValues: (val: BuyInValueProps): void => {
    self.pastBuyInValues = { ...val }
  }
})

export const UserTicketsV2Modal = types
  .model('UserTicketsV2')
  .extend(withRootStore)
  .props({
    refundableInfoCount: types.optional(types.number, 0),
    ticketHistoryNudgeCount: types.optional(types.number, 0),
    showTicketHistoryBadge: types.optional(types.boolean, false),
    showTicketHistoryNudge: types.optional(types.boolean, false),
    lastExpiredNudgeId: types.optional(types.number, 0),
    showExpiringTicketNudge: types.optional(types.boolean, false),
    showNewTicketNudge: types.optional(types.boolean, false)
  })
  .volatile(() => ({
    searchTerm: '',
    activeTab: MY_TICKETS_ACTIVE_TAB.CURRENT,
    isLoading: false,
    error: null,
    activeTickets: [] as MyTicketsActiveTicketGroup[],
    pastTickets: [] as MyTicketsGroupTicketType[],
    activeFilters: DEFAULT_ACTIVE_FILTERS,
    pastFilters: DEFAULT_PAST_FILTERS,
    activeTicketDetailId: false,
    showPastTicketButton: false,
    activeBuyInValues: cloneDeep(DEFAULT_BUY_IN),
    pastBuyInValues: cloneDeep(DEFAULT_BUY_IN)
  }))
  .views((self) => ({
    get activeFilterCount(): number {
      let count = 0
      if (self.activeFilters[MY_TICKETS_FILTER_TYPE.DATE_RANGE] !== DEFAULT_ACTIVE_FILTERS[MY_TICKETS_FILTER_TYPE.DATE_RANGE]) count++
      if (self.activeFilters[MY_TICKETS_FILTER_TYPE.SOURCE] !== DEFAULT_ACTIVE_FILTERS[MY_TICKETS_FILTER_TYPE.SOURCE]) count++
      if (self.activeFilters[MY_TICKETS_FILTER_TYPE.TYPE] !== DEFAULT_ACTIVE_FILTERS[MY_TICKETS_FILTER_TYPE.TYPE]) count++
      if (self.activeFilters[MY_TICKETS_FILTER_TYPE.SORT] !== DEFAULT_ACTIVE_FILTERS[MY_TICKETS_FILTER_TYPE.SORT]) count++
      if (
        self.activeFilters[MY_TICKETS_FILTER_TYPE.BUY_IN]?.max !== self.activeBuyInValues.max ||
        self.activeFilters[MY_TICKETS_FILTER_TYPE.BUY_IN]?.min !== self.activeBuyInValues.min
      )
        count++

      return count
    },

    get activeFilteredTickets(): MyTicketsActiveTicketGroup[] {
      const typeFilter = self.activeFilters[MY_TICKETS_FILTER_TYPE.TYPE]
      const sourceFilter = self.activeFilters[MY_TICKETS_FILTER_TYPE.SOURCE]
      const buyInFilter = self.activeFilters[MY_TICKETS_FILTER_TYPE.BUY_IN]
      const dateFilter = self.activeFilters[MY_TICKETS_FILTER_TYPE.DATE_RANGE]
      const searchText = self.activeFilters[MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]
      const sortFilter = self.activeFilters[MY_TICKETS_FILTER_TYPE.SORT]

      let filteredActiveTickets = self.activeTickets

      if (typeFilter && typeFilter !== DEFAULT_ACTIVE_FILTERS[MY_TICKETS_FILTER_TYPE.TYPE]) {
        if (typeFilter === MY_TICKETS_TICKET_TYPE.REFUNDABLE) {
          filteredActiveTickets = filteredActiveTickets.filter((group) => group.isRefundable)
        } else if (typeFilter === MY_TICKETS_TICKET_TYPE.NON_REFUNDABLE) {
          filteredActiveTickets = filteredActiveTickets.filter((group) => !group.isRefundable)
        }
      }

      if (sourceFilter && sourceFilter !== DEFAULT_ACTIVE_FILTERS[MY_TICKETS_FILTER_TYPE.SOURCE]) {
        filteredActiveTickets = filteredActiveTickets.filter((group) => group.source === sourceFilter)
      }

      if (
        buyInFilter &&
        (buyInFilter[MY_TICKETS_FILTER_TYPE.BUY_IN]?.max !== self.activeBuyInValues.max ||
          buyInFilter[MY_TICKETS_FILTER_TYPE.BUY_IN]?.min !== self.activeBuyInValues.min)
      ) {
        filteredActiveTickets = filteredActiveTickets.filter(
          (group) => group.ticketAmount <= buyInFilter.max && group.ticketAmount >= buyInFilter.min
        )
      }

      if (dateFilter && dateFilter !== DEFAULT_ACTIVE_FILTERS[MY_TICKETS_FILTER_TYPE.DATE_RANGE]) {
        filteredActiveTickets = filteredActiveTickets.filter(
          (group) =>
            (self.activeFilters?.fromDate ? group.startTime > Number(self.activeFilters.fromDate) : true) &&
            (self.activeFilters?.toDate ? group.startTime < Number(self.activeFilters.toDate) : true)
        )
      }

      if (searchText) {
        filteredActiveTickets = filteredActiveTickets.filter((ticket) => ticket.title?.toLowerCase().includes(searchText.toLowerCase()))
      }

      if (sortFilter && sortFilter !== DEFAULT_ACTIVE_FILTERS[MY_TICKETS_FILTER_TYPE.SORT]) {
        const comparator = sortComparators[sortFilter]
        if (comparator) {
          filteredActiveTickets = filteredActiveTickets.sort(comparator)
        }
      }

      return filteredActiveTickets
    },

    get pastFilterCount(): number {
      let count = 0

      const dateRange = self.pastFilters[MY_TICKETS_FILTER_TYPE.DATE_RANGE]
      const source = self.pastFilters[MY_TICKETS_FILTER_TYPE.SOURCE]
      const type = self.pastFilters[MY_TICKETS_FILTER_TYPE.TYPE]
      const sort = self.pastFilters[MY_TICKETS_FILTER_TYPE.SORT]

      if (dateRange !== DEFAULT_PAST_FILTERS[MY_TICKETS_FILTER_TYPE.DATE_RANGE]) count++
      if (source !== DEFAULT_PAST_FILTERS[MY_TICKETS_FILTER_TYPE.SOURCE]) count++
      if (type !== DEFAULT_PAST_FILTERS[MY_TICKETS_FILTER_TYPE.TYPE]) count++
      if (sort !== DEFAULT_PAST_FILTERS[MY_TICKETS_FILTER_TYPE.SORT]) count++

      const buyIn = self.pastFilters[MY_TICKETS_FILTER_TYPE.BUY_IN] || {}

      if (buyIn.max !== self.pastBuyInValues.max || buyIn.min !== self.pastBuyInValues.min) {
        count++
      }

      return count
    },

    get pastFilteredTickets(): MyTicketsGroupTicketType[] {
      const typeFilter = self.pastFilters[MY_TICKETS_FILTER_TYPE.TYPE]
      const sourceFilter = self.pastFilters[MY_TICKETS_FILTER_TYPE.SOURCE]
      const buyInFilter = self.pastFilters[MY_TICKETS_FILTER_TYPE.BUY_IN]
      const dateFilter = self.pastFilters[MY_TICKETS_FILTER_TYPE.DATE_RANGE]
      const searchText = self.pastFilters[MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]
      const sortFilter = self.pastFilters[MY_TICKETS_FILTER_TYPE.SORT]

      let filteredPastTickets = self.pastTickets

      if (typeFilter && typeFilter !== DEFAULT_PAST_FILTERS[MY_TICKETS_FILTER_TYPE.TYPE]) {
        if (typeFilter === MY_TICKETS_TICKET_TYPE.REFUNDED) {
          filteredPastTickets = filteredPastTickets.filter((group) => group.refundedTicketCount)
        } else if (typeFilter === MY_TICKETS_TICKET_TYPE.USED) {
          filteredPastTickets = filteredPastTickets.filter((group) => group.usedTicketCount)
        } else if (typeFilter === MY_TICKETS_TICKET_TYPE.EXPIRED) {
          filteredPastTickets = filteredPastTickets.filter((group) => group.expiredTicketCount)
        }
      }

      if (sourceFilter && sourceFilter !== DEFAULT_PAST_FILTERS[MY_TICKETS_FILTER_TYPE.SOURCE]) {
        filteredPastTickets = filteredPastTickets.filter((group) => group.source === sourceFilter)
      }
      if (
        buyInFilter &&
        (buyInFilter[MY_TICKETS_FILTER_TYPE.BUY_IN]?.max !== self.pastBuyInValues.max ||
          buyInFilter[MY_TICKETS_FILTER_TYPE.BUY_IN]?.min !== self.pastBuyInValues.min)
      ) {
        filteredPastTickets = filteredPastTickets.filter(
          (group) => group.ticketAmount <= buyInFilter.max && group.ticketAmount >= buyInFilter.min
        )
      }

      if (dateFilter && dateFilter !== DEFAULT_PAST_FILTERS[MY_TICKETS_FILTER_TYPE.DATE_RANGE]) {
        filteredPastTickets = filteredPastTickets.filter(
          (group) =>
            (self.pastFilters?.fromDate ? group.ticketExpiryTimestamp > Number(self.pastFilters.fromDate) : true) &&
            (self.pastFilters?.toDate ? group.ticketExpiryTimestamp < Number(self.pastFilters.toDate) : true)
        )
      }

      if (searchText) {
        filteredPastTickets = filteredPastTickets.filter((ticket) => ticket.title?.toLowerCase().includes(searchText.toLowerCase()))
      }

      if (sortFilter && sortFilter !== DEFAULT_PAST_FILTERS[MY_TICKETS_FILTER_TYPE.SORT]) {
        const comparator = sortComparators[sortFilter]
        if (comparator) {
          filteredPastTickets = filteredPastTickets.sort(comparator)
        }
      }

      return filteredPastTickets
    }
  }))
  .actions(updateActions)
  .actions(ticketActions)
  .actions(filterActions)
