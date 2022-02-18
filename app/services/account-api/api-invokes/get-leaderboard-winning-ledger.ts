import ApiService from '../network/api-service'
import { BaseApiHandler } from '../network/api-types'

import { API_OK, API_PATH } from '../network/api-constants'
import { config } from '@config'
import { formatDateRange, getQueryString } from '@utils'

export class GetLeaderboardWinningLedger implements BaseApiHandler {
  /**
   * Function to invoke GET API to fetch user credentials
   * @param data
   */
  async invoke(payload): Promise<any> {
    const queryString = getQueryString(payload)
    const result = await ApiService.getInstance().get(`${API_PATH.GET_LEADERBOARD_WINNING_LEDGER}?${queryString}`, {
      baseURL: config.ACCOUNT_API,
      transformResponse: this.transformResponse
    })

    return {
      kind: API_OK,
      data: result?.data,
    }
  }

  transformResponse = ({ response }) => {
    return {
      totalRecords: response?.data?.total_records || 0,
      list: response?.data?.list.map(item => ({
        name: item.name,
        prize: item.prize,
        rank: item.rank,
        startDate: item.start_date,
        endDate: item.end_date,
        gameType: item.game_type,
        isCash: item.game_type !== 'Loss Insurance',
        dateTime: formatDateRange(item.start_date, item.end_date)
      })) || []
    }
  }
}
