import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class PostCliamPracticeChips implements BaseApiHandler {
  /**
   * Function to invoke PUT account-api-invokes to put practice chips
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().post(
      API_PATH.CLAIM_PRACTICE_CHIPS,
      null,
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
