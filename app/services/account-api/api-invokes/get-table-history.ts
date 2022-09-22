import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler } from '../network/api-types'
import { getQueryString } from '@utils'

import { API_PATH } from '../network/api-constants'

export class GetTableHistory implements BaseApiHandler {
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(`${API_PATH.RETRIEVE_TABLE_HISTORY}?${queryString}`, {
      transformResponse: this.transformResponse
    })
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const result = {
      tableList: [],
      totalRecords: 0,
      gameType: ''
    }
    if (response?.data) {
      result.gameType = response.data.game_type
      result.totalRecords = response.data.total_records
      result.tableList = response.data.list?.map((item) => ({
        blinds: item.blinds,
        buyIn: item.buy_in,
        gameType: response.data.game_type,
        miniGamesTypeId: item.minigames_type_id,
        internalRef: item.internal_ref,
        startGameTime: item.start_datetime,
        winLoss: item.win_loss,
        gameName: item.game_name || (item.tournament_name && 'tournament'),
        rank: item.rank,
        tournamentName: item.tournament_name,
      })) || []
    }
    return result
  }
}
