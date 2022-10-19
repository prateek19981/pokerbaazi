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
    const { list: expiredTargets } = response.data
    let resultantObject = {}
    if (expiredTargets) {
      resultantObject = {
        expiredTargetsList: expiredTargets.map((target) => {
          return {
            targetId: target.target_id,
            expireOn: target.expire_on,
            totalCoinsEarned: target.total_coins_earned,
            totalClaimedPrizeAmount: target.total_claimed_prize_amount,
            targetName: target.target_name
          }
        }),
        totalRecords: response.data.total_records
      }
    }
    return resultantObject
  }
}
