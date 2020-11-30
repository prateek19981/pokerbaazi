import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_OK, API_ENDPOINTS } from '../network/api-constants'

export class GetStaticContent implements BaseApiHandler {
  async invoke(): Promise<DefaultResult> {
    const keys = [
      'tds_policy_withdraw',
      'tds_policy_withdraw_commission',
      'poker_insurance',
      'cash_table_limit',
      'ofc_table_limit',
      'poker_break',
    ]
    const queryParams = `keys=[${keys}]`
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_STATIC_CONTENT}?${queryParams}`,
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
