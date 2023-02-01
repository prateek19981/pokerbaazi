import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostProfileUpdateExperiencedUser implements BaseApiHandler {
  /**
   * Function to invoke POST API to update experienced user
   */
  async invoke(payload): Promise<DefaultResult> {
    const queryString = `is_experienced_user=${payload.isExperiencedUser}`
    const result = await ApiService.getInstance().post(`${API_PATH.RETRIEVE_PROFILE}?${queryString}`, payload)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
