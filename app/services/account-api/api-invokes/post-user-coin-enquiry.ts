import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class PostUserCoinEnquiry implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().post(`${API_PATH.RETRIEVE_COINS_SUMMARY}?${queryString}`, {}, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform api response */
  transformResponse = ({ response }) => {
    const { data } = response
    const totalCoins = data.total_coins
    return { totalCoins }
  };
}
