/* eslint-disable camelcase */
import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class PostProfileDetails implements BaseApiHandler {
  /**
   * Function to invoke POST API to update user details
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(
      `${API_PATH.RETRIEVE_PROFILE}`,
      payload,
      API_ENDPOINTS.PB_API_ENDPOINT
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
