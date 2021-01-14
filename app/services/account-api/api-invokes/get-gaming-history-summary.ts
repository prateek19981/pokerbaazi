import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetGamingHistorySummary implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.GAMING_HISTORY_SUMMARY, {
      baseURL: config.ACCOUNT_MOCK_API
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
