import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetClaimDetails implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_USER_CLAIMED_DETAILS}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind: 'ok', msg: data }
  }

  /** func to transform api response */
  transformResponse = ({ response }) => {
    const { list = [] } = response.data

    const claimsList = []
    list.forEach((claim) => {
      const {
        from_date: fromDate,
        to_date: toDate,
        earned_coins: coins = 0,
        game_type: gameType = '',
        blinds,
      } = claim
      const claimItem = {
        fromDate, toDate, coins, gameType, blinds
      }
      claimsList.push(claimItem)
    })

    return { claimsList }
  }
}
