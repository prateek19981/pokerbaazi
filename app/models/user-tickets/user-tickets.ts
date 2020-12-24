import { types, flow, IMSTArray, IModelType } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogModel, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { setAuthToken } from '../../services/account-api/utils'
import { useStores } from '@models'
import { TransactionData } from '../wallet-transaction-old/wallet-transaction-data-store'
import { get } from 'lodash'
import { UserTicketsModel } from './user-tickets-data'

const UserTicketsStore = types
  .model('UserTicketsStore')
  .props({
    tournaments: types.map(UserTicketsModel),
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      // console.log(screenId, status, header, message, note, buttons)
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }
    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }
    const updateTickets = (result) => {
      for (const id in result) {
        self.tournaments.set((id), result[id])
      }
    }
    const getTicketDataById = (id: string) => {
      return self.tournaments.get(id)
    }
    const getUserTickets = flow(function* (screenId: string, type = 'upcoming', offset = 0, limit = 10) {
      try {
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const params = [
          { key: 'type', value: type },
          { key: 'offset', value: offset },
          { key: 'limit', value: limit },
        ]
        const data = yield Api.getUserTickets(params)
        self.isLoading = false
        if (data.msg) {
          updateTickets(data.msg)
        } else {
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.userNotificationsFailed',
          })
        }
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.userNotificationsFailed',
        })
      }
    })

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
    }
  })
export default UserTicketsStore
