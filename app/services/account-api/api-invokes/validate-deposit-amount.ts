import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_ENDPOINTS, API_PATH } from '../network/api-constants'

export class ValidateDepositAmount implements BaseApiHandler {
  /**
   * Function to invoke GET API to check the deposit amount
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(
      API_PATH.VALIDATE_DEPOSIT_AMOUNT,
      payload,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
