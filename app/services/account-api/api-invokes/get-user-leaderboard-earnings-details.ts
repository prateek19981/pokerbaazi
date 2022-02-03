import ApiService from '../network/api-service'
import { BaseApiHandler } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetUserLeaderboardEarningsDetails implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user credentials
   * @param data
   */
  async invoke(): Promise<any> {
    const result = await ApiService.getInstance().get(`${API_PATH.GET_USER_LEADERBOARD_EARNINGS}`, {
      baseURL: config.ACCOUNT_MOCK_API
    })

    const { data } = result
    const { response } = data

    return {
      kind: API_OK,
      data: response?.data,
    }
  }
}
