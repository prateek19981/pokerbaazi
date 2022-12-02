import { types, flow } from 'mobx-state-tree'

import { INITIAL_PAGE_NUM, RECORD_LIMIT, SNACKBAR_STATUS } from '@constants'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

export const UserTicketsConstants = {
  DEFAULT_OFFSET: 0,
  INCREASED_OFFSET: 50,
  DEFAULT_LIMIT: 50,
  STANDARD_LIMIT: 10,
}

export const UserTicketsModel = types
  .model('UserTickets')
  .extend(withRootStore)
  .volatile(() => ({
    offset: {},
    showFilters: false,
    tournaments: {},
    pastTickets: [],
    totalCurrentRecords: 0,
    totalPastRecords: 0,
    personalisedTargetTickets: [],
    isLoadingPersonalisedTargetTickets: false,
    totalRecords: 0
  }))
  .actions((self) => ({
    updateTickets: (result: any, reset: boolean) => {
      const { tournamentList, totalRecords } = result
      self.totalCurrentRecords = totalRecords
      if (reset) self.tournaments = {}
      for (const id in tournamentList) {
        self.tournaments[id] = { ...tournamentList[id] }
      }
    },
    getTicketDataById: (id: string) => {
      return self.tournaments[id]
    },

    updatePastTickets: (result: any, reset: boolean, ticketType: string) => {
      const { ticketList, totalRecords } = result
      if (ticketType === 'pastTickets') self.showFilters = totalRecords > 0
      self.totalPastRecords = totalRecords
      if (reset) {
        self.pastTickets = Object.values(ticketList)
      } else {
        self.pastTickets = [...self.pastTickets, ...Object.values(ticketList)]
      }
    },

    updatePersonalisedTicketsData: (result: any, reset: boolean) => {
      self.personalisedTargetTickets = result
    },

    resetData: () => {
      self.tournaments = {}
      self.pastTickets = []
    }
  }))

  .actions((self) => ({

    getUserTickets: flow(function* (screenId: string, type = 'upcoming', offset = 0, ticketType = '') {
      try {
        if (offset === 0) {
          self.offset[screenId] = offset
        } else {
          self.offset[screenId] = (self.offset[screenId] || 0) + offset
        }
        const params = [
          { key: 'type', value: type },
          { key: 'offset', value: self.offset[screenId] },
          { key: 'limit', value: UserTicketsConstants.STANDARD_LIMIT },
          { key: 'sub_type', value: 'app' }
        ]

        if (ticketType === 'used' || ticketType === 'expired') params.push({ key: 'ticket_type', value: ticketType })

        const data = yield Api.getUserTickets(params)
        if (data.msg) {
          if (type === 'upcoming')
            self.updateTickets(data.msg, self.offset[screenId] === 0)
          else
            self.updatePastTickets(data.msg, self.offset[screenId] === 0, ticketType)
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SNACKBAR_STATUS.ERROR,
            error: 'accountApi.userTicketFailed',
          })
        }
      } catch (error) {
        self.rootStore.showApiError({ error, defaultError: 'userTicketFailed', sentryLogText: 'getUserTickets' })
      }
    }),
    getPersonalisedTargetTickets: flow(function* (screenId: string, type = 'past', source:'personalized_target', pageNum?: number) {
      try {
        self.isLoadingPersonalisedTargetTickets = true
        const params = [
          { key: 'type', value: type },
          { key: 'ticket_source', value: source },
          { key: 'sub_type', value: 'app' },
          { key: 'limit', value: RECORD_LIMIT },
          { key: 'offset', value: pageNum }
        ]
        const data = yield Api.getPersonalisedTargetTickets(params)
        const { tickets, totalRecords } = data.msg
        let updatedTicketList = []
        if (pageNum === INITIAL_PAGE_NUM) {
          updatedTicketList = tickets
        } else {
          updatedTicketList = [...self.personalisedTargetTickets, ...tickets]
        }
        self.personalisedTargetTickets = updatedTicketList
        self.totalRecords = totalRecords
        self.isLoadingPersonalisedTargetTickets = false
        return data.msg
      } catch (error) {
        self.isLoadingPersonalisedTargetTickets = false
        self.rootStore.showApiError({ error, defaultError: 'userTicketFailed', sentryLogText: 'getUserTickets' })
      }
    })
  }))

export type UserTicketsStoreType = typeof UserTicketsModel.Type;
