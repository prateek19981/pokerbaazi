import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetCashierBalances implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch cashier balances
   */
  async invoke(payload): Promise<DefaultResult> {
    const queryParams = getQueryString(payload)
    const result = await ApiService.getInstance().get(`${API_PATH.CASHIER_BALANCES}?${queryParams}`)
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
