import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostAccountDetails implements BaseApiHandler {
  /**
   * Function to invoke POST API to update user account details
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.UPDATE_ACCOUNT_DETAILS, payload)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

}
