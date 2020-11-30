import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class PostPaymentDeposit implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch payment gateway data
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const result = await ApiService.getInstance().post(
      `${API_PATH.POST_PAYMENT_DEPOSIT}`,
      payload,
      undefined,
      this.transformResponse,
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    return response
  }
}
