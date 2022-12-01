import { getQueryString } from '@utils'

import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'
import { API_PATH } from '../network/api-constants'

export class GetRecentClaims implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance()
      .get(`${API_PATH.RETRIEVE_USER_RECENT_CLAIMS}?${queryString}`,
        {
          transformResponse: this.transformResponse
        }
      )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform api response */
  transformResponse = ({ response }) => {
    const { list = [], total_records: totalRecentClaims } = response.data

    const claimsList = []

    list.forEach((claim) => {
      const { hands = 0, coins = 0, target_name: targetName = '', claim_date: claimDate, prizes = [] } = claim

      const claimItem = { targetName, hands, coins, claimDate, prizeList: [] }

      if (prizes?.length) {
        prizes.forEach(prize => {
          claimItem.prizeList.push({
            type: prize.type,
            value: prize.value,
            tournamentName: prize.tournament_name,
            tournamentStartDate: prize.tournament_start_date,
            refundType: prize.refund_type,
            refundReason: prize.refund_reason
          })
        })
      }
      claimsList.push(claimItem)
    })

    return { claimsList, totalRecentClaims }
  }
}
