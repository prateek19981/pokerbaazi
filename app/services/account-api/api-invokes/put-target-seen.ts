import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class PutTargetSeen implements BaseApiHandler {
  /**
   * Function to invoke POST API to update user details
   */
  async invoke(params): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().put(`${API_PATH.TARGET_SEEN}?${queryString}`, {})
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

}
