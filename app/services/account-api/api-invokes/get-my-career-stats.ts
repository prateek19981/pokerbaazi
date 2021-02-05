import ApiService from '../network/api-service'
import { BaseApiHandler, APIResult } from '../network/api-types'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

const percentValueUptoTwoDecimal = (value) => {
  const percentage = +(value * 100).toFixed(2)
  return percentage
}
const cache = new Map()
const CACHE_AGE = 30

export class MyCareerStats implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my career statistics
   */

  async invoke(payload: any): Promise<{ msg: any; kind: any }> {
    const { gameType, userId } = payload
    const cachedData = cache.get(`${gameType}-${userId}`)
    if (cachedData) {
      if ((Date.now() - cachedData.cachedTime) / 1000 < CACHE_AGE) {
        return { kind: cachedData.kind, msg: cachedData.msg }
      } else {
        return await this.getCareerStats(payload)
      }
    } else {
      return await this.getCareerStats(payload)
    }

  }

  async getCareerStats(payload: any): Promise<APIResult> {
    const { gameType, userId } = payload
    const result = await ApiService.getInstance().get(`/${gameType}?user_id=${userId}`, {
      baseURL: config.CAREER_STATS_API,
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    cache.set(`${gameType}-${userId}`, { kind: 'ok', msg: data, cachedTime: Date.now() })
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
