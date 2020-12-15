import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class GetUserNotificationsStatus implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user notifications
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(
      API_PATH.RETRIEVE_USER_NOTIFICATIONS_STATUS,
      API_ENDPOINTS.PB_API_ENDPOINT
    )
    const { data = [], kind = '' } = result
    return { kind, msg: data.response.data }
  }
}
