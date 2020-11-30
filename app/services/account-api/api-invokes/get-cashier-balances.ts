import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_OK, API_ENDPOINTS } from '../network/api-constants'

export class GetCashierBalances implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch cashier balances
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(
      API_PATH.CASHIER_BALANCES,
      API_ENDPOINTS.PB_API_ENDPOINT,
    )
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
