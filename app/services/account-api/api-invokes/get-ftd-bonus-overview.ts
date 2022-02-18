import ApiService from '../network/api-service'
import { BaseApiHandler, DefaultResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetFtdBonusOverview implements BaseApiHandler {
  async invoke(): Promise<DefaultResult> {
    const result = await ApiService.getInstance().get(`${API_PATH.FTD_BONUS_OVERVIEW}`, {
      baseURL: config.ACCOUNT_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  transformResponse = ({ response }) => {
    response.data = {
      expiringOn: response?.data?.expiring_on,
      expiredBonus: response?.data?.expired_bonus,
      unlockedBonus: response?.data?.unlocked_bonus,
      eligibleBonus: response?.data?.eligible_bonus,
      lockedBonus: response?.data?.locked_bonus
    }
    return response
  }
}
