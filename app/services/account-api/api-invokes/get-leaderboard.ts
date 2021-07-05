import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'
import { getQueryString } from '@utils'

import { API_PATH, API_OK } from '../network/api-constants'

export class GetLeaderboard implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch step progress
   * @param params
   */
  async invoke(params: []): Promise<APIResult> {
    // TODO: define request type.
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_LEADERBOARD}?${queryString}`, {
      // s baseURL: 'https://nxtgenapi.pokerbaazi.com/msc', // use this url to test leaderboardlist and similar process for leaderboard user list
      transformResponse: this.transformResponse,
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse = (result) => {
    if (result?.status === 'fail') return result
    const { data = {} } = result?.response

    const leaderboardList = data.leaderboard_group.map(item => {
      const filterTypeCondition = {
        id: item.id,
        name: item.name,
        description: item.desc,
        startDate: item.start_date,
        endDate: item.end_date,
        filterType: item.filter_type,
        paidPlaces: item.paid_places,
        prizePool: item.prize_pool,
        pointCriteria: item.point_criteria,
        gameType: item.game_type || null,
        isActive: item.is_active,
        startTime: item.start_time,
        endTime: item.end_time,
        isPodium: item.is_podium,
        promotionLink: item.promotion_link,
        updatedLbDate: item.update_leaderboard_start_date
      }
      let leaderboards = []
      if (item.leaderboards) {
        leaderboards = item.leaderboards.map(leaderboardsItem => {
          return {
            id: leaderboardsItem.id,
            name: leaderboardsItem.name,
            startDate: leaderboardsItem.start_date,
            endDate: leaderboardsItem.end_date,
          }
        }) }
      let intervals = []
      if (item.intervals) {
        intervals = item.intervals.map(intervalsItem => {
          return {
            startTime: intervalsItem.start_time,
            endTime: intervalsItem.end_time,
          }
        })
      }

      return { ...filterTypeCondition, leaderboards, intervals }
    })

    return { leaderboardList }
  }
}
