import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getAvatarIcon, getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'

const cache = {}
const CACHE_AGE = 20 * 60

export class GetWinnersUser implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */

  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)

    const cachedData = cache[queryString]
    if (cachedData && (Date.now() - cachedData.cachedTime) / 1000 < CACHE_AGE) {
      return { kind: cachedData.kind, msg: cachedData.msg }
    } else {
      const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_WINNERS_DETAIL}?${queryString}`, {
        transformResponse: this.transformResponse
      })

      const { data = {}, kind = '' } = result
      if (kind === API_OK) {
        cache[queryString] = { kind: 'ok', msg: data, cachedTime: Date.now() }
        return { kind, msg: data }
      } else {
        throw new Error(result)
      }
    }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { data } = response
    console.log('data', data)
    const winnerUserData = {
      userName: data.username,
      fullName: data.full_name,
      image: getAvatarIcon(data.image),
      location: data.location,
      mobile: data.mobile,
      regDate: data.reg_date,
      totalWinnings: data.total_winnings,
      tournamentsWon: data.tournament_won,
      tournamentsCashed: data.tournament_cashed,
      tournamentsPlayed: data.tournament_played,
      recentActivities: data.recent_activities.map((item) => {
        return {
          date: item.date,
          prize: item.prize,
          rank: item.rank,
          tournamentName: item.tournament_name,
        }
      }),
      topScores: data.top_scores.map((item) => {
        return {
          date: item.date,
          prize: item.prize,
          rank: item.rank,
          tournamentName: item.tournament_name,
        }
      }) || []
    }
    return { winnerUserData }
  }

}
