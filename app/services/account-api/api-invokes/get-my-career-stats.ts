import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'
import { config } from '@config'

const percentValue = (value) => {
  return +(value * 100).toFixed(0)
}
const cache = {}
const CACHE_AGE = 5 * 60 * 1000

export class MyCareerStats implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch my career statistics
   */

  async invoke(payload: any): Promise<{ msg: any; kind: any }> {
    const { gameType, userId, miniGameType = 0 } = payload
    if (!`${userId}`.includes(',') && !`${miniGameType}`.includes(',')) {
      const cachedData = cache[`${gameType}-${userId}-${miniGameType}`]
      if (cachedData) {
        if ((Date.now() - cachedData.cachedTime) < CACHE_AGE) {
          return { kind: cachedData.kind, msg: cachedData.msg }
        }
      }
    }
    return await this.getCareerStats(payload)
  }

  async getCareerStats(payload: any): Promise<APIResult> {
    const { gameType, userId, miniGameType = 0 } = payload
    const result = await ApiService.getInstance().get(`/${gameType}?user_id=${userId}&mini_game_type=${miniGameType}`, {
      baseURL: config.CAREER_STATS_API,
      transformResponse: this.transformResponse
    })
    const { data = {} } = result
    const userData = data?.userData
    if (userData) {
      for (const userId in userData) {
        const userStats = userData[userId]
        if (userStats) {
          for (const miniGameType in userStats) {
            cache[`${gameType}-${userId}-${miniGameType}`] = { kind: 'ok', msg: data, cachedTime: Date.now() }
          }
        }
      }
    }
    return { kind: 'ok', msg: data }
  }

  transformResponse = (apiResponse) => {
    const { error, response } = apiResponse
    if (error) {
      return { error }
    } else {
      const { data = [] } = response || {}
      const userData = {}
      data.forEach((user) => {
        const percentData = {}
        user.ratios.forEach((ratios) => {
          percentData[ratios.mini_game_type] = {
            vpip: percentValue(ratios.vpip),
            pfr: percentValue(ratios.pfr),
            wtsd: percentValue(ratios.wtsd),
            wsd: percentValue(ratios.wsd),
            steal: percentValue(ratios.steal),
            checkRaise: percentValue(ratios.check_raise),
            threeBet: percentValue(ratios['3bet']),
            foldToThreeBet: percentValue(ratios.fold_to_3bet),
            cbet: percentValue(ratios.cbet),
            foldToCbet: percentValue(ratios.fold_to_cbet),
            allin: percentValue(ratios.allin),
            ats: percentValue(ratios.steal),
            fold: percentValue(ratios.fold),
            fta: percentValue(ratios.fta)
          }
        })
        userData[user.user_id] = percentData
      })
      return { userData }
    }
  }
}
