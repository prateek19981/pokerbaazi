import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class MarkUserNotificationsRead implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user notifications
   */
  async invoke(params): Promise<DefaultResult> {
    const result = await ApiService.getInstance().put(
      API_PATH.MARK_USER_NOTIFICATIONS_READ,
      params,
      API_ENDPOINTS.PB_API_ENDPOINT,
      this.transformResponse,
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    return response.data
  }
}
