import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

const percentValueUptoTwoDecimal = (value) => {
  const percentage = +(value * 100).toFixed(2)
  return percentage
}

export class MyCareerStats implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my career statistics
   */

  async invoke(payload: any): Promise<APIResult> {
    const { gameType, userId } = payload
    const result = await ApiService.getInstance().get(`/${gameType}?user_id=${userId}`, {
      baseURL: config.CAREER_STATS_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind: 'ok', msg: data }
  }

  transformResponse = (apiResponse) => {
    const { error, response } = apiResponse
    if (error) {
      return { error }
    } else {
      const { ratios } = response?.data || {}
      const result = {
        vpip: percentValueUptoTwoDecimal(ratios.vpip),
        pfr: percentValueUptoTwoDecimal(ratios.pfr),
        wtsd: percentValueUptoTwoDecimal(ratios.wtsd),
        wsd: percentValueUptoTwoDecimal(ratios.wsd),
        steal: percentValueUptoTwoDecimal(ratios.steal),
        checkRaise: percentValueUptoTwoDecimal(ratios.check_raise),
        threeBet: percentValueUptoTwoDecimal(ratios['3bet']),
        foldToThreeBet: percentValueUptoTwoDecimal(ratios.fold_to_3bet),
        cbet: percentValueUptoTwoDecimal(ratios.cbet),
        foldToCbet: percentValueUptoTwoDecimal(ratios.fold_to_cbet)
      }
      return { percentValue: result }
    }
  }
}
