import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'

export class GetMyRewardStatusBenefitData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.MY_REWARDS_STATUS_BENEFITS}`, {
      baseURL: 'https://nxtgenapiqa.alphabetabox.com/br2/reward',
    })
    const { data = {}, kind = '' } = result
    console.log("kind  ", kind)
    if (kind === API_OK) {
      return { kind, msg: data }
    }
    else {
      throw new Error(result)
    }
  }
}
