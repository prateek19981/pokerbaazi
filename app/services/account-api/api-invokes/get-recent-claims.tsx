import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetRecentClaims implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_USER_RECENT_CLAIMS}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform api response */
  transformResponse = ({ response }) => {
    const { list = [], total_records: totalRecords } = response.data

    const claimsList = []
    list.forEach((claim) => {
      const {
        hands = 0,
        coins = 0,
        target_name: targetName = '',
        prizes = {},
      } = claim
      const { commission, claim_date: claimDate, tournament, tournament_start_date: tournamentStartDate, rcb, rcc } = prizes
      const claimItem = {
        targetName,
        hands,
        coins,
        claimDate,
        commission: commission || null,
        tournament: tournament || null,
        tournamentStartDate: tournamentStartDate || null,
        rcb: rcb || null,
        rcc: rcc || null
      }
      claimsList.push(claimItem)
    })

    return { claimsList, totalRecords }
  }
}
