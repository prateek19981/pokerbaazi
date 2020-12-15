/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class PostAddCash implements BaseApiHandler {
  /**
   * Function to invoke POST API to add cash
   */
  async invoke(payload): Promise<APIResult> {
    const result = await ApiService.getInstance().post(
      `${API_PATH.DEPOSIT_PAYMENT}`,
      payload,
      API_ENDPOINTS.PB_API_ENDPOINT
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
