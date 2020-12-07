import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, UserExistsResponse } from '../network/api-types'
import { getQueryString } from '@utils'

import { API_PATH, API_ENDPOINTS } from '../network/api-constants'

export class GetTableHistory implements BaseApiHandler {
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_TABLE_HISTORY}?${queryString}`,
      API_ENDPOINTS.PB_API_ENDPOINT,
      this.transformResponse
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { game_type: gameType, list = [] } = response?.data || {}
    if (gameType === 'cash') {
      const cashGameTableList = list.map((item, index) => {
        const {
          blinds,
          buy_in: buyIn,
          game_type: gameType,
          internal_ref: internalRef,
          minigames_type_id: minigamesTypeId,
          start_datetime: startGameTime,
          win_loss: winLoss
        } = item
        return { blinds, buyIn, gameType, minigamesTypeId, startGameTime, winLoss, internalRef }
      })
      return { gameType, cashGameTableList }
    } else if (gameType === "tournament") {
      const tournamentGameTableList = list.map((item, index) => {
        const {
          rank,
          buy_in: buyIn,
          internal_ref: internalRef,
          minigames_type_id: minigamesTypeId,
          start_datetime: startGameTime,
          tournament_name: tournamentName,
          winnings
        } = item
        return { rank, buyIn, internalRef, minigamesTypeId, startGameTime, tournamentName, winnings }
      })
      return { gameType, tournamentGameTableList }
    } else {
      return response
    }
  }
}
