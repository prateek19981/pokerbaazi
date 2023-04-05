import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'
import { config } from '@config'
import { API_OK, API_PATH } from '../network/api-constants'

export class ValidateDepositAmount implements BaseApiHandler {
  /**
   * Function to invoke GET API to check the deposit amount
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.VALIDATE_DEPOSIT_AMOUNT, payload, {
      baseURL: config.TRANSACTION_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse = ({ response }) => {
    const { data } = response || {}
    return { customerId: data.customer_id || data.juspay_cust_id }
  }
}
