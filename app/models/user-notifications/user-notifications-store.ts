import { flow, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'

import { Api } from '../../services/account-api/network/api'
import { withRootStore } from '../../models/extensions/with-root-store'

export const UserNotificationsModel = types
  .model('UserNotifications')
  .extend(withRootStore)
  .volatile(() => ({
    notifications: [],
    isLoading: false,
    totalNotifications: 0,
    isNewNotificationsAvailable: false
  }))
  .actions((self) => ({
    showNotificationError: (data) => {
      if (self.rootStore.NavigationState.currentRouteName === 'UserNotifications') {
        self.rootStore.ToasterStore.showSnackbar(data)
      }
    }
  }))
  .actions((self) => ({
    clearNotifications: flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const resData = yield Api.clearUserNotifications()
        if (resData.msg) {
          self.notifications = []
          self.totalNotifications = 0
        }
        self.isLoading = false
      } catch (error) {
        const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.userNotificationsFailed' }
        Sentry.log(`Clear notifications error: ${JSON.stringify({ ErrorOnClearingNotifications: snackbarData })}`)
        self.isLoading = false
        self.showNotificationError(snackbarData)
      }
    }),

    getNotificationsStatus: flow(function* (screenId: string) {
      try {
        self.isLoading = true
        const data = yield Api.getUserNotificationsStatus()
        self.isNewNotificationsAvailable = data?.msg?.isNewNotificationsAvailable || false
        self.isLoading = false
      } catch (error) {
        // const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.userNotificationsFailed' }
        self.isLoading = false
        // Sentry.log(`Get notifications status error: ${JSON.stringify({ ErrorOnGettingNotificationsStatus: snackbarData })}`)
      }
    }),

    getNotifications: flow(function* (screenId: string, offset = 0, limit = 10) {
      try {
        self.isLoading = true
        const params = [
          { key: 'offset', value: offset },
          { key: 'limit', value: limit }
        ]
        const data = yield Api.getUserNotifications(params)
        if (data?.msg?.notifications) {
          self.notifications = offset ? [...self.notifications, ...data.msg.notifications] : data.msg.notifications
          self.totalNotifications = data.msg.totalNotifications
        } else {
          const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.userNotificationsFailed' }
          Sentry.log(`Get notifications error: ${JSON.stringify({ ErrorOnGettingNotifications: snackbarData })}`)
        }
        self.isLoading = false
      } catch (error) {
        self.isLoading = false
        const snackbarData = { id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.userNotificationsFailed' }
        Sentry.log(`Get notifications error: ${JSON.stringify({ ErrorOnGettingNotifications: snackbarData })}`)
        self.showNotificationError(snackbarData)
      }
    }),

    markNotificationRead: flow(function* (screenId, data) {
      try {
        if (data.length > 0) {
          const params = {
            'notification_user_ids': data,
          }
          yield Api.markUserNotificationsRead(params)
        }
      } catch (error) {
        const snackbarData = {
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.userNotificationsFailed',
        }
        Sentry.log(`Mark notification read: ${JSON.stringify({ ErrorOnMarkingNotifications: snackbarData })}`)
        self.showNotificationError(snackbarData)
      }
    })

  }))

export type UserNotificationStoreType = typeof UserNotificationsModel.Type;
