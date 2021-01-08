import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class ValidateDepositAmount implements BaseApiHandler {
  /**
   * Function to invoke GET API to check the deposit amount
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(
      API_PATH.VALIDATE_DEPOSIT_AMOUNT,
      payload,
      config.ACCOUNT_API,
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
