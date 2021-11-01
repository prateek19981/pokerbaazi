import { BaseApiHandler, APIResult } from '../network/api-types'
import ApiService from '../network/api-service'

import { API_PATH, API_OK } from '../network/api-constants'

export class GetFinishedLeaderboard implements BaseApiHandler {
  async invoke(params: []): Promise<APIResult> {
    const result = await ApiService.getInstance().get(API_PATH.RETRIEVE_LEADERBOARD_HISTORY_V2, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    if (kind === API_OK) {
      return { kind, msg: data }
    } else {
      throw new Error(result)
    }
  }

  transformResponse = (result) => {
    const { list = [] } = result?.response?.data
    const lbList = list.map((item) => ({
      id: item?.lb_id,
      gameType: item?.game_type,
      name: item?.name,
      winnings: item?.winnings,
      coins: item?.coins,
      rank: item?.rank,
      desc: item?.desc,
      endDate: item?.end_date,
      startDate: item?.start_date
    }))
    return { lbList }
  }
}
