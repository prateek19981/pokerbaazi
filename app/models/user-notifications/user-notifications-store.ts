import { flow, types } from 'mobx-state-tree'

import { SNACKBAR_STATUS } from '@constants'
import { Api, Logger } from '@services'

import { withRootStore } from '../../models/extensions/with-root-store'

const notificationActions = (self) => ({
  showNotificationError: (data) => {
    if (self.rootStore.NavigationState.currentRouteName === 'UserNotifications') {
      self.rootStore.ToasterStore.showSnackbar(data)
    }
  },

  clearNotifications: flow(function* () {
    try {
      const resData = yield Api.clearUserNotifications()
      if (resData.msg) {
        self.notifications = []
        self.totalNotifications = 0
      }
    } catch (error) {
      const snackbarData = { status: SNACKBAR_STATUS.ERROR, error: 'accountApi.userNotificationsFailed' }
      Logger.log(`Clear notifications error: ${JSON.stringify({ ErrorOnClearingNotifications: snackbarData, error })}`)
      self.showNotificationError(snackbarData)
    }
  }),

  getNotificationsStatus: flow(function* () {
    try {
      const data = yield Api.getUserNotificationsStatus()
      self.isNewNotificationsAvailable = data?.msg?.isNewNotificationsAvailable || false
    } catch (error) {
      Logger.log(`Error in getNotificationsStatus:${JSON.stringify(error)}`)
    }
  }),

  getNotifications: flow(function* (increaseOffset = false) {
    try {
      if (!increaseOffset || self.totalNotifications > self.notifications.length) {
        const params = { offset: 0, limit: 10 }

        if (increaseOffset) params.offset = self.notificationOffset + 1

        const data = yield Api.getUserNotifications(params)
        const { notifications, totalNotifications } = data?.msg || {}
        if (notifications) {
          self.notifications = increaseOffset ? [...self.notifications, ...notifications] : notifications
          self.totalNotifications = totalNotifications
          self.notificationOffset = params.offset
        } else {
          const snackbarData = { status: SNACKBAR_STATUS.ERROR, error: 'accountApi.userNotificationsFailed' }
          Logger.log(`Get notifications error: ${JSON.stringify({ ErrorOnGettingNotifications: snackbarData })}`)
        }
      }
    } catch (error) {
      const snackbarData = { status: SNACKBAR_STATUS.ERROR, error: 'accountApi.userNotificationsFailed' }
      Logger.error(`Get notifications error: ${JSON.stringify({ ErrorOnGettingNotifications: snackbarData })}`, error)
      self.showNotificationError(snackbarData)
    }
  }),

  markNotificationRead: flow(function* () {
    try {
      if (self.notifications?.length) {
        const notificationIds = []
        self.notifications.forEach((notification) => {
          if (notification.readStatus === 0) {
            notificationIds.push(notification.notificationUserId)
          }
        })
        if (notificationIds.length) {
          const params = { notification_user_ids: notificationIds }
          yield Api.markUserNotificationsRead(params)
        }
      }
    } catch (error) {
      const snackbarData = { status: SNACKBAR_STATUS.ERROR, error: 'accountApi.userNotificationsFailed' }
      Logger.error(`Mark notification read: ${JSON.stringify({ ErrorOnMarkingNotifications: snackbarData })}`, error)
      self.showNotificationError(snackbarData)
    }
  }),
})

export const UserNotificationsModel = types
  .model('UserNotifications')
  .extend(withRootStore)
  .actions(notificationActions)
  .volatile(() => ({
    notifications: [],
    totalNotifications: 0,
    notificationOffset: 0,
    isNewNotificationsAvailable: false,
  }))
