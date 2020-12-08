import { types, flow } from 'mobx-state-tree'

import { Api } from '../../services/account-api/network/api'
import { DialogModel, SnackbarModel, SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { setAuthToken } from '../../services/account-api/utils'
import { useStores } from '@models'

const UserNotificationsDataStore = types.model('UserNotificationsDataStore', {
  title: types.string,
  description: types.string,
  date: types.string,
  type: types.number
})
const UserNotificationsStore = types
  .model('UserNotificationsStore', {
    notifications: types.maybeNull(types.array(UserNotificationsDataStore)),
    snackbars: types.map(SnackbarModel),
    dialogs: types.map(DialogModel),
  })
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      console.log(screenId, status, header, message, note, buttons)
      self.dialogs.put({ id: screenId, status, header, message, note }).addDialogButtons(buttons || [])
    }
    const hideDialog = (screenId: string) => {
      self.dialogs.delete(screenId)
    }
    const updateNotifications = (result) => {
      console.log("in updateNotifications: ", result)
      self.notifications = result
    }
    const clearNotifications = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const resData = yield Api.clearUserNotifications()
        self.isLoading = false
        if (resData.msg) {
          updateNotifications([])
        }
      } catch (error) {
        self.isLoading = false
        self.snackbars.put({
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.userNotificationsFailed',
        })
        // console.log('account-api-invokes.getCashierBalances.failed')
      }
    })

    const getNotifications = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const data = yield Api.getUserNotifications()
        self.isLoading = false
        if (data.msg) {
          updateNotifications(data.msg)
          self.snackbars.put({
            id: screenId,
            status: SnackbarStatusEnum.SUCCESS,
            error: '',
          })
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

    return { getNotifications, clearNotifications, clearRequests, removeRequest, showDialog, hideDialog }
  })
export default UserNotificationsStore
