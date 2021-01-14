import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult, ObjectInterface } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class PostPaymentDeposit implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch payment gateway data
   */
  async invoke(payload: ObjectInterface): Promise<APIResult> {
    const result = await ApiService.getInstance().post(API_PATH.POST_PAYMENT_DEPOSIT, payload, {
      baseURL: config.ACCOUNT_MOCK_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    return response
  }
}
