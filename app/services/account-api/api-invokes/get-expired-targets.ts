import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetExpiredTargets implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_USER_EXPIRED_TARGETS}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind: 'ok', msg: data }
  }

  /** func to transform api response */
  transformResponse = ({ response }) => {
    const { list = [] } = response.data

    const expiredTargets = list.map((target) => {
      const {
        target_id: targetId,
        expire_on: expireOn,
        total_coins_earned: totalCoinsEarned,
        total_claimed_prize_amount: totalClaimedPrizeAmount
      } = target
      return {
        targetId, expireOn, totalClaimedPrizeAmount, totalCoinsEarned
      }
    })

    return { expiredTargets }
  }
}
