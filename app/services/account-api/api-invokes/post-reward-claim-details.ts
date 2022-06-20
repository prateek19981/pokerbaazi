import { config } from '@config'

import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'
import { API_PATH } from '../network/api-constants'

export class PostRewardClaimDetails implements BaseApiHandler {
  /**
   * Function to invoke POST API to update user account details
   */
  async invoke(payload): Promise<DefaultResult> {
    const result = await ApiService.getInstance().post(API_PATH.MY_REWARDS_STORE_CLAIM, payload, {
      baseURL: config.REWARDS_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const {
      txn_id: txnId,
      txn_type: txnType,
      remaining_diamonds: remainingDiamonds
    } = response.data
    return { txnId, txnType, remainingDiamonds }
  }
}
