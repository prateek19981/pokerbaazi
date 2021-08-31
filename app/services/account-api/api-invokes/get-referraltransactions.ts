import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'
export class GetReferralTransactions implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_REFERRALTRANSACTON_V2}?${queryString}`, {
      transformResponse: this.transformResponse
    })

    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response

    const referralTransaction = data?.list.map(item => {
      return {
        rank: item.rank,
        referralName: item.referral_name,
        bonusType: item.bonus_type,
        bonusAmount: item.bonus_amount,
        date: item.date,
        coinType: item.coin_type
      }
    })
    return { referralTransaction }
  }

}
