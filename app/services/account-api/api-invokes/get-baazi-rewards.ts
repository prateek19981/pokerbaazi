import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetBaaziRewards implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch baazi rewards
   * @param data
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.BAAZI_REWARDS_PATH, {
      baseURL: config.ACCOUNT_MOCK_API
    })
    const { data = {}, kind = '' } = result

    return { kind, msg: data }
  }
}
