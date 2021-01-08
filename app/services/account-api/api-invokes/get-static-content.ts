import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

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
      config.ACCOUNT_API,
    )
    const { data = {}, kind = '' } = result

    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }
}
