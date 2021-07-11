import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'

export class PostClaimPracticeChips implements BaseApiHandler {
  /**
   * Function to invoke PUT account-api-invokes to put practice chips
   */
  async invoke(): Promise<APIResult> {
    const result = await ApiService.getInstance().post(API_PATH.CLAIM_PRACTICE_CHIPS, null)
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
