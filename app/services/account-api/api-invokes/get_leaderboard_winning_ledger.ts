import ApiService from '../network/api-service'
import { BaseApiHandler } from '../network/api-types'

import { API_PATH, API_OK } from '../network/api-constants'
import { config } from '@config'
import { getQueryString } from '@utils'

export class GetLeaderboardWinningLedger implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user credentials
   * @param data
   */
  async invoke(payload): Promise<any> {
    const queryString = getQueryString(payload)
    const result = await ApiService.getInstance().get(`${API_PATH.GET_LEADERBOARD_WINNING_LEDGER}?${queryString}`, {
      baseURL: config.ACCOUNT_API,
    })

    const { data } = result
    const { response } = data

    return {
      kind: API_OK,
      data: response?.data,
    }
  }
}
