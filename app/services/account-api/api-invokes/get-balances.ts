import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetBalances implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch withdraw balances
   * @param data
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.USER_BALANCES}`)
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
