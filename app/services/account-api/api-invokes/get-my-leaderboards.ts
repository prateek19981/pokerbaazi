import { BaseApiHandler, DefaultResult } from '../network/api-types'
import ApiService from '../network/api-service'

import { getQueryString } from '@utils'
import { API_PATH, API_OK } from '../network/api-constants'

export class GetMyLeaderboards implements BaseApiHandler {
  async invoke(payload): Promise<DefaultResult> {
    const queryParams = getQueryString(payload)
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_MY_LEADERBOARDS_V2 + `?${queryParams}`, {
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
    // const { list = [] } = result?.response?.data || {}
    const { recently, mostly, currently } = result?.response?.data || {}

    const getItem = (item) => ({
      id: item.leaderboard_id,
      name: item.name,
      description: item?.desc,
      startDate: item?.start_date.split(" ")[0],
      endDate: item?.end_date.split(" ")[0],
      paidPlaces: item.paid_places,
      prizePool: item.prize_pool,
      gameType: item.game_type || null,
      isActive: item.is_active === "true",
      prize: item.prize,
      startTime: item?.start_time,
      endTime: item?.end_time,
      points: item.points,
      intervals: [{
        startTime: item.start_time,
        endTime: item.end_time,
      }],
      stakesGroup: item?.stakes_group || 'low',
      userData: { winnings: item?.prize, coins: item?.coins, rank: item?.rank },
    })
    // const lbList = list.map((item) => ({
    //   id: item.leaderboard_id,
    //   name: item.name,
    //   paidPlaces: item.paid_places,
    //   prize: item.prize,
    //   startDate: item.start_date,
    //   endDate: item.end_date,
    //   rank: item.rank,
    //   points: item.points,
    //   gameType: item.game_type,
    //   coins: item.coins,
    //   prizePool: item.top_prize,
    //   intervals: item.intervals,
    // }))
    const recentLeaderboard = recently.map(getItem)
    const currentLeaderboard = currently.map(getItem)
    const mostLeaderboard = mostly.map(getItem)

    return { recentLeaderboard, currentLeaderboard, mostLeaderboard }
  }
}
