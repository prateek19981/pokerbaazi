import { Sentry } from '@services'
import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { UserTicketsConstants } from './user-tickets-data'
import { withRootStore } from '../../models/extensions/with-root-store'

const UserTicketsStore = types
  .model('UserTicketsStore')
  .extend(withRootStore)
  .props({})
  .volatile(() => ({
    /** @param to use for different offset each time invoking api */
    offset: {},
    /** variable to show filters */
    showFilters: false,
    /** @param tournaments: {UserTicketsModel} */
    tournaments: {},
    /** @param pastTickets: {UserPastTicketsData[]} */
    pastTickets: [],
    /** total no of records in upcoming tickets */
    totalCurrentRecords: 0,
    /** total no of records in past tickets */
    totalPastRecords: 0,
  }))
  .actions((self) => {

    const updateTickets = (result: any, reset: boolean) => {
      const { tournamentList, totalRecords } = result
      self.totalCurrentRecords = totalRecords
      if (reset) self.tournaments = {}
      for (const id in tournamentList) {
        self.tournaments[id] = { ...tournamentList[id] }
      }
    }

    const updatePastTickets = (result: any, reset: boolean, ticketType: string) => {
      const { ticketList, totalRecords } = result
      if (ticketType === 'pastTickets') self.showFilters = totalRecords > 0
      self.totalPastRecords = totalRecords
      if (reset) {
        self.pastTickets = Object.values(ticketList)
      } else {
        self.pastTickets = [...self.pastTickets, ...Object.values(ticketList)]
      }
      // console.log("self.pastTickets: ", JSON.stringify(self.pastTickets))
      // console.log(self.usedPastTickets)
      // console.log(self.expiredPastTickets) */
    }

    const getTicketDataById = (id: string) => {
      return self.tournaments[id]
    }

    const getUserTickets = flow(function* (screenId: string, type = 'upcoming', offset = 0, ticketType = '') {
      try {
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        if (offset === 0) {
          self.offset[screenId] = offset
        } else {
          self.offset[screenId] = self.offset[screenId] + offset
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
            updateTickets(data.msg, self.offset[screenId] === 0)
          else
            updatePastTickets(data.msg, self.offset[screenId] === 0, ticketType)
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.userTicketFailed',
          })
        }
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.userTicketFailed',
        }
        Sentry.log(`Get user tickets error: ${{ error: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    const resetData = () => {
      self.tournaments = {}
      self.pastTickets = []
    }

    return {
      getUserTickets,
      getTicketDataById,
      resetData
    }
  })
export default UserTicketsStore
