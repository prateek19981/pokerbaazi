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
        claim_date: claimDate,
        prizes = []
      } = claim
      const claimItem = {
        targetName,
        hands,
        coins,
        claimDate,
        prizeList: [],
      }

      if(prizes?.length) {
        prizes.forEach(item => {
          const prizeObj = {
            commission: null,
            tournament: null,
            tournamentStartDate: null,
            rcb: null,
            rcc: null,
          }
          prizeObj[item.type] = item.value || null
          if(item?.tournament_start_date){
            prizeObj.tournamentStartDate = item.tournament_start_date
          }
          if(item?.tournament_name){
            prizeObj.tournament = item.tournament_name
          }
          claimItem.prizeList.push(prizeObj)
        })
      }
      claimsList.push(claimItem)
    })

    return { claimsList, totalRecords }
  }
}
