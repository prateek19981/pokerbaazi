import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetUserNotifications implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user notifications
   */
  async invoke(params: []): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance()
      .get(`${API_PATH.RETRIEVE_USER_NOTIFICATIONS}?${queryString}`, {
        transformResponse: this.transformResponse,
      })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const result = {
      notifications: [],
      totalNotifications: 0
    }

    if (response) {
      result.totalNotifications = response.data?.total_records || 0
      result.notifications = response.data?.list?.map(notification => ({
        title: notification.title,
        description: notification.description,
        date: notification.date,
        type: notification.type,
        readStatus: notification.read_status,
        notificationUserId: notification.notification_user_id,
      })) || []
    }

    return result
  }

}
