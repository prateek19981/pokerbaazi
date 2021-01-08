import ApiService from '../network/api-service'
import { APIResult, BaseApiHandler, UserExistsResponse } from '../network/api-types'
import { getQueryString } from '@utils'

import { API_PATH } from '../network/api-constants'
import { config } from '@config'

export class GetTableHistory implements BaseApiHandler {
  async invoke(params): Promise<APIResult> {
    const queryString = getQueryString(params)
    const result = await ApiService.getInstance().get(
      `${API_PATH.RETRIEVE_TABLE_HISTORY}?${queryString}`,
      config.ACCOUNT_API,
      this.transformResponse
    )
    const { data = {}, kind = '' } = result
    return { kind, msg: data }
  }

  /** func to transform account-api-invokes response */
  transformResponse = ({ response }) => {
    const { game_type: gameType, list = [], total_records: totalRecords } = response?.data || {}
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
      return { gameType, cashGameTableList, totalRecords }
    } else if (gameType === "tournament") {
      const tournamentGameTableList = list.map((item, index) => {
        const {
          rank,
          buy_in: buyIn,
          internal_ref: internalRef,
          minigames_type_id: minigamesTypeId,
          start_datetime: startGameTime,
          tournament_name: tournamentName,
          win_loss: winLoss
        } = item
        return { rank, buyIn, internalRef, minigamesTypeId, startGameTime, tournamentName, winLoss }
      })
      return { gameType, tournamentGameTableList, totalRecords }
    } else {
      return response
    }
  }
}
