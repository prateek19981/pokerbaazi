import ApiService from '../network/api-service'
import { BaseApiHandler } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'

export class GetLeaderboardWinningLedger implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user credentials
   * @param data
   */
  async invoke(payload): Promise<any> {
    const result = await ApiService.getInstance().post(`${API_PATH.GET_LEADERBOARD_WINNING_LEDGER}`, {
      payload
    }, {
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
