import { BaseApiHandler, DefaultResult } from '../network/api-types'
import ApiService from '../network/api-service'

import { API_PATH, API_OK } from '../network/api-constants'
import { getQueryString } from '@utils'

export class GetLeaderboardForTable implements BaseApiHandler {
  async invoke(params): Promise<DefaultResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance()
      .get(`${API_PATH.RETRIEVE_LEADERBOARD_FOR_TABLE_V2}?${queryString}`,
        {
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
    return {
      leaderboardId: result?.response?.data?.leaderboard_id,
      groupId: result?.response?.data?.group_id
    }

  }
}
