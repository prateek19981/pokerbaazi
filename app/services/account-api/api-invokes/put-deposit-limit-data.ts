import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class PutDepositLimitData implements BaseApiHandler {
  /**
   * Function to invoke PUT account-api-invokes to put deposit limit data
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const result = await ApiService.getInstance().put(
      API_PATH.CHANGE_DEPOSIT_LIMIT,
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
