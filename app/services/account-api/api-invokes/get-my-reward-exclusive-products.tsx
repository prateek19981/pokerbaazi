import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'

export class GetMyRewardExclusiveProductsData implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my rewards
   */
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(API_PATH.MY_REWARDS_EXCLUSIVE_PRODUCTS, {
      baseURL: 'https://nxtgenapiqa.alphabetabox.com/br2/reward',
    })

    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }
}
