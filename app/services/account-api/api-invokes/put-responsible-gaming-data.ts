import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class PutResponsibleGamingData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch poker break data
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const result = await ApiService.getInstance().put(
      API_PATH.CHANGE_POKER_BREAK,
      payload,
      config.ACCOUNT_API,
    )
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
