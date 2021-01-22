import { types, flow, IMSTArray, IModelType } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogModel, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { setAuthToken } from '../../services/account-api/utils'
import { useStores } from '@models'
import { get } from 'lodash'
import { UserTicketsModel, UserTicketsData, UserPastTicketsData } from './user-tickets-data'

const UserTicketsStore = types
  .model('UserTicketsStore')
  .props({
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isLoading: true,
    /** @param tournaments: {UserTicketsModel} */
    tournaments: {},
    /** @param pastTickets: {UserPastTicketsData[]} */
    pastTickets: [],
    /** @param usedPastTickets: {UserPastTicketsData[]} */
    usedPastTickets: [],
    /** @param expiredPastTickets: {UserPastTicketsData[]} */
    expiredPastTickets: [],
    /** total no of records in upcoming tickets */
    totalUpcomingRecords: 0,
    /** total no of records in past tickets */
    totalPastRecords: 0,
    /** flag to determine if loadmore request need to send */
    filterFlag: true
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }
    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }
    const updateTickets = (result: any, reset: boolean) => {
      const { tournamentList, totalRecords } = result
      self.totalUpcomingRecords = totalRecords
      if (reset) self.tournaments = {}
      for (const id in tournamentList) {
        self.tournaments[id] = { ...tournamentList[id] }
      }
    }
    const updatePastTickets = (result: any, reset: boolean) => {
      const { ticketList, totalRecords } = result
      self.totalPastRecords = totalRecords
      if (reset) {
        self.filterFlag = true
        self.pastTickets = Object.values(ticketList)
      } else {
        if (ticketList.length < 10) self.filterFlag = false
        self.pastTickets = [...self.pastTickets, ...Object.values(ticketList)]
      }
      self.usedPastTickets = []
      self.expiredPastTickets = []
      self.pastTickets.forEach((item) => {
        if (item.used)
          self.usedPastTickets.push(item)
      })
      self.pastTickets.forEach((item) => {
        if (!item.used)
          self.expiredPastTickets.push(item)
      })
      // console.log("self.pastTickets: ", JSON.stringify(self.pastTickets))
      // console.log(self.usedPastTickets)
      // console.log(self.expiredPastTickets) */
    }
    const getTicketDataById = (id: string) => {
      return self.tournaments[id]
    }
    const getUserTickets = flow(function* (screenId: string, type = 'upcoming', offset = 0, limit = 10) {
      try {
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const params = [
          { key: 'type', value: type },
          { key: 'offset', value: offset },
          { key: 'limit', value: limit },
          { key: 'sub_type', value: 'app' },
        ]
        const data = yield Api.getUserTickets(params)
        self.isLoading = false
        if (data.msg) {
          if (type === 'upcoming')
            updateTickets(data.msg, offset === 0)
          else
            updatePastTickets(data.msg, offset === 0)
        } else {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.userTicketFailed',
          })
        }
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.userTicketFailed',
        })
      }
    })

    const resetData = () => {
      self.tournaments = {}
      self.pastTickets = []
      self.usedPastTickets = []
      self.expiredPastTickets = []
    }
    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return {
      getUserTickets,
      getTicketDataById,
      clearRequests,
      removeRequest,
      showDialog,
      hideDialog,
      resetData
    }
  })
export default UserTicketsStore
