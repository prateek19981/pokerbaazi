import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetTargetCoinsDetails implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_USER_CLAIMED_DETAILS}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {} } = result
    return { kind: 'ok', msg: data }
  }

  /** func to transform api response */
  transformResponse = ({ response }) => {
    const { list = [], total_records: totalRecords } = response.data

    const coinsLedger = list.map((item) => ({
      fromDate: item.from_date,
      toDate: item.to_date,
      earnedCoins: item.earned_coins,
      gameType: item.game_type,
      blinds: item.blinds
    }))

    return { coinsLedger, totalRecords }
  }
}
