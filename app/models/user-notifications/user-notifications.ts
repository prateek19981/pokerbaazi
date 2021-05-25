import { flow, types } from 'mobx-state-tree'
import { Api } from '../../services/account-api/network/api'
import { SnackbarStatusEnum, typeOfDialogStatus } from '../constants'
import { NotificationData, NotificationDataType } from './user-notifications-data-store'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Sentry } from '@services'

const UserNotificationsStore = types
  .model('UserNotificationsStore')
  .props({
    notifications: types.optional(types.array(NotificationData), []), // types.array(NotificationData),
    isNewNotificationsAvailable: types.boolean,
  }).extend(withRootStore)
  .volatile(() => ({
    isLoading: false,
    totalRecords: 0
  }))
  .actions((self) => {
    const showDialog = (screenId: string, status: typeOfDialogStatus, header?: string, message?: string, note?: string, buttons?: any) => {
      // console.log(screenId, status, header, message, note, buttons)
      self.rootStore.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
    }

    // formats the account-api-invokes response
    const getTransformedData = (list = []) => {
      if (list) {
        const dataList: Array<NotificationDataType> = []
        list.forEach((item) => {
          const {
            title = '',
            description = '',
            date = '',
            type = '',
            read_status: readStatus,
            notification_user_id: notificationUserId,
          } = item
          const formattedQuestion: NotificationDataType = {
            title,
            description,
            date,
            type,
            readStatus,
            notificationUserId,
          }
          dataList.push(formattedQuestion)
        })
        return dataList
      } else {
        return []
      }
    }
    const updateNotifications = (result, reset: boolean) => { // FIXME: Refactor this store
      if (reset) {
        self.notifications = result?.length ? result.map((item) => NotificationData.create(item)) : []
      } else {
        if (Array.isArray(result)) {
          self.notifications.push(...result.map((item) => NotificationData.create(item)))
        }
      }
    }

    const updateNotificationStatus = (data) => {
      self.isNewNotificationsAvailable = data.unread_notification_status > 0
    }

    const clearNotifications = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const resData = yield Api.clearUserNotifications()
        self.isLoading = false
        if (resData.msg) {
          updateNotifications([], true)
        }
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.userNotificationsFailed',
        }
        Sentry.log(`Clear notifications error: ${{ ErrorOnClearingNotifications: snackbarData }}`)
        self.isLoading = false
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })
    const markNotificationRead = flow(function* (screenId, data) {
      try {
        if (data.length > 0) {
          const params = {
            'notification_user_ids': data,
          }
          const resData = yield Api.markUserNotificationsRead(params)
        }
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.userNotificationsFailed',
        }
        Sentry.log(`Mark notification read: ${{ ErrorOnMarkingNotifications: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })
    const getNotificationsStatus = flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const resData = yield Api.getUserNotificationsStatus()
        self.isLoading = false
        if (resData.msg) {
          updateNotificationStatus(resData.msg)
        }
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.userNotificationsFailed',
        }
        self.isLoading = false
        Sentry.log(`Get notifications status error: ${{ ErrorOnGettingNotificationsStatus: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    const getNotifications = flow(function* (screenId: string, offset = 0, limit = 10) {
      try {
        self.isLoading = true
        self.rootStore.ToasterStore.showSnackbar({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const params = [
          { key: 'offset', value: offset },
          { key: 'limit', value: limit }
        ]
        const data = yield Api.getUserNotifications(params)
        self.isLoading = false
        if (data?.msg) {
          self.totalRecords = data.msg.total_records
          const transformedData = getTransformedData(data?.msg?.list) || []
          updateNotifications(transformedData, offset === 0)
        } else {
          self.rootStore.ToasterStore.showSnackbar({
            id: screenId,
            status: SnackbarStatusEnum.ERROR,
            error: 'accountApi.userNotificationsFailed',
          })
        }
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SnackbarStatusEnum.ERROR,
          error: 'accountApi.userNotificationsFailed',
        }
        self.isLoading = false
        Sentry.log(`Get notifications error: ${{ ErrorOnGettingNotifications: snackbarData }}`)
        self.rootStore.ToasterStore.showSnackbar(snackbarData)
      }
    })

    return {
      getNotifications,
      clearNotifications,
      getNotificationsStatus,
      markNotificationRead,
      showDialog,
    }
  })
export default UserNotificationsStore
