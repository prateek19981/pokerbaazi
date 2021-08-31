import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetUserNotificationsStatus implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user notifications
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance()
      .get(API_PATH.RETRIEVE_USER_NOTIFICATIONS_STATUS, {
        transformResponse: this.transformResponse
      })
    const { data = [], kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const result = {
      isNewNotificationsAvailable: false
    }
    if (response?.data) {
      result.isNewNotificationsAvailable = response.data.unread_notification_status > 0
    }
    return result
  }
}
